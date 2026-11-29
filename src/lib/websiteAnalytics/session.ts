import {
  postAnalyticsEvent,
  requestVisitorIdentity,
  requestVisitorPolicy,
  type AnalyticsEvent,
  type VisitorConsent,
  type VisitorIdentity,
  type VisitorPolicy,
} from "./contract";
import {
  ANALYTICS_COLLECTION_STORAGE_KEY,
  ANALYTICS_STORAGE_KEY,
  DEFAULT_ANALYTICS_PREFERENCES,
  hasBrowserPrivacySignal,
  parseAnalyticsPreferences,
  readAnalyticsCollectionEnabled,
  type AnalyticsPreferences,
} from "./preferences";
import { getAnalyticsBaseUrl, WEBSITE_ANALYTICS_MODE } from "./transport";

interface AnalyticsSettings {
  readonly active: boolean;
  readonly enabled: boolean;
  readonly identityAllowed: boolean;
  readonly canGrant: boolean;
  readonly showPrompt: boolean;
  readonly privacySignal: boolean;
  readonly error: "storage" | "policy" | "identity" | null;
}

const INACTIVE_SETTINGS: AnalyticsSettings = {
  active: false,
  enabled: false,
  identityAllowed: false,
  canGrant: false,
  showPrompt: false,
  privacySignal: false,
  error: null,
};

export type AnalyticsDelivery =
  | { readonly mode: "persistent"; readonly visitorToken: string; readonly binding: AbortSignal }
  | { readonly mode: "daily_hash" | "aggregate" };

const listeners = new Set<() => void>();
let settings = INACTIVE_SETTINGS;
let baseUrl: string | null = null;
let rawPreferences: string | null = null;
let preferences = DEFAULT_ANALYTICS_PREFERENCES;
let collectionEnabled = true;
let privacySignal = false;
let storageError = false;
let requestError: "policy" | "identity" | null = null;
let policy: VisitorPolicy | null = null;
let scope: AbortController;
let requestingPolicy = false;
let requestingIdentity = false;

export function subscribeToAnalytics(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getAnalyticsSettings(): AnalyticsSettings {
  return settings;
}

export function getInactiveAnalyticsSettings(): AnalyticsSettings {
  return INACTIVE_SETTINGS;
}

function mayCollect(): boolean {
  return baseUrl !== null && collectionEnabled && !storageError && !privacySignal && !hasBrowserPrivacySignal();
}

function getValidVisitor(): VisitorIdentity | null {
  const visitor = preferences.visitor;
  const mayUse = preferences.decision === "granted" || (preferences.decision === null && policy?.consentRequired === false);
  return mayUse && visitor !== null && Date.parse(visitor.expiresAt) > Date.now() ? visitor : null;
}

function publishSettings(): void {
  const canGrant = mayCollect() && policy !== null && !requestingIdentity;
  settings = {
    active: true,
    enabled: collectionEnabled,
    identityAllowed: !privacySignal && (preferences.decision === "granted" || preferences.visitor !== null),
    canGrant,
    showPrompt: mayCollect() && policy?.consentRequired === true && preferences.decision === null,
    privacySignal,
    error: storageError ? "storage" : requestError,
  };
  listeners.forEach((listener) => listener());
}

function invalidateRequests(): void {
  scope.abort();
  scope = new AbortController();
  requestingPolicy = false;
  requestingIdentity = false;
}

function savePreferences(next: AnalyticsPreferences): void {
  try {
    const raw = JSON.stringify(next);
    localStorage.setItem(ANALYTICS_STORAGE_KEY, raw);
    rawPreferences = raw;
    preferences = next;
  } catch {
    storageError = true;
    invalidateRequests();
  }
}

async function mintIdentity(consent: VisitorConsent): Promise<void> {
  syncBrowserState();
  if (baseUrl === null || policy === null || !mayCollect() || requestingIdentity) return;

  const signal = scope.signal;
  requestingIdentity = true;
  requestError = null;
  publishSettings();
  try {
    const visitor = await requestVisitorIdentity(baseUrl, signal, consent);
    syncBrowserState();
    if (signal.aborted || !mayCollect()) return;

    savePreferences({ ...preferences, visitor });
  } catch {
    if (!signal.aborted) requestError = "identity";
  } finally {
    if (!signal.aborted) requestingIdentity = false;
    publishSettings();
  }
}

function reconcileIdentity(): void {
  if (policy === null || preferences.decision === "declined" || getValidVisitor() !== null) return;

  if (preferences.decision === "granted") {
    void mintIdentity("granted");
  } else if (!policy.consentRequired) {
    void mintIdentity("not_required");
  }
}

async function loadPolicy(): Promise<void> {
  const endpoint = baseUrl;
  if (endpoint === null || !mayCollect() || requestingPolicy) return;

  const signal = scope.signal;
  requestingPolicy = true;
  try {
    for (let attempt = 0; attempt < 2 && !signal.aborted; attempt++) {
      try {
        const result = await requestVisitorPolicy(endpoint, signal);
        syncBrowserState();
        if (signal.aborted || !mayCollect()) return;

        policy = result;
        requestError = null;
        if (result.consentRequired && preferences.decision === null && preferences.visitor !== null) {
          savePreferences({ ...preferences, visitor: null });
        }
        reconcileIdentity();
        return;
      } catch {
        syncBrowserState();
        if (!signal.aborted) console.warn("Website analytics visitor policy request failed.");
      }
    }
    if (!signal.aborted) requestError = "policy";
  } finally {
    if (!signal.aborted) requestingPolicy = false;
    publishSettings();
  }
}

function syncBrowserState(): void {
  if (storageError) return;

  const nextPrivacySignal = hasBrowserPrivacySignal();
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    const nextCollectionEnabled = readAnalyticsCollectionEnabled();
    if (raw === rawPreferences && nextCollectionEnabled === collectionEnabled && nextPrivacySignal === privacySignal) return;

    preferences = parseAnalyticsPreferences(raw);
    rawPreferences = raw;
    collectionEnabled = nextCollectionEnabled;
    privacySignal = nextPrivacySignal;
  } catch {
    storageError = true;
  }

  invalidateRequests();
  clearSignaledIdentity();
  restartPolicy();
}

function clearSignaledIdentity(): void {
  if (privacySignal && !storageError && (preferences.visitor !== null || preferences.decision === "granted")) {
    savePreferences({
      ...preferences,
      visitor: null,
      decision: preferences.decision === "declined" ? "declined" : null,
    });
  }
}

function restartPolicy(): void {
  policy = null;
  requestError = null;
  publishSettings();
  void loadPolicy();
}

function resumeAnalytics(): void {
  syncBrowserState();
  if (policy === null) void loadPolicy();
  else reconcileIdentity();
}

export function startWebsiteAnalytics(): boolean {
  if (baseUrl !== null) {
    resumeAnalytics();
    return true;
  }

  baseUrl = getAnalyticsBaseUrl(WEBSITE_ANALYTICS_MODE, window.location);
  if (baseUrl === null) return false;

  scope = new AbortController();
  privacySignal = hasBrowserPrivacySignal();
  try {
    rawPreferences = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    preferences = parseAnalyticsPreferences(rawPreferences);
    collectionEnabled = readAnalyticsCollectionEnabled();
  } catch {
    storageError = true;
  }
  clearSignaledIdentity();
  restartPolicy();

  window.addEventListener("storage", (event) => {
    if (event.key === ANALYTICS_STORAGE_KEY || event.key === ANALYTICS_COLLECTION_STORAGE_KEY || event.key === null) {
      syncBrowserState();
    }
  });
  window.addEventListener("focus", resumeAnalytics);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resumeAnalytics();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      syncBrowserState();
      invalidateRequests();
      restartPolicy();
    }
  });
  return true;
}

export function changeAnalyticsCollection(enabled: boolean): void {
  syncBrowserState();
  if (storageError || collectionEnabled === enabled) return;

  invalidateRequests();
  try {
    if (enabled) localStorage.removeItem(ANALYTICS_COLLECTION_STORAGE_KEY);
    else localStorage.setItem(ANALYTICS_COLLECTION_STORAGE_KEY, "disabled");
    collectionEnabled = enabled;
  } catch {
    storageError = true;
  }
  restartPolicy();
}

export function declineAnalyticsIdentity(): void {
  syncBrowserState();
  if (storageError) return;

  invalidateRequests();
  savePreferences({ ...preferences, visitor: null, decision: "declined" });
  requestError = null;
  publishSettings();
  if (policy === null) void loadPolicy();
}

export function grantAnalyticsIdentity(): void {
  syncBrowserState();
  if (!mayCollect() || policy === null || requestingIdentity) return;

  if (preferences.decision !== "granted") {
    savePreferences({ ...preferences, decision: "granted", visitor: null });
  }
  publishSettings();
  reconcileIdentity();
}

export function retryAnalyticsIdentity(): void {
  syncBrowserState();
  reconcileIdentity();
}

export function getPendingAnalyticsIdentityScope(): AbortSignal | null {
  return requestingIdentity ? scope.signal : null;
}

export function getAnalyticsDelivery(): AnalyticsDelivery | null {
  if (!mayCollect() || policy === null) return null;

  const visitor = getValidVisitor();
  if (visitor !== null) return { mode: "persistent", visitorToken: visitor.visitorToken, binding: scope.signal };

  if (policy.cookielessMode === "off") return null;

  return { mode: policy.cookielessMode };
}

export function sendAnalyticsEvent(event: AnalyticsEvent, delivery: AnalyticsDelivery): Promise<boolean> | null {
  const endpoint = baseUrl;
  if (endpoint === null) return null;

  const signal = scope.signal;

  function canSend(): boolean {
    syncBrowserState();
    if (signal.aborted || !mayCollect() || policy === null) return false;

    if (delivery.mode === "persistent") {
      return getValidVisitor()?.visitorToken === delivery.visitorToken && event.visitorToken === delivery.visitorToken;
    }
    if (policy.cookielessMode !== delivery.mode) return false;
    return delivery.mode !== "daily_hash" || event.occurredAt.slice(0, 10) === new Date().toISOString().slice(0, 10);
  }

  async function send(url: string): Promise<boolean> {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0 && !canSend()) return false;
      try {
        const status = await postAnalyticsEvent(url, signal, event);
        if (status === 202) return true;

        console.warn("Website analytics event rejected", { status });
        if (status < 500) return false;
      } catch {
        if (!signal.aborted) console.warn("Website analytics event request failed.");
      }
    }
    return false;
  }

  return canSend() ? send(endpoint) : null;
}
