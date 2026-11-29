import type { AppLocale } from "@/lib/i18n/config";

export const ANALYTICS_CATALOG_PATH = "/analytics-catalog.v1.json";

type PageKind =
  | "home"
  | "blog_index"
  | "blog_article"
  | "docs_index"
  | "docs_article"
  | "marketing"
  | "legal";

export interface AnalyticsPage {
  readonly id: string;
  readonly kind: PageKind;
}

const SITE_PAGES = {
  "": { id: "home", kind: "home" },
  blog: { id: "blog", kind: "blog_index" },
  docs: { id: "docs", kind: "docs_index" },
  features: { id: "features", kind: "marketing" },
  pricing: { id: "pricing", kind: "marketing" },
  support: { id: "support", kind: "marketing" },
  privacy: { id: "privacy", kind: "legal" },
  terms: { id: "terms", kind: "legal" },
} as const satisfies Readonly<Record<string, AnalyticsPage>>;

export function getAnalyticsPage(routePath: string): AnalyticsPage {
  const path = routePath.replace(/^\/+|\/+$/g, "");
  if (Object.hasOwn(SITE_PAGES, path)) {
    return SITE_PAGES[path as keyof typeof SITE_PAGES];
  }

  const article = /^(blog|docs)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(path);
  if (article === null) {
    throw new Error(`Published route requires an analytics page ID: ${routePath}`);
  }

  const [, section, slug] = article;
  return {
    id: `${section}:${slug}`,
    kind: section === "blog" ? "blog_article" : "docs_article",
  };
}

export const ANALYTICS_LINKS = {
  app_entry: ["home"],
  blog_home_cta: ["blog_article"],
  github: ["home", "blog_index", "blog_article", "docs_index", "docs_article", "marketing", "legal"],
} as const satisfies Readonly<Record<string, ReadonlyArray<PageKind>>>;

export type AnalyticsLinkId = keyof typeof ANALYTICS_LINKS;

export function isAnalyticsLinkOnPage(id: string, page: AnalyticsPage): id is AnalyticsLinkId {
  if (!Object.hasOwn(ANALYTICS_LINKS, id)) return false;

  const kinds: ReadonlyArray<PageKind> = ANALYTICS_LINKS[id as AnalyticsLinkId];
  return kinds.includes(page.kind);
}

export interface AnalyticsCatalog {
  readonly schemaVersion: 1;
  readonly pages: ReadonlyArray<AnalyticsPage & { readonly locales: ReadonlyArray<AppLocale> }>;
  readonly links: ReadonlyArray<{
    readonly id: AnalyticsLinkId;
    readonly pageIds: ReadonlyArray<string>;
  }>;
}
