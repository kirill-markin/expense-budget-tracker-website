import { join } from "path";
import type { DocSlug } from "@/data/docs";
import type { AppLocale } from "@/lib/i18n/config";
import type { MarketingPageSlug } from "./types";

export type ContentSection = "blog" | "docs" | "pages";
export type StructuredMarketingPageSlug = Extract<
  MarketingPageSlug,
  "home" | "features" | "pricing"
>;
export type MarkdownBackedPageSlug = Extract<
  MarketingPageSlug,
  "privacy" | "support" | "terms"
>;

const CONTENT_ROOT_DIR = join(process.cwd(), "src", "content");

export function getContentSectionDirectory(
  locale: AppLocale,
  section: ContentSection
): string {
  switch (section) {
    case "blog":
      switch (locale) {
        case "en": return join(CONTENT_ROOT_DIR, "en", "blog");
        case "es": return join(CONTENT_ROOT_DIR, "es", "blog");
        case "ru": return join(CONTENT_ROOT_DIR, "ru", "blog");
        case "uk": return join(CONTENT_ROOT_DIR, "uk", "blog");
        case "fa": return join(CONTENT_ROOT_DIR, "fa", "blog");
        case "zh": return join(CONTENT_ROOT_DIR, "zh", "blog");
        case "ar": return join(CONTENT_ROOT_DIR, "ar", "blog");
        case "he": return join(CONTENT_ROOT_DIR, "he", "blog");
        case "de": return join(CONTENT_ROOT_DIR, "de", "blog");
        case "fr": return join(CONTENT_ROOT_DIR, "fr", "blog");
        case "id": return join(CONTENT_ROOT_DIR, "id", "blog");
        case "it": return join(CONTENT_ROOT_DIR, "it", "blog");
        case "ja": return join(CONTENT_ROOT_DIR, "ja", "blog");
        case "ko": return join(CONTENT_ROOT_DIR, "ko", "blog");
        case "pl": return join(CONTENT_ROOT_DIR, "pl", "blog");
        case "pt-br": return join(CONTENT_ROOT_DIR, "pt-br", "blog");
        case "tr": return join(CONTENT_ROOT_DIR, "tr", "blog");
        case "vi": return join(CONTENT_ROOT_DIR, "vi", "blog");
        case "zh-hant": return join(CONTENT_ROOT_DIR, "zh-hant", "blog");
        default:
          throw new Error(`Unsupported content locale: ${locale}`);
      }
    case "docs":
      switch (locale) {
        case "en": return join(CONTENT_ROOT_DIR, "en", "docs");
        case "es": return join(CONTENT_ROOT_DIR, "es", "docs");
        case "ru": return join(CONTENT_ROOT_DIR, "ru", "docs");
        case "uk": return join(CONTENT_ROOT_DIR, "uk", "docs");
        case "fa": return join(CONTENT_ROOT_DIR, "fa", "docs");
        case "zh": return join(CONTENT_ROOT_DIR, "zh", "docs");
        case "ar": return join(CONTENT_ROOT_DIR, "ar", "docs");
        case "he": return join(CONTENT_ROOT_DIR, "he", "docs");
        case "de": return join(CONTENT_ROOT_DIR, "de", "docs");
        case "fr": return join(CONTENT_ROOT_DIR, "fr", "docs");
        case "id": return join(CONTENT_ROOT_DIR, "id", "docs");
        case "it": return join(CONTENT_ROOT_DIR, "it", "docs");
        case "ja": return join(CONTENT_ROOT_DIR, "ja", "docs");
        case "ko": return join(CONTENT_ROOT_DIR, "ko", "docs");
        case "pl": return join(CONTENT_ROOT_DIR, "pl", "docs");
        case "pt-br": return join(CONTENT_ROOT_DIR, "pt-br", "docs");
        case "tr": return join(CONTENT_ROOT_DIR, "tr", "docs");
        case "vi": return join(CONTENT_ROOT_DIR, "vi", "docs");
        case "zh-hant": return join(CONTENT_ROOT_DIR, "zh-hant", "docs");
        default:
          throw new Error(`Unsupported content locale: ${locale}`);
      }
    case "pages":
      switch (locale) {
        case "en": return join(CONTENT_ROOT_DIR, "en", "pages");
        case "es": return join(CONTENT_ROOT_DIR, "es", "pages");
        case "ru": return join(CONTENT_ROOT_DIR, "ru", "pages");
        case "uk": return join(CONTENT_ROOT_DIR, "uk", "pages");
        case "fa": return join(CONTENT_ROOT_DIR, "fa", "pages");
        case "zh": return join(CONTENT_ROOT_DIR, "zh", "pages");
        case "ar": return join(CONTENT_ROOT_DIR, "ar", "pages");
        case "he": return join(CONTENT_ROOT_DIR, "he", "pages");
        case "de": return join(CONTENT_ROOT_DIR, "de", "pages");
        case "fr": return join(CONTENT_ROOT_DIR, "fr", "pages");
        case "id": return join(CONTENT_ROOT_DIR, "id", "pages");
        case "it": return join(CONTENT_ROOT_DIR, "it", "pages");
        case "ja": return join(CONTENT_ROOT_DIR, "ja", "pages");
        case "ko": return join(CONTENT_ROOT_DIR, "ko", "pages");
        case "pl": return join(CONTENT_ROOT_DIR, "pl", "pages");
        case "pt-br": return join(CONTENT_ROOT_DIR, "pt-br", "pages");
        case "tr": return join(CONTENT_ROOT_DIR, "tr", "pages");
        case "vi": return join(CONTENT_ROOT_DIR, "vi", "pages");
        case "zh-hant": return join(CONTENT_ROOT_DIR, "zh-hant", "pages");
        default:
          throw new Error(`Unsupported content locale: ${locale}`);
      }
    default:
      throw new Error(`Unsupported content section: ${section}`);
  }
}

export function getDocFilePath(slug: DocSlug, locale: AppLocale): string {
  return join(getContentSectionDirectory(locale, "docs"), `${slug}.md`);
}

export function getBlogFilePath(slug: string, locale: AppLocale): string {
  return join(getContentSectionDirectory(locale, "blog"), `${slug}.md`);
}

export function getMarkdownPageFilePath(
  slug: MarkdownBackedPageSlug,
  locale: AppLocale
): string {
  return join(getContentSectionDirectory(locale, "pages"), slug, "index.md");
}
