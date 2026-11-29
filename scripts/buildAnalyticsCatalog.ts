import { getResolvedPagePath } from "@/lib/i18n/routing";
import {
  ANALYTICS_LINKS,
  getAnalyticsPage,
  isAnalyticsLinkOnPage,
  type AnalyticsCatalog,
  type AnalyticsLinkId,
} from "@/lib/websiteAnalytics/catalog";

export function buildAnalyticsCatalog(publishedPaths: ReadonlyArray<string>): AnalyticsCatalog {
  const pagesById = new Map<string, AnalyticsCatalog["pages"][number]>();

  for (const publishedPath of publishedPaths) {
    const route = getResolvedPagePath(publishedPath);
    if (route === null) {
      throw new Error(`Invalid published path in analytics catalog: ${publishedPath}`);
    }
    const page = getAnalyticsPage(route.pagePath);
    const existing = pagesById.get(page.id);
    if (existing?.locales.includes(route.locale)) {
      throw new Error(`Duplicate analytics catalog route for ${page.id} in ${route.locale}`);
    }
    pagesById.set(page.id, {
      ...page,
      locales: [...(existing?.locales ?? []), route.locale].sort(),
    });
  }

  const pages = [...pagesById.values()].sort((a, b) => a.id.localeCompare(b.id, "en"));

  return {
    schemaVersion: 1,
    pages,
    links: (Object.keys(ANALYTICS_LINKS) as AnalyticsLinkId[]).map((id) => ({
      id,
      pageIds: pages.filter((page) => isAnalyticsLinkOnPage(id, page)).map((page) => page.id),
    })),
  };
}
