"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import type { AnalyticsMessages } from "@/lib/i18n/analyticsMessages";
import { getLanguageTag, getTextDirection, type AppLocale } from "@/lib/i18n/config";
import { getLocalizedPath } from "@/lib/i18n/routing";
import type { AnalyticsPage } from "@/lib/websiteAnalytics/catalog";
import { observeAnalyticsPage } from "@/lib/websiteAnalytics/pageTracking";
import {
  changeAnalyticsCollection,
  declineAnalyticsIdentity,
  getAnalyticsSettings,
  getInactiveAnalyticsSettings,
  grantAnalyticsIdentity,
  retryAnalyticsIdentity,
  startWebsiteAnalytics,
  subscribeToAnalytics,
} from "@/lib/websiteAnalytics/session";
import styles from "./WebsiteAnalytics.module.css";

function useAnalyticsSettings() {
  return useSyncExternalStore(subscribeToAnalytics, getAnalyticsSettings, getInactiveAnalyticsSettings);
}

interface LocalizedAnalyticsProps {
  readonly locale: AppLocale;
  readonly messages: AnalyticsMessages;
}

interface WebsiteAnalyticsProps extends LocalizedAnalyticsProps {
  readonly page: AnalyticsPage;
  readonly privacyPolicyLabel: string;
}

export function WebsiteAnalytics({
  locale,
  messages,
  page,
  privacyPolicyLabel,
}: WebsiteAnalyticsProps): React.JSX.Element | null {
  const settings = useAnalyticsSettings();

  useEffect(() => {
    if (startWebsiteAnalytics()) return observeAnalyticsPage(page, locale);
  }, [locale, page]);

  if (!settings.showPrompt) return null;

  return (
    <aside
      aria-label={messages.title}
      className={styles.banner}
      data-analytics-controls
      data-testid="analytics-consent-banner"
      lang={getLanguageTag(locale)}
      dir={getTextDirection(locale)}
    >
      <p>{messages.prompt}</p>
      <Link href={getLocalizedPath(locale, "/privacy/")}>{privacyPolicyLabel}</Link>
      <div className={styles.actions}>
        <button
          data-testid="analytics-consent-allow"
          disabled={!settings.canGrant}
          onClick={grantAnalyticsIdentity}
          type="button"
        >
          {messages.allow}
        </button>
        <button data-testid="analytics-consent-decline" onClick={declineAnalyticsIdentity} type="button">
          {messages.decline}
        </button>
      </div>
    </aside>
  );
}

interface WebsiteAnalyticsSettingsProps extends LocalizedAnalyticsProps {
  readonly placement: "footer" | "privacy";
}

export function WebsiteAnalyticsSettings({
  locale,
  messages,
  placement,
}: WebsiteAnalyticsSettingsProps): React.JSX.Element | null {
  const settings = useAnalyticsSettings();
  if (!settings.active) return null;

  return (
    <details
      className={styles.settings}
      data-analytics-controls
      data-testid={`analytics-settings-${placement}`}
      lang={getLanguageTag(locale)}
      dir={getTextDirection(locale)}
    >
      <summary>{messages.settings}</summary>
      <div className={styles.settingsContent}>
        <label>
          <input
            checked={settings.enabled}
            data-testid="analytics-collection-toggle"
            disabled={settings.error === "storage"}
            onChange={(event) => changeAnalyticsCollection(event.target.checked)}
            type="checkbox"
          />
          {messages.title}
        </label>
        <label>
          <input
            checked={settings.identityAllowed}
            data-testid="analytics-identity-toggle"
            disabled={settings.error === "storage" || (!settings.identityAllowed && !settings.canGrant)}
            onChange={(event) => {
              if (event.target.checked) grantAnalyticsIdentity();
              else declineAnalyticsIdentity();
            }}
            type="checkbox"
          />
          {messages.allowVisitorId}
        </label>
        {settings.privacySignal && <p>{messages.privacySignal}</p>}
        {settings.error !== null && <p role="status">{messages.errors[settings.error]}</p>}
        {settings.error === "identity" && settings.canGrant && (
          <button onClick={retryAnalyticsIdentity} type="button">{messages.retryIdentity}</button>
        )}
      </div>
    </details>
  );
}
