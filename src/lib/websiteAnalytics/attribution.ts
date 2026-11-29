import { REFERRER_SITES, type AnalyticsDevice, type AnalyticsSource, type ReferrerSite } from "./contract";

export interface PageAttribution {
  readonly source: AnalyticsSource;
  readonly referrerSite?: ReferrerSite;
}

const REFERRERS: Readonly<Record<ReferrerSite, { readonly host: RegExp; readonly source: AnalyticsSource }>> = {
  baidu: { host: /^(?:m\.)?baidu\.com$/, source: "search" },
  bing: { host: /^(?:cn\.)?bing\.com$/, source: "search" },
  brave: { host: /^search\.brave\.com$/, source: "search" },
  chatgpt: { host: /^(?:chatgpt\.com|chat\.openai\.com)$/, source: "ai_assistant" },
  claude: { host: /^claude\.ai$/, source: "ai_assistant" },
  duckduckgo: { host: /^duckduckgo\.com$/, source: "search" },
  facebook: { host: /^(?:(?:m|l|lm)\.)?facebook\.com$/, source: "social" },
  gemini: { host: /^gemini\.google\.com$/, source: "ai_assistant" },
  github: { host: /^github\.com$/, source: "referral" },
  google: { host: /^google\.(?:com|co\.uk|de|fr|es|it|co\.jp|com\.br)$/, source: "search" },
  instagram: { host: /^(?:l\.)?instagram\.com$/, source: "social" },
  linkedin: { host: /^(?:m\.)?linkedin\.com$/, source: "social" },
  perplexity: { host: /^perplexity\.ai$/, source: "ai_assistant" },
  reddit: { host: /^(?:old\.)?reddit\.com$/, source: "social" },
  x: { host: /^(?:x\.com|t\.co|(?:mobile\.)?twitter\.com)$/, source: "social" },
  yahoo: { host: /^search\.yahoo\.(?:com|co\.jp)$/, source: "search" },
  yandex: { host: /^(?:yandex\.(?:com|ru)|ya\.ru)$/, source: "search" },
  youtube: { host: /^(?:(?:m\.)?youtube\.com|youtu\.be)$/, source: "social" },
};

export function classifyPageReferrer(referrer: string, origin: string): PageAttribution {
  if (referrer === "") return { source: "direct" };
  if (!URL.canParse(referrer)) return { source: "other" };

  const url = new URL(referrer);
  if (url.protocol !== "http:" && url.protocol !== "https:") return { source: "other" };
  if (url.origin === origin) return { source: "internal" };

  const host = url.hostname.replace(/^www\./, "");
  for (const referrerSite of REFERRER_SITES) {
    const rule = REFERRERS[referrerSite];
    if (rule.host.test(host)) return { source: rule.source, referrerSite };
  }

  if (/^(?:m\.)?(?:tiktok\.com|bsky\.app)$/.test(host)) return { source: "social" };
  if (host === "copilot.microsoft.com") return { source: "ai_assistant" };
  return { source: "referral" };
}

export function classifyDevice(userAgent: string): AnalyticsDevice {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) return "tablet";
  if (/Mobile|iPhone|iPod/i.test(userAgent)) return "mobile";
  if (/Macintosh|Windows NT|X11|CrOS/i.test(userAgent)) return "desktop";
  return "unknown";
}
