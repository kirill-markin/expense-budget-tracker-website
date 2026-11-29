import type { MetadataRoute } from "next";
import {
  getAvailableBlogIndexLocales,
  getAvailableBlogLocales,
  listBlogPosts,
  readBlogPost,
} from "@/lib/blog";
import {
  getAvailableDocIndexLocales,
  getAvailableDocLocales,
  listDocs,
} from "@/lib/docs";
import { type AppLocale } from "@/lib/i18n/config";
import { getAbsoluteUrl, getLocalizedPath } from "@/lib/i18n/routing";
import {
  getAvailableLocalesForMarketingPage,
  getMarketingPageRoutePath,
  MARKETING_PAGE_SLUGS,
} from "@/lib/content/readPageContent";
import { getLanguageAlternates } from "@/lib/seo/getLanguageAlternates";
import { checkSitemap, type SitemapEntry } from "@/lib/sitemap/checkSitemap";
import { getSitemapLastModified } from "@/lib/sitemap/getLastModified";

function getOptionalAlternates(
  routePath: string,
  locales: ReadonlyArray<AppLocale>
): NonNullable<MetadataRoute.Sitemap[number]["alternates"]> | undefined {
  const languageAlternates = getLanguageAlternates(routePath, locales);

  if (languageAlternates === undefined) {
    return undefined;
  }

  return {
    languages: languageAlternates,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const availableBlogIndexLocales = getAvailableBlogIndexLocales();
  const availableDocIndexLocales = getAvailableDocIndexLocales();
  const blogPosts = listBlogPosts("en");
  const docs = listDocs("en");
  if (availableDocIndexLocales.length === 0) {
    throw new Error("Missing docs markdown files for sitemap");
  }

  const marketingEntries: SitemapEntry[] = MARKETING_PAGE_SLUGS.flatMap(
    (slug) => {
      const availableLocales = getAvailableLocalesForMarketingPage(slug);
      const alternates = getOptionalAlternates(
        getMarketingPageRoutePath(slug),
        availableLocales
      );
      const changeFrequency = slug === "home" ? "weekly" : "monthly";
      const priority =
        slug === "home" ? 1.0 : slug === "features" || slug === "pricing" ? 0.8 : 0.3;

      return availableLocales.map((locale) => ({
        url: getAbsoluteUrl(getLocalizedPath(locale, getMarketingPageRoutePath(slug))),
        changeFrequency,
        priority,
        alternates,
      }));
    }
  );

  const staticEntries: SitemapEntry[] = [
    ...availableBlogIndexLocales.map((locale) => {
      return {
        url: getAbsoluteUrl(getLocalizedPath(locale, "/blog/")),
        changeFrequency: "weekly" as const,
        priority: 0.7,
        alternates: getOptionalAlternates("/blog/", availableBlogIndexLocales),
      };
    }),
    ...availableDocIndexLocales.map((locale) => ({
      url: getAbsoluteUrl(getLocalizedPath(locale, "/docs/")),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: getOptionalAlternates("/docs/", availableDocIndexLocales),
    })),
  ];

  const blogEntries: SitemapEntry[] = blogPosts.flatMap((post) => {
    const availableLocales = getAvailableBlogLocales(post.slug);
    const alternates = getOptionalAlternates(
      `/blog/${post.slug}/`,
      availableLocales
    );

    return availableLocales.map((locale) => {
      const localizedPost = readBlogPost(post.slug, locale);
      if (localizedPost === null) {
        throw new Error(`Missing blog content for sitemap: ${post.slug} (${locale})`);
      }

      return {
        url: getAbsoluteUrl(getLocalizedPath(locale, `/blog/${post.slug}/`)),
        lastModified: getSitemapLastModified(localizedPost.updated ?? localizedPost.date),
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates,
      };
    });
  });

  const docEntries: SitemapEntry[] = docs.flatMap((doc) => {
    const availableLocales = getAvailableDocLocales(doc.slug);
    const alternates = getOptionalAlternates(
      `/docs/${doc.slug}/`,
      availableLocales
    );

    return availableLocales.map((locale) => ({
      url: getAbsoluteUrl(getLocalizedPath(locale, `/docs/${doc.slug}/`)),
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates,
    }));
  });

  const entries = [...marketingEntries, ...staticEntries, ...blogEntries, ...docEntries];
  checkSitemap(entries);
  return entries;
}
