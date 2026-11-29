import assert from "node:assert/strict";
import { test } from "node:test";
import sitemap from "@/app/sitemap";
import { listBlogPosts } from "@/lib/blog";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { getAbsoluteUrl, getLocalizedPath } from "@/lib/i18n/routing";
import { getSitemapLastModified } from "@/lib/sitemap/getLastModified";

test("the sitemap dates only articles and uses their editorial dates", () => {
  const expectedDates = new Map<string, string>(
    SUPPORTED_LOCALES.flatMap((locale) =>
      listBlogPosts(locale).flatMap((post) => {
        const date = getSitemapLastModified(post.updated ?? post.date);
        if (date === undefined) {
          return [];
        }

        return [[getAbsoluteUrl(getLocalizedPath(locale, `/blog/${post.slug}/`)), date]];
      })
    )
  );
  const actualDates = new Map(
    sitemap()
      .filter((entry) => entry.lastModified !== undefined)
      .map((entry) => [entry.url, entry.lastModified])
  );

  assert.deepEqual(actualDates, expectedDates);
});

test("sitemap dates require a valid YYYY-MM-DD calendar day", () => {
  assert.equal(getSitemapLastModified("2024-02-29"), "2024-02-29");
  assert.equal(getSitemapLastModified("2026-09"), undefined);
  assert.equal(getSitemapLastModified("2026-02-30"), undefined);
  assert.equal(getSitemapLastModified("2026-13-01"), undefined);
});
