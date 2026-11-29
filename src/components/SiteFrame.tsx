import type { AppLocale } from "@/lib/i18n/config";
import { getLanguageTag } from "@/lib/i18n/config";
import { getAnalyticsPage } from "@/lib/websiteAnalytics/catalog";
import { WEBSITE_ANALYTICS_TEST_ENABLED } from "@/lib/websiteAnalytics/development";
import { Header } from "./Header";
import { WebsiteAnalytics } from "./WebsiteAnalytics";
import { Footer } from "./Footer";

interface SiteFrameProps {
  readonly availableLocales: ReadonlyArray<AppLocale>;
  readonly children: React.ReactNode;
  readonly locale: AppLocale;
  readonly routePath: string;
}

export function SiteFrame(props: SiteFrameProps): React.JSX.Element {
  return (
    <>
      {WEBSITE_ANALYTICS_TEST_ENABLED && (
        <WebsiteAnalytics locale={props.locale} page={getAnalyticsPage(props.routePath)} />
      )}
      <Header locale={props.locale} />
      <main lang={getLanguageTag(props.locale)}>
        {props.children}
      </main>
      <Footer
        locale={props.locale}
        routePath={props.routePath}
        availableLocales={props.availableLocales}
      />
    </>
  );
}
