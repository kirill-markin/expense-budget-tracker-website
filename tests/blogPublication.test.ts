import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire, registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SITE_URL, type AppLocale } from "@/lib/i18n/config";
import { getPagePathFromHtmlPathname } from "@/lib/markdownAssetPaths";

const ORIGINAL = "jahresbudget";
const FAMILY_WITHOUT_ENGLISH = "groceries-budget";
const FAMILY_WITH_ENGLISH = "weekly-budget";
const DATE = "2026-05-21";

interface BlogFixture {
  readonly locale: AppLocale;
  readonly slug: string;
  readonly title: string;
  readonly heading: string;
}

const POSTS: ReadonlyArray<BlogFixture> = [
  { locale: "de", slug: ORIGINAL, title: "Ein Budget fürs ganze Jahr", heading: "Rücklagen für jährliche Ausgaben" },
  { locale: "de", slug: FAMILY_WITHOUT_ENGLISH, title: "Budget für Lebensmittel", heading: "Ausgaben beim Einkauf planen" },
  { locale: "fr", slug: FAMILY_WITHOUT_ENGLISH, title: "Budget pour les courses", heading: "Prévoir les dépenses alimentaires" },
  { locale: "en", slug: FAMILY_WITH_ENGLISH, title: "A weekly budget", heading: "Plan a week of spending" },
  { locale: "de", slug: FAMILY_WITH_ENGLISH, title: "Ein Budget für die Woche", heading: "Wöchentliche Ausgaben planen" },
];

function blogIndexPath(locale: AppLocale): string {
  return locale === "en" ? "/blog/" : `/${locale}/blog/`;
}

function blogPath(locale: AppLocale, slug: string): string {
  return `${blogIndexPath(locale)}${slug}/`;
}

function writeContentFixtures(directory: string): void {
  for (const { locale, slug, title, heading } of POSTS) {
    const blogDirectory = join(directory, "src", "content", locale, "blog");
    mkdirSync(blogDirectory, { recursive: true });
    writeFileSync(join(blogDirectory, `${slug}.md`), `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(heading)}
date: "${DATE}"
---

## ${heading}
`);
  }

  const docsDirectory = join(directory, "src", "content", "en", "docs");
  mkdirSync(docsDirectory, { recursive: true });
  writeFileSync(join(docsDirectory, "getting-started.md"), `---
title: Getting started
description: An introduction to budgeting
---

Create a workspace to start budgeting.
`);
}

test("publishes blog fixtures from their actual locale files", async (context) => {
  const repositoryDirectory = process.cwd();
  const fixtureDirectory = mkdtempSync(join(tmpdir(), "blog-publication-"));
  context.after(() => {
    process.chdir(repositoryDirectory);
    rmSync(fixtureDirectory, { recursive: true, force: true });
  });
  writeContentFixtures(fixtureDirectory);
  process.chdir(fixtureDirectory);

  // Next.js supplies CSS modules during builds. The Node runner only needs the routes and markup.
  const cssHook = registerHooks({
    load(url, options, nextLoad) {
      if (url.endsWith(".module.css")) {
        return { format: "commonjs", source: "module.exports = {};", shortCircuit: true };
      }
      return nextLoad(url, options);
    },
  });
  context.after(() => cssHook.deregister());

  // Load the publication modules after changing directories so their content caches see the fixtures.
  const require = createRequire(import.meta.url);
  const blog: typeof import("@/lib/blog") = require("@/lib/blog");
  const markdown: typeof import("@/lib/markdownServe") = require("@/lib/markdownServe");
  const { default: sitemap }: typeof import("@/app/sitemap") = require("@/app/sitemap");
  const englishPost: typeof import("@/app/(default)/blog/[slug]/page") = require("@/app/(default)/blog/[slug]/page");
  const localizedPost: typeof import("@/app/[locale]/blog/[slug]/page") = require("@/app/[locale]/blog/[slug]/page");
  const localizedIndex: typeof import("@/app/[locale]/blog/page") = require("@/app/[locale]/blog/page");

  const articlePaths = POSTS.map(({ locale, slug }) => blogPath(locale, slug));
  const blogPaths = ["/blog/", "/de/blog/", "/fr/blog/", ...articlePaths].sort();
  const alternatesBySlug: Readonly<Record<string, Readonly<Record<string, string>> | undefined>> = {
    [ORIGINAL]: undefined,
    [FAMILY_WITHOUT_ENGLISH]: {
      de: `${SITE_URL}${blogPath("de", FAMILY_WITHOUT_ENGLISH)}`,
      fr: `${SITE_URL}${blogPath("fr", FAMILY_WITHOUT_ENGLISH)}`,
    },
    [FAMILY_WITH_ENGLISH]: {
      en: `${SITE_URL}${blogPath("en", FAMILY_WITH_ENGLISH)}`,
      de: `${SITE_URL}${blogPath("de", FAMILY_WITH_ENGLISH)}`,
      "x-default": `${SITE_URL}${blogPath("en", FAMILY_WITH_ENGLISH)}`,
    },
  };

  await context.test("generates only real article routes and renders localized indexes and content", async () => {
    assert.deepEqual(englishPost.generateStaticParams(), [{ slug: FAMILY_WITH_ENGLISH }]);
    assert.deepEqual(
      localizedPost.generateStaticParams().map(({ locale, slug }) => `/${locale}/blog/${slug}/`).sort(),
      articlePaths.filter((path) => !path.startsWith("/blog/")).sort()
    );

    for (const locale of ["de", "fr"] as const) {
      const index = renderToStaticMarkup(await localizedIndex.default({ params: Promise.resolve({ locale }) }));
      const articleLinks = [...index.matchAll(/href="(\/(?:[^/"]+\/)?blog\/[^/"]+)\/?"/g)]
        .map(([, href]) => href);
      const expectedPosts = POSTS.filter((post) => post.locale === locale);
      assert.deepEqual(articleLinks.sort(), expectedPosts.map(({ slug }) => blogPath(locale, slug).slice(0, -1)).sort());
      for (const { slug, title } of expectedPosts) {
        assert.ok(index.includes(`>${title}</h2>`), `Missing ${locale} index title for ${slug}`);
      }
    }

    for (const { locale, slug, title, heading } of POSTS) {
      const post = await blog.readBlogPostContent(slug, locale);
      assert.equal(post?.title, title);
      assert.ok(post?.contentHtml.includes(`<h2>${heading}</h2>`), `Missing rendered content for ${locale} ${slug}`);
    }

    const original = blog.readBlogPost(ORIGINAL, "de");
    assert.ok(original);
    assert.equal(blog.getRepresentativeBlogPostImage(original), null);
    assert.deepEqual(
      [...blog.getRecommendedBlogPosts("de", ORIGINAL, 4)].sort((left, right) => left.slug.localeCompare(right.slug)),
      POSTS.filter(({ locale, slug }) => locale === "de" && slug !== ORIGINAL)
        .map(({ slug, title, heading }) => ({ slug, title, description: heading, date: DATE }))
        .sort((left, right) => left.slug.localeCompare(right.slug))
    );
  });

  await context.test("uses self canonicals and actual alternate URLs in page metadata and sitemap", async () => {
    const blogEntries = sitemap().filter(({ url }) => /\/blog(?:\/|$)/.test(new URL(url).pathname));
    assert.deepEqual(blogEntries.map(({ url }) => url).sort(), blogPaths.map((path) => `${SITE_URL}${path}`));
    const entriesByUrl = new Map(blogEntries.map((entry) => [entry.url, entry]));

    for (const { locale, slug, title, heading } of POSTS) {
      const path = blogPath(locale, slug);
      const url = `${SITE_URL}${path}`;
      const route = locale === "en" ? englishPost : localizedPost;
      const metadata = await route.generateMetadata({ params: Promise.resolve({ locale, slug }) });
      assert.equal(metadata.title, title);
      assert.equal(metadata.description, heading);
      assert.equal(metadata.alternates?.canonical, url);
      assert.deepEqual(metadata.alternates?.languages, alternatesBySlug[slug]);
      assert.deepEqual(metadata.alternates?.types, { "text/markdown": `${url.slice(0, -1)}.md` });
      assert.deepEqual(entriesByUrl.get(url)?.alternates?.languages, alternatesBySlug[slug]);
    }
  });

  await context.test("discovers the published Markdown and links to the actual posts in llms.txt", () => {
    const markdownPaths = markdown.listMarkdownPagePaths().filter((path) => /(^|\/)blog(?:\/|$)/.test(path));
    assert.deepEqual([...markdownPaths].sort(), blogPaths.map(getPagePathFromHtmlPathname).sort());

    for (const { locale, slug, title, heading } of POSTS) {
      const path = blogPath(locale, slug);
      const { status, markdown: article } = markdown.renderMarkdownDocument(getPagePathFromHtmlPathname(path));
      assert.equal(status, 200, path);
      assert.ok(article.startsWith(`# ${title}\n`) && article.includes(`## ${heading}\n`), path);
      assert.ok(article.includes(`](${SITE_URL}${path})`), path);

      const indexPath = getPagePathFromHtmlPathname(blogIndexPath(locale));
      const listing = markdown.renderMarkdownDocument(indexPath);
      assert.equal(listing.status, 200, indexPath);
      assert.ok(listing.markdown.includes(`[${title}](${SITE_URL}${path})`), indexPath);
    }

    for (const [locale, slug] of [["en", ORIGINAL], ["en", FAMILY_WITHOUT_ENGLISH], ["fr", FAMILY_WITH_ENGLISH]] as const) {
      const path = blogPath(locale, slug);
      assert.equal(blog.readBlogPost(slug, locale), null, path);
      assert.equal(markdown.renderMarkdownDocument(getPagePathFromHtmlPathname(path)).status, 404, path);
    }

    const llmsBlogLinks = [...markdown.renderLlmsText().matchAll(/\]\((https?:\/\/[^)]+\/blog\/[^)]+\/)\)/g)]
      .map(([, url]) => url).sort();
    assert.deepEqual(llmsBlogLinks, [
      `${SITE_URL}${blogPath("de", ORIGINAL)}`,
      `${SITE_URL}${blogPath("de", FAMILY_WITHOUT_ENGLISH)}`,
      `${SITE_URL}${blogPath("fr", FAMILY_WITHOUT_ENGLISH)}`,
      `${SITE_URL}${blogPath("en", FAMILY_WITH_ENGLISH)}`,
    ].sort());
  });
});
