import { SITE_URL } from "../site";
import type { AnalyticsLinkId } from "./catalog";

export const WEBSITE_ANALYTICS_MODE = process.env.NENTAF_WEBSITE_ANALYTICS_MODE;
export const WEBSITE_ANALYTICS_CONFIGURED =
  WEBSITE_ANALYTICS_MODE === "production" || WEBSITE_ANALYTICS_MODE === "local_mock";

export function getAnalyticsBaseUrl(
  mode: string | undefined,
  location: Pick<Location, "origin" | "protocol" | "hostname">,
): string | null {
  if (mode === "production" && location.origin === SITE_URL) {
    return "https://api.nentaf.com/analytics";
  }

  if (mode === "local_mock" && location.protocol === "http:" && location.hostname === "localhost") {
    return "http://localhost:4317/analytics";
  }

  return null;
}

export function analyticsLink(id: AnalyticsLinkId): { readonly "data-analytics-link"?: AnalyticsLinkId } {
  return WEBSITE_ANALYTICS_CONFIGURED ? { "data-analytics-link": id } : {};
}
