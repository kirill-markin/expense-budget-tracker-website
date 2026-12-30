import { appendFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

const VERCEL_BOT = "vercel[bot]";
const PREVIEW_ENVIRONMENT = "Preview";
const PREVIEW_ORIGIN = /^https:\/\/expense-budget-tracker-website-[a-z0-9]{9}\.vercel\.app\/?$/;
const DEPLOYMENT_WAIT_MS = 8 * 60_000;
const POLL_INTERVAL_MS = 15_000;
const REQUEST_TIMEOUT_MS = 15_000;

type Deployment = {
  id: number;
  sha: string;
  ref?: string;
  environment: string;
  creator: { login: string } | null;
};

type DeploymentStatus = {
  state: string;
  environment: string;
  creator: { login: string } | null;
  environment_url: string;
};

type Method = "GET" | "POST";
type MediaType = "text/html" | "text/markdown";

type Variant = {
  accept: MediaType;
  mediaType: MediaType;
  vary: readonly string[];
};

const HTML: Variant = {
  accept: "text/html",
  mediaType: "text/html",
  vary: ["accept", "rsc", "next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch"],
};
const MARKDOWN: Variant = { accept: "text/markdown", mediaType: "text/markdown", vary: ["accept"] };
const EXPLICIT_MARKDOWN: Variant = { accept: "text/html", mediaType: "text/markdown", vary: [] };

const FRENCH_SUPPORT_PATH = "/fr/support";
const PRIVACY_PATH = "/privacy";
const TERMS_PATH = "/terms";

const ROUTES = [
  {
    path: "/",
    markdownPath: "/home.md",
    html: /<h1\b[^>]*\bid="home-hero-title"[^>]*>\s*<span>\s*[^<\s]/i,
    markdown: /^# Nentaf\b[^\r\n]*\r?\n\r?\n\S/,
    order: [HTML, MARKDOWN, HTML],
  },
  {
    path: "/docs/getting-started/",
    markdownPath: "/docs/getting-started.md",
    html: /<h1\b[^>]*>\s*Getting Started\s*<\/h1>/i,
    markdown: /^# Getting Started\r?\n\r?\n## \S/,
    order: [MARKDOWN, HTML, MARKDOWN],
  },
  {
    path: `${FRENCH_SUPPORT_PATH}/`,
    markdownPath: `${FRENCH_SUPPORT_PATH}.md`,
    html: /<h1\b[^>]*>\s*Assistance\s*<\/h1>/i,
    markdown: /^# Assistance\r?\n\r?\n## \S/,
    order: [HTML, MARKDOWN],
  },
  {
    path: `${PRIVACY_PATH}/`,
    markdownPath: `${PRIVACY_PATH}.md`,
    html: /<h1\b[^>]*>\s*Privacy Policy\s*<\/h1>/i,
    markdown: /^# Privacy Policy\r?\n\r?\n[^\r\n]+\r?\n\r?\n## \S/,
    order: [HTML, MARKDOWN],
  },
  {
    path: `${TERMS_PATH}/`,
    markdownPath: `${TERMS_PATH}.md`,
    html: /<h1\b[^>]*>\s*Terms of Service\s*<\/h1>/i,
    markdown: /^# Terms of Service\r?\n\r?\n[^\r\n]+\r?\n\r?\n## \S/,
    order: [HTML, MARKDOWN],
  },
] as const;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value?.trim()) throw new Error(`Missing ${name}.`);
  return value;
}

function requirePreviewOrigin(value: unknown): string {
  if (typeof value !== "string" || !PREVIEW_ORIGIN.test(value) || value !== value.trim()) {
    throw new Error("Expected the HTTPS commit URL of the expense-budget-tracker-website Vercel project.");
  }
  return new URL(value).origin;
}

async function fetchTextWithRetry(
  url: string,
  method: Method,
  headers: HeadersInit,
  label: string,
  deadline: number,
  validateResponse: (response: Response) => void,
): Promise<string> {
  const request = async (timeout: number): Promise<string | Error> => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(timeout)]);
    try {
      const response = await fetch(url, { method, headers, redirect: "manual", signal }).catch(() =>
        new Error(`${label} request failed or timed out.`)
      );
      if (response instanceof Error) return response;
      if (response.status === 429 || (response.status >= 500 && response.status < 600)) {
        return new Error(`${label} returned HTTP ${response.status}.`);
      }

      validateResponse(response);
      return await response.text().catch(() =>
        new Error(`${label} failed while reading the response body.`)
      );
    } finally {
      controller.abort();
    }
  };

  const remainingTimeout = () => Math.min(REQUEST_TIMEOUT_MS, deadline - Date.now());
  const timeout = remainingTimeout();
  if (timeout <= 0) throw new Error(`${label} exceeded its time budget.`);

  let result = await request(timeout);
  if (result instanceof Error) {
    const retryTimeout = remainingTimeout();
    if (retryTimeout > 0) {
      console.warn("Retrying once after a transient HTTP request failure.", { reason: result.message });
      result = await request(retryTimeout);
    }
  }
  if (result instanceof Error) throw result;
  return result;
}

async function githubList<T>(url: string, token: string, deadline: number): Promise<readonly T[]> {
  const label = `GitHub Deployments API ${new URL(url).pathname}`;
  const body = await fetchTextWithRetry(url, "GET", {
    accept: "application/vnd.github+json",
    authorization: `Bearer ${token}`,
    "x-github-api-version": "2026-03-10",
  }, label, deadline, (response) => {
    if (response.status === 401 || response.status === 403) {
      throw new Error(`${label} returned HTTP ${response.status}. Check that GitHub Actions has deployments: read.`);
    }
    if (!response.ok) throw new Error(`${label} returned HTTP ${response.status}.`);
  });

  let items: unknown;
  try {
    items = JSON.parse(body);
  } catch {
    throw new Error(`${label} returned invalid JSON.`);
  }
  if (!Array.isArray(items) || items.some((item) => item === null || typeof item !== "object")) {
    throw new Error(`${label} returned an unexpected response shape.`);
  }
  return items;
}

function selectDeployment(entries: readonly Deployment[], head: string, headRef: string): Deployment | undefined {
  const eligible = entries.filter(({ id, sha, environment, creator }) =>
    Number.isSafeInteger(id) && id > 0 && sha === head && environment === PREVIEW_ENVIRONMENT &&
    creator?.login === VERCEL_BOT
  );
  const branchMatches = eligible.filter(({ ref }) =>
    ref !== head && (ref === headRef || ref === `refs/heads/${headRef}`)
  );
  const hasUnidentifiedBranch = eligible.some(({ ref }) =>
    typeof ref !== "string" || ref === "" || ref === head
  );
  if (branchMatches.length === 0 && !hasUnidentifiedBranch) return undefined;

  const candidates = branchMatches.length > 0 ? branchMatches : eligible;
  if (candidates.length > 1) {
    const ids = candidates.map(({ id }) => id).join(", ");
    const reason = branchMatches.length > 0
      ? "multiple deployments match the PR head ref"
      : "GitHub did not identify a unique deployment for the PR head ref";
    throw new Error(`Ambiguous Vercel Preview deployments (${ids}) for PR head ${headRef} at ${head}: ${reason}. Check the Vercel GitHub integration.`);
  }
  return candidates[0];
}

export async function findVercelPreview(): Promise<void> {
  const head = requireEnv("PR_HEAD_SHA");
  const headRef = requireEnv("PR_HEAD_REF");
  const token = requireEnv("GITHUB_TOKEN");
  const output = requireEnv("GITHUB_OUTPUT");
  const deployments = `https://api.github.com/repos/${requireEnv("GITHUB_REPOSITORY")}/deployments`;
  const query = new URLSearchParams({ sha: head, environment: PREVIEW_ENVIRONMENT, per_page: "100" });
  const deadline = Date.now() + DEPLOYMENT_WAIT_MS;
  let waitingFor = "GitHub to receive a Vercel Preview deployment";

  while (Date.now() < deadline) {
    const entries = await githubList<Deployment>(`${deployments}?${query}`, token, deadline);
    const deployment = selectDeployment(entries, head, headRef);

    if (deployment) {
      const [status] = await githubList<DeploymentStatus>(`${deployments}/${deployment.id}/statuses?per_page=1`, token, deadline);
      waitingFor = `Vercel Preview deployment ${deployment.id} to report success`;
      if (status) {
        if (status.creator?.login !== VERCEL_BOT || status.environment !== PREVIEW_ENVIRONMENT) {
          throw new Error(`Deployment ${deployment.id} has an unexpected status author or environment. Check the Vercel GitHub integration.`);
        }
        switch (status.state) {
          case "success": {
            const origin = requirePreviewOrigin(status.environment_url);
            await appendFile(output, `origin=${origin}\n`);
            console.log(`Vercel Preview deployment ${deployment.id} succeeded for ${head}.`);
            return;
          }
          case "queued":
          case "pending":
          case "in_progress":
            waitingFor += ` (state: ${status.state})`;
            break;
          case "error":
          case "failure":
          case "inactive":
            throw new Error(`Vercel Preview deployment ${deployment.id} for ${head} ended in state ${status.state}. Check the Vercel deployment logs.`);
          default:
            throw new Error(`Deployment ${deployment.id} returned an unrecognized Vercel Preview state.`);
        }
      }
    }
    await wait(Math.max(0, Math.min(POLL_INTERVAL_MS, deadline - Date.now())));
  }
  throw new Error(`Timed out waiting for ${waitingFor} for ${head}. Check the PR head's Vercel deployment and GitHub integration.`);
}

async function requestPreviewBody(
  origin: string,
  secret: string,
  method: Method,
  path: string,
  accept: MediaType,
  validateResponse: (response: Response, label: string) => void,
): Promise<string> {
  const label = `${method} ${path} with Accept: ${accept}`;
  return fetchTextWithRetry(`${origin}${path}`, method, {
    accept,
    "x-vercel-protection-bypass": secret,
  }, label, Date.now() + 2 * REQUEST_TIMEOUT_MS, (response) => {
    if (response.status === 401 || response.status === 403) {
      throw new Error(`${label} returned HTTP ${response.status}. Confirm VERCEL_PREVIEW_AUTOMATION_SECRET matches the project's Vercel automation secret.`);
    }
    validateResponse(response, label);
  });
}

async function getPreviewBody(origin: string, secret: string, path: string, variant: Variant): Promise<string> {
  return requestPreviewBody(origin, secret, "GET", path, variant.accept, (response, label) => {
    if (response.status !== 200) throw new Error(`${label} returned HTTP ${response.status}. Expected 200.`);

    const mediaType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (mediaType !== variant.mediaType) throw new Error(`${label} expected Content-Type ${variant.mediaType}.`);
    const vary = new Set(response.headers.get("vary")?.split(",").map((token) => token.trim().toLowerCase()));
    const missing = variant.vary.filter((token) => !vary.has(token));
    if (missing.length) throw new Error(`${label} is missing Vary tokens: ${missing.join(", ")}.`);
  });
}

export async function checkVercelPreviewMarkdown(): Promise<void> {
  const secret = process.env.VERCEL_PREVIEW_AUTOMATION_SECRET;
  if (!secret?.trim()) {
    throw new Error("Set the repository Actions secret VERCEL_PREVIEW_AUTOMATION_SECRET to the Vercel project's Protection Bypass for Automation secret.");
  }
  const origin = requirePreviewOrigin(requireEnv("PREVIEW_ORIGIN"));
  for (const route of ROUTES) {
    let negotiatedMarkdown: string | undefined;
    for (const variant of route.order) {
      const body = await getPreviewBody(origin, secret, route.path, variant);
      if (variant.mediaType === "text/html") {
        if (!route.html.test(body)) throw new Error(`GET ${route.path} is missing the expected HTML heading.`);
        continue;
      }
      if (!route.markdown.test(body)) throw new Error(`GET ${route.path} is missing the expected Markdown heading and content.`);
      if (negotiatedMarkdown !== undefined && body !== negotiatedMarkdown) {
        throw new Error(`GET ${route.path} returned different Markdown after requesting HTML.`);
      }
      negotiatedMarkdown = body;
    }
    const explicit = await getPreviewBody(origin, secret, route.markdownPath, EXPLICIT_MARKDOWN);
    if (explicit !== negotiatedMarkdown) {
      throw new Error(`GET ${route.markdownPath} returned different content from negotiated Markdown at ${route.path}.`);
    }
    console.log(`Verified HTML and Markdown negotiation for ${route.path} and explicit Markdown at ${route.markdownPath}.`);
  }
  for (const path of [
    FRENCH_SUPPORT_PATH, "/support",
    PRIVACY_PATH, `/fr${PRIVACY_PATH}`,
    TERMS_PATH, `/fr${TERMS_PATH}`,
  ]) {
    const canonicalPath = `${path}/`;
    const canonicalUrl = `${origin}${canonicalPath}`;
    await requestPreviewBody(origin, secret, "POST", path, "text/html", (response, label) => {
      if (response.status !== 308) throw new Error(`${label} returned HTTP ${response.status}. Expected 308.`);
      const location = response.headers.get("location");
      if (location !== canonicalPath && location !== canonicalUrl) {
        throw new Error(`${label} expected Location ${canonicalUrl}. Received ${JSON.stringify(location)}.`);
      }
    });
    console.log(`Verified POST ${path} redirects with HTTP 308 to ${canonicalPath}.`);

    const body = await requestPreviewBody(origin, secret, "POST", canonicalPath, "text/html", (response, label) => {
      if (response.status !== 405) throw new Error(`${label} returned HTTP ${response.status}. Expected 405.`);
      const allow = response.headers.get("allow");
      if (allow !== "GET, HEAD") throw new Error(`${label} expected Allow: GET, HEAD. Received ${JSON.stringify(allow)}.`);
    });
    if (body !== "") throw new Error(`POST ${canonicalPath} expected an empty HTTP 405 response body.`);
    console.log(`Verified POST ${canonicalPath} returns an empty HTTP 405 with Allow: GET, HEAD.`);
  }
}
