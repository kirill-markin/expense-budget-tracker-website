import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { ANALYTICS_CATALOG_PATH, type AnalyticsCatalog } from "@/lib/websiteAnalytics/catalog";
import { isRecord, REFERRER_SITES } from "@/lib/websiteAnalytics/contract";

const SITE_ORIGIN = "http://localhost:3000";
const PORT = 4317;
const mockMode = process.env.NENTAF_MOCK_COOKIELESS_MODE ?? "off";
const consentRequired = process.env.NENTAF_MOCK_CONSENT_REQUIRED !== "0";
const visitorTokens = new Set<string>();
const eventIds = new Set<string>();
const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const sources = new Set(["direct", "search", "social", "ai_assistant", "referral", "internal", "other"]);
const devices = new Set(["desktop", "mobile", "tablet", "unknown"]);

if (mockMode !== "off" && mockMode !== "aggregate" && mockMode !== "daily_hash") {
  throw new Error("NENTAF_MOCK_COOKIELESS_MODE must be off, aggregate, or daily_hash.");
}

const catalog: AnalyticsCatalog = JSON.parse(readFileSync(`public${ANALYTICS_CATALOG_PATH}`, "utf-8"));

async function readBody(request: IncomingMessage): Promise<Readonly<Record<string, unknown>>> {
  let body = "";
  request.setEncoding("utf-8");
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 4096) throw new Error("Mock request is too large.");
  }

  const value: unknown = JSON.parse(body);
  if (!isRecord(value)) throw new Error("Expected a mock request object.");

  return value;
}

function validEvent(event: Readonly<Record<string, unknown>>): boolean {
  const { eventId, name, occurredAt, pageId, visitorToken, pageViewId, locale, source, device, linkId, referrerSite } = event;
  if (event.schemaVersion !== 1 || typeof eventId !== "string" || !uuidV4.test(eventId) ||
    typeof occurredAt !== "string" || !Number.isFinite(Date.parse(occurredAt))) return false;

  const page = catalog.pages.find((candidate) => candidate.id === pageId);
  if (page === undefined) return false;

  if (visitorToken !== undefined) {
    if (typeof visitorToken !== "string" || !visitorTokens.has(visitorToken)) return false;
  } else if (mockMode === "off" || (mockMode === "aggregate" && pageViewId !== undefined)) {
    return false;
  }

  const fields = ["schemaVersion", "eventId", "name", "occurredAt", "pageId", "visitorToken"];
  if (name === "site_page_viewed") {
    if (!page.locales.some((candidate) => candidate === locale) ||
      typeof source !== "string" || !sources.has(source) || typeof device !== "string" || !devices.has(device)) return false;
    if (referrerSite !== undefined && !REFERRER_SITES.some((site) => site === referrerSite)) return false;
    fields.push("locale", "source", "device", "referrerSite");
  } else if (name === "site_page_engaged" || name === "site_link_clicked") {
    if (pageViewId !== undefined && (typeof pageViewId !== "string" || !uuidV4.test(pageViewId))) return false;
    fields.push("pageViewId");
    if (name === "site_link_clicked") {
      if (!catalog.links.some((link) => link.id === linkId && link.pageIds.includes(page.id))) return false;
      fields.push("linkId");
    }
  } else {
    return false;
  }

  return Object.keys(event).every((key) => fields.includes(key));
}

async function respond(request: IncomingMessage, response: ServerResponse): Promise<void> {
  if (request.headers.origin !== SITE_ORIGIN || request.headers.cookie || request.headers.referer) {
    response.writeHead(403).end();
    return;
  }

  response.setHeader("Access-Control-Allow-Origin", SITE_ORIGIN);
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Content-Type", "application/json");

  if (request.method === "OPTIONS") {
    response.writeHead(204).end();
  } else if (request.method === "GET" && request.url === "/analytics/visitor") {
    response.end(JSON.stringify({ schemaVersion: 1, consentRequired, cookielessMode: mockMode }));
  } else if (request.method === "POST" && request.url === "/analytics/visitor") {
    const body = await readBody(request);
    if (Object.keys(body).length !== 2 || body.schemaVersion !== 1 ||
      (body.consent !== "granted" && (consentRequired || body.consent !== "not_required"))) {
      response.writeHead(400).end();
      return;
    }

    const visitorToken = `mock-${randomUUID()}`;
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    visitorTokens.add(visitorToken);
    console.info(JSON.stringify({ identityConsent: body.consent }));
    response.end(JSON.stringify({ schemaVersion: 1, visitorToken, expiresAt }));
  } else if (request.method === "POST" && request.url === "/analytics/events") {
    const event = await readBody(request);
    if (!validEvent(event)) {
      response.writeHead(400).end();
      return;
    }

    const eventId = event.eventId as string;
    if (!eventIds.has(eventId)) {
      eventIds.add(eventId);
      console.info(JSON.stringify(event));
    }
    response.writeHead(202).end();
  } else {
    response.writeHead(404).end();
  }
}

createServer({ requestTimeout: 5000 }, (request, response) => {
  void respond(request, response).catch(() => response.writeHead(400).end());
}).listen(PORT, "localhost", () => {
  console.info(`Local analytics mock running at http://localhost:${PORT}/analytics`);
});
