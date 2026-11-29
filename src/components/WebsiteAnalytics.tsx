"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import type { AppLocale } from "@/lib/i18n/config";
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

interface WebsiteAnalyticsProps {
  readonly locale: AppLocale;
  readonly page: AnalyticsPage;
}

export function WebsiteAnalytics({ locale, page }: WebsiteAnalyticsProps): React.JSX.Element | null {
  const settings = useAnalyticsSettings();

  useEffect(() => {
    if (startWebsiteAnalytics()) return observeAnalyticsPage(page, locale);
  }, [locale, page]);

  if (!settings.showPrompt) return null;

  return (
    <aside
      aria-label="Website analytics"
      className={styles.banner}
      data-analytics-controls
      data-testid="analytics-consent-banner"
      lang="en"
      dir="ltr"
    >
      <p>Allow a visitor ID so Nentaf can measure return visits in this browser?</p>
      <Link href={getLocalizedPath(locale, "/privacy/")}>Privacy policy</Link>
      <div className={styles.actions}>
        <button
          data-testid="analytics-consent-allow"
          disabled={!settings.canGrant}
          onClick={grantAnalyticsIdentity}
          type="button"
        >
          Allow
        </button>
        <button data-testid="analytics-consent-decline" onClick={declineAnalyticsIdentity} type="button">
          Decline
        </button>
      </div>
    </aside>
  );
}

const SETTINGS_ERRORS = {
  storage: "This browser could not save or read your settings. Analytics is paused on this page.",
  policy: "Website analytics is paused while the visitor policy is unavailable.",
  identity: "Could not create a visitor ID.",
} as const;

export function WebsiteAnalyticsSettings({ placement }: {
  readonly placement: "footer" | "privacy";
}): React.JSX.Element | null {
  const settings = useAnalyticsSettings();
  if (!settings.active) return null;

  return (
    <details
      className={styles.settings}
      data-analytics-controls
      data-testid={`analytics-settings-${placement}`}
      lang="en"
      dir="ltr"
    >
      <summary>Analytics settings</summary>
      <div className={styles.settingsContent}>
        <label>
          <input
            checked={settings.enabled}
            data-testid="analytics-collection-toggle"
            disabled={settings.error === "storage"}
            onChange={(event) => changeAnalyticsCollection(event.target.checked)}
            type="checkbox"
          />
          Website analytics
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
          Allow a visitor ID
        </label>
        {settings.privacySignal && <p>Your browser privacy signal pauses analytics.</p>}
        {settings.error !== null && <p role="status">{SETTINGS_ERRORS[settings.error]}</p>}
        {settings.error === "identity" && settings.canGrant && (
          <button onClick={retryAnalyticsIdentity} type="button">Retry visitor ID</button>
        )}
      </div>
    </details>
  );
}
