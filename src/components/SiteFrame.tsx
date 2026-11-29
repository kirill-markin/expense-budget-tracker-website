import { getAnalyticsMessages } from "@/lib/i18n/analyticsMessages";
import { getLanguageTag, type AppLocale } from "@/lib/i18n/config";
import { getSiteMessages } from "@/lib/i18n/messages";
import { getAnalyticsPage } from "@/lib/websiteAnalytics/catalog";
import { WEBSITE_ANALYTICS_CONFIGURED } from "@/lib/websiteAnalytics/transport";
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
      {WEBSITE_ANALYTICS_CONFIGURED && (
        <WebsiteAnalytics
          locale={props.locale}
          messages={getAnalyticsMessages(props.locale)}
          page={getAnalyticsPage(props.routePath)}
          privacyPolicyLabel={getSiteMessages(props.locale).footer.privacyPolicy}
        />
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
