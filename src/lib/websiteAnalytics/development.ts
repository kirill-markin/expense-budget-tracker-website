import type { AnalyticsLinkId } from "./catalog";

export const WEBSITE_ANALYTICS_TEST_ENABLED =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_NENTAF_ANALYTICS_TEST === "1";

export function getLocalAnalyticsBaseUrl(): string | null {
  if (!WEBSITE_ANALYTICS_TEST_ENABLED) return null;

  const { protocol, hostname } = window.location;
  return protocol === "http:" && hostname === "localhost"
    ? "http://localhost:4317/analytics"
    : null;
}

export function analyticsLink(id: AnalyticsLinkId): { readonly "data-analytics-link"?: string } {
  return WEBSITE_ANALYTICS_TEST_ENABLED ? { "data-analytics-link": id } : {};
}
