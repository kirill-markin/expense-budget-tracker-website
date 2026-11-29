import { isRecord, isVisitorIdentity, type VisitorIdentity } from "./contract";

export const ANALYTICS_STORAGE_KEY = "nentaf.website-analytics.v1";
export const ANALYTICS_COLLECTION_STORAGE_KEY = "nentaf.website-analytics.collection.v1";

export interface AnalyticsPreferences {
  readonly decision: "granted" | "declined" | null;
  readonly visitor: VisitorIdentity | null;
}

export const DEFAULT_ANALYTICS_PREFERENCES: AnalyticsPreferences = {
  decision: null,
  visitor: null,
};

export function parseAnalyticsPreferences(raw: string | null): AnalyticsPreferences {
  if (raw === null) return DEFAULT_ANALYTICS_PREFERENCES;

  const value: unknown = JSON.parse(raw);
  if (!isRecord(value) || (value.decision !== null && value.decision !== "granted" && value.decision !== "declined") ||
    (value.visitor !== null && !isVisitorIdentity(value.visitor))) {
    throw new Error("Stored website analytics preferences do not match v1.");
  }

  return {
    decision: value.decision,
    visitor: value.decision !== "declined" && isVisitorIdentity(value.visitor)
      ? { visitorToken: value.visitor.visitorToken, expiresAt: value.visitor.expiresAt }
      : null,
  };
}

export function readAnalyticsCollectionEnabled(): boolean {
  const value = localStorage.getItem(ANALYTICS_COLLECTION_STORAGE_KEY);
  if (value !== null && value !== "disabled") {
    throw new Error("Stored website analytics collection preference does not match v1.");
  }
  return value === null;
}

export function hasBrowserPrivacySignal(): boolean {
  const browser: Navigator & { readonly globalPrivacyControl?: boolean } = navigator;
  const legacyWindow: Window & { readonly doNotTrack?: string } = window;

  return browser.globalPrivacyControl === true ||
    [browser.doNotTrack, legacyWindow.doNotTrack].some((value) => value === "1" || value === "yes");
}
