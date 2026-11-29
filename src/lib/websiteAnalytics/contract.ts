import type { AppLocale } from "@/lib/i18n/config";
import type { AnalyticsLinkId } from "./catalog";

export interface VisitorPolicy {
  readonly schemaVersion: 1;
  readonly consentRequired: boolean;
  readonly cookielessMode: "daily_hash" | "aggregate" | "off";
}

export interface VisitorIdentity {
  readonly visitorToken: string;
  readonly expiresAt: string;
}

export type VisitorConsent = "granted" | "not_required";
export type AnalyticsSource = "direct" | "search" | "social" | "ai_assistant" | "referral" | "internal" | "other";
export type AnalyticsDevice = "desktop" | "mobile" | "tablet" | "unknown";
export const REFERRER_SITES = [
  "baidu", "bing", "brave", "chatgpt", "claude", "duckduckgo", "facebook", "gemini", "github",
  "google", "instagram", "linkedin", "perplexity", "reddit", "x", "yahoo", "yandex", "youtube",
] as const;
export type ReferrerSite = (typeof REFERRER_SITES)[number];

interface EventCommon {
  readonly schemaVersion: 1;
  readonly eventId: string;
  readonly occurredAt: string;
  readonly pageId: string;
  readonly visitorToken?: string;
}

export type AnalyticsEvent = EventCommon & (
  | {
      readonly name: "site_page_viewed";
      readonly locale: AppLocale;
      readonly source: AnalyticsSource;
      readonly device: AnalyticsDevice;
      readonly referrerSite?: ReferrerSite;
    }
  | { readonly name: "site_page_engaged"; readonly pageViewId?: string }
  | { readonly name: "site_link_clicked"; readonly pageViewId?: string; readonly linkId: AnalyticsLinkId }
);

export function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePolicy(value: unknown): VisitorPolicy {
  if (!isRecord(value) || value.schemaVersion !== 1 || typeof value.consentRequired !== "boolean" ||
    (value.cookielessMode !== "aggregate" && value.cookielessMode !== "daily_hash" && value.cookielessMode !== "off")) {
    throw new Error("Website analytics collector returned an invalid v1 visitor policy.");
  }

  return { schemaVersion: 1, consentRequired: value.consentRequired, cookielessMode: value.cookielessMode };
}

export function isVisitorIdentity(value: unknown): value is VisitorIdentity {
  return isRecord(value) && typeof value.visitorToken === "string" && value.visitorToken.length > 0 &&
    typeof value.expiresAt === "string" && Number.isFinite(Date.parse(value.expiresAt));
}

async function request<T>(
  baseUrl: string,
  path: "/visitor" | "/events",
  signal: AbortSignal,
  body: string | undefined,
  read: (response: Response) => T | Promise<T>,
): Promise<T> {
  const controller = new AbortController();
  const abort = (): void => controller.abort();
  if (signal.aborted) abort();
  signal.addEventListener("abort", abort, { once: true });
  const timeout = window.setTimeout(abort, 5000);

  try {
    const response = await fetch(baseUrl + path, {
      method: body === undefined ? "GET" : "POST",
      body,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      cache: "no-store",
      keepalive: path === "/events",
      signal: controller.signal,
    });
    return await read(response);
  } finally {
    window.clearTimeout(timeout);
    signal.removeEventListener("abort", abort);
  }
}

export function requestVisitorPolicy(baseUrl: string, signal: AbortSignal): Promise<VisitorPolicy> {
  return request(baseUrl, "/visitor", signal, undefined, async (response) => {
    if (!response.ok) throw new Error(`Website analytics policy request failed (HTTP ${response.status}).`);
    return parsePolicy(await response.json());
  });
}

export function requestVisitorIdentity(
  baseUrl: string,
  signal: AbortSignal,
  consent: VisitorConsent,
): Promise<VisitorIdentity> {
  const body = JSON.stringify({ schemaVersion: 1, consent });
  return request(baseUrl, "/visitor", signal, body, async (response) => {
    if (!response.ok) throw new Error(`Website analytics identity request failed (HTTP ${response.status}).`);

    const value: unknown = await response.json();
    if (!isRecord(value) || value.schemaVersion !== 1 || !isVisitorIdentity(value) ||
      Date.parse(value.expiresAt) <= Date.now()) {
      throw new Error("Website analytics collector returned an invalid or expired v1 identity.");
    }

    return { visitorToken: value.visitorToken, expiresAt: value.expiresAt };
  });
}

export function postAnalyticsEvent(
  baseUrl: string,
  signal: AbortSignal,
  event: AnalyticsEvent,
): Promise<number> {
  return request(baseUrl, "/events", signal, JSON.stringify(event), (response) => response.status);
}
