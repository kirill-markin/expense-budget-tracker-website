import assert from "node:assert/strict";
import { test } from "node:test";
import sitemap from "@/app/sitemap";
import { getResolvedPagePath } from "@/lib/i18n/routing";
import { listMarkdownPagePaths } from "@/lib/markdownServe";
import { buildAnalyticsCatalog } from "../scripts/buildAnalyticsCatalog";

test("the analytics catalog covers published pages without localized IDs or unregistered links", () => {
  const catalog = buildAnalyticsCatalog(listMarkdownPagePaths());
  const pageById = new Map(catalog.pages.map((page) => [page.id, page]));
  const catalogRoutes = catalog.pages.flatMap((page) => page.locales.map((locale) => `${locale}/${page.id}`));
  const sitemapRoutes = sitemap().map(({ url }) => {
    const route = getResolvedPagePath(new URL(url).pathname);
    assert.ok(route, url);
    const id = route.pagePath === "" ? "home" : route.pagePath.replace("/", ":");
    return `${route.locale}/${id}`;
  });

  assert.deepEqual(catalogRoutes.sort(), sitemapRoutes.sort());
  assert.deepEqual(catalog.links.find(({ id }) => id === "app_entry")?.pageIds, ["home"]);
  assert.deepEqual(
    catalog.links.find(({ id }) => id === "blog_home_cta")?.pageIds,
    catalog.pages.filter(({ kind }) => kind === "blog_article").map(({ id }) => id),
  );
  for (const link of catalog.links) {
    assert.ok(link.pageIds.length > 0);
    assert.ok(link.pageIds.every((id) => pageById.has(id)), link.id);
  }
});
