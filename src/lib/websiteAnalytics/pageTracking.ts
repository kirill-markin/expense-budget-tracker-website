import type { AppLocale } from "@/lib/i18n/config";
import { classifyDevice, classifyPageReferrer, type PageAttribution } from "./attribution";
import { isAnalyticsLinkOnPage, type AnalyticsPage } from "./catalog";
import type { AnalyticsEvent } from "./contract";
import {
  getAnalyticsDelivery,
  getPendingAnalyticsIdentityScope,
  sendAnalyticsEvent,
  subscribeToAnalytics,
  type AnalyticsDelivery,
} from "./session";

const ACTIVE_READ_MS = 10_000;
const INTERACTIONS = ["pointerdown", "keydown", "wheel"] as const;

interface AcceptedView {
  readonly eventId: string;
  readonly occurredAt: string;
  readonly delivery: AnalyticsDelivery;
}

interface Visit {
  readonly pageId: string;
  readonly locale: AppLocale;
  readonly attribution: PageAttribution;
  attemptedView: boolean;
  acceptedView: AcceptedView | null;
  pendingIdentityScope: AbortSignal | null;
  visibleMs: number;
  interacted: boolean;
  engaged: boolean;
}

let currentVisit: Visit | null = null;

function newVisit(pageId: string, locale: AppLocale, attribution: PageAttribution): Visit {
  return {
    pageId, locale, attribution, attemptedView: false, acceptedView: null,
    pendingIdentityScope: null, visibleMs: 0, interacted: false, engaged: false,
  };
}

function eventFields(
  pageId: string,
  delivery: AnalyticsDelivery,
): Pick<AnalyticsEvent, "schemaVersion" | "eventId" | "occurredAt" | "pageId" | "visitorToken"> {
  return {
    schemaVersion: 1 as const,
    eventId: crypto.randomUUID(),
    occurredAt: new Date().toISOString(),
    pageId,
    ...(delivery.mode === "persistent" ? { visitorToken: delivery.visitorToken } : {}),
  };
}

function getParentViewId(view: AcceptedView | null, delivery: AnalyticsDelivery, occurredAt: string): string | undefined {
  if (view === null || view.delivery.mode !== delivery.mode || delivery.mode === "aggregate") return undefined;

  if (delivery.mode === "persistent" && view.delivery.mode === "persistent" &&
    (view.delivery.binding !== delivery.binding || view.delivery.visitorToken !== delivery.visitorToken)) return undefined;
  if (delivery.mode === "daily_hash" && view.occurredAt.slice(0, 10) !== occurredAt.slice(0, 10)) return undefined;

  return view.eventId;
}

function sendPageView(visit: Visit, delivery: AnalyticsDelivery): boolean {
  const event = {
    ...eventFields(visit.pageId, delivery),
    name: "site_page_viewed" as const,
    locale: visit.locale,
    ...visit.attribution,
    device: classifyDevice(navigator.userAgent),
  };
  const sent = sendAnalyticsEvent(event, delivery);
  if (sent === null) return false;

  visit.attemptedView = true;
  void sent.then((accepted) => {
    if (accepted) visit.acceptedView = { eventId: event.eventId, occurredAt: event.occurredAt, delivery };
  });
  return true;
}

function deferPageView(visit: Visit, signal: AbortSignal): void {
  if (visit.pendingIdentityScope === signal) return;
  visit.pendingIdentityScope = signal;

  // A visible visit still counts if a CTA changes routes before identity resolves.
  const unsubscribe = subscribeToAnalytics(() => {
    if (getPendingAnalyticsIdentityScope() === signal) return;
    unsubscribe();
    if (visit.pendingIdentityScope !== signal) return;
    visit.pendingIdentityScope = null;
    if (signal.aborted || visit.attemptedView) return;

    const delivery = getAnalyticsDelivery();
    if (delivery !== null) sendPageView(visit, delivery);
  });
}

export function observeAnalyticsPage(page: AnalyticsPage, locale: AppLocale): () => void {
  if (currentVisit?.pageId !== page.id || currentVisit.locale !== locale) {
    const attribution: PageAttribution = currentVisit === null
      ? classifyPageReferrer(document.referrer, window.location.origin)
      : { source: "internal" };
    currentVisit = newVisit(page.id, locale, attribution);
  }

  let visit = currentVisit;
  let visibleSince: number | null = null;
  let timer: number | undefined;

  function pauseVisibleTime(): void {
    if (visibleSince !== null) {
      visit.visibleMs += performance.now() - visibleSince;
      visibleSince = null;
    }
  }

  function update(): void {
    window.clearTimeout(timer);
    if (currentVisit !== visit || document.visibilityState !== "visible") {
      pauseVisibleTime();
      return;
    }

    const pendingIdentity = visit.attemptedView ? null : getPendingAnalyticsIdentityScope();
    if (pendingIdentity !== null) deferPageView(visit, pendingIdentity);

    const delivery = getAnalyticsDelivery();
    if (delivery === null) {
      pauseVisibleTime();
      return;
    }

    const now = performance.now();
    visibleSince ??= now;

    if (!visit.attemptedView && (pendingIdentity !== null || !sendPageView(visit, delivery))) return;

    if (!visit.interacted || visit.engaged) return;

    const remainingMs = ACTIVE_READ_MS - visit.visibleMs - (now - visibleSince);
    if (remainingMs > 0) {
      timer = window.setTimeout(update, remainingMs);
      return;
    }

    const fields = eventFields(page.id, delivery);
    const pageViewId = getParentViewId(visit.acceptedView, delivery, fields.occurredAt);
    visit.engaged = sendAnalyticsEvent({ ...fields, name: "site_page_engaged", pageViewId }, delivery) !== null;
  }

  function onInteraction(event: Event): void {
    if (!event.isTrusted || visit.interacted || visibleSince === null ||
      (event.target instanceof Element && event.target.closest("[data-analytics-controls]") !== null)) return;

    visit.interacted = true;
    update();
  }

  function onClick(event: MouseEvent): void {
    if (!event.isTrusted || currentVisit !== visit || (event.type === "auxclick" && event.button !== 1) ||
      !(event.target instanceof Element)) return;

    const linkId = event.target.closest("a[data-analytics-link]")?.getAttribute("data-analytics-link");
    if (!linkId || !isAnalyticsLinkOnPage(linkId, page)) return;

    const delivery = getAnalyticsDelivery();
    if (delivery === null) return;

    const fields = eventFields(page.id, delivery);
    const pageViewId = getParentViewId(visit.acceptedView, delivery, fields.occurredAt);
    void sendAnalyticsEvent({ ...fields, name: "site_link_clicked", linkId, pageViewId }, delivery);
  }

  function onPageShow(event: PageTransitionEvent): void {
    if (!event.persisted) return;

    pauseVisibleTime();
    visit = newVisit(page.id, locale, { source: "other" });
    currentVisit = visit;
    update();
  }

  const unsubscribe = subscribeToAnalytics(update);
  document.addEventListener("visibilitychange", update);
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
  window.addEventListener("pageshow", onPageShow);
  INTERACTIONS.forEach((type) => document.addEventListener(type, onInteraction, { capture: true, passive: true }));
  update();

  return () => {
    pauseVisibleTime();
    window.clearTimeout(timer);
    unsubscribe();
    document.removeEventListener("visibilitychange", update);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("auxclick", onClick, true);
    window.removeEventListener("pageshow", onPageShow);
    INTERACTIONS.forEach((type) => document.removeEventListener(type, onInteraction, true));
  };
}
