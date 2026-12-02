import type { Event as SentryEvent } from "@sentry/core";
import { SENTRY_REJECTION_PREFIX } from "./lib/sentryRedaction";
import {
  errorMonitoringOptions,
  isSentryEnvironment,
  requirePublicSentryDsn,
  restrictSentryTransport,
  type SentryEnvironment,
} from "./lib/sentryTransport";

const MAX_STARTUP_ERRORS = 10;
type StartupError = ErrorEvent | PromiseRejectionEvent;
type SentrySdk = typeof import("@sentry/nextjs");
type SentryClient = NonNullable<ReturnType<SentrySdk["init"]>>;

function initializeSentry(Sentry: SentrySdk, environment: SentryEnvironment, dsn: string): SentryClient {
  const client = Sentry.init({
    ...errorMonitoringOptions,
    dsn,
    environment,
    profileSessionSampleRate: 0,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 0,
    integrations: (defaults) => defaults.filter(({ name }) =>
      ["EventFilters", "GlobalHandlers", "Dedupe", "NextjsClientStackFrameNormalization"].includes(name)
    ),
    transport: (options: Parameters<typeof Sentry.makeFetchTransport>[0]) =>
      restrictSentryTransport(Sentry.makeFetchTransport({
        ...options,
        fetchOptions: { credentials: "omit", referrerPolicy: "no-referrer" },
      }), environment, "browser"),
  });

  if (!client) throw new Error("Sentry did not initialize a browser client.");
  return client;
}

async function captureStartupError(Sentry: SentrySdk, client: SentryClient, event: StartupError): Promise<void> {
  const isScriptError = event instanceof ErrorEvent;
  const originalException: unknown = isScriptError ? event.error : event.reason;
  const isPrimitive = originalException === null ||
    (typeof originalException !== "object" && typeof originalException !== "function");
  const report: SentryEvent = !isScriptError && isPrimitive
    ? { exception: { values: [{
      type: "UnhandledRejection",
      value: SENTRY_REJECTION_PREFIX + String(originalException),
    }] } }
    : await client.eventFromException(isScriptError ? originalException ?? event.message : originalException);

  const exception = report.exception?.values?.[0];
  if (isScriptError && exception && !exception.stacktrace?.frames?.length && event.filename) {
    exception.stacktrace = { frames: [{
      filename: event.filename, lineno: event.lineno, colno: event.colno, in_app: true,
    }] };
  }

  Sentry.captureEvent({ ...report, level: "error" }, {
    originalException,
    mechanism: {
      type: isScriptError ? "auto.browser.global_handlers.onerror" : "auto.browser.global_handlers.onunhandledrejection",
      handled: false,
    },
  });
}

function watchFirstError(environment: SentryEnvironment, dsn: string): void {
  const pending: StartupError[] = [];
  let loading = false;

  function stopListening(): void {
    window.removeEventListener("error", onError);
    window.removeEventListener("unhandledrejection", enqueue);
  }

  async function loadSentry(): Promise<void> {
    let Sentry: SentrySdk;
    let client: SentryClient;
    try {
      Sentry = await import("@sentry/nextjs");
      stopListening();
      client = initializeSentry(Sentry, environment, dsn);
    } catch (error) {
      stopListening();
      pending.length = 0;
      console.error("Nentaf browser error monitoring failed to start.", error);
      return;
    }

    for (const event of pending) {
      try {
        await captureStartupError(Sentry, client, event);
      } catch (error) {
        console.error("Nentaf browser error monitoring could not report a startup error.", error);
      }
    }
    pending.length = 0;
  }

  function enqueue(event: StartupError): void {
    if (pending.length < MAX_STARTUP_ERRORS) pending.push(event);
    if (loading) return;
    loading = true;
    void loadSentry();
  }

  function onError(event: Event): void {
    if (event instanceof ErrorEvent) enqueue(event);
  }

  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", enqueue);
}

const environment = process.env.NEXT_PUBLIC_VERCEL_ENV;
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (isSentryEnvironment(environment) && dsn) {
  watchFirstError(environment, requirePublicSentryDsn(dsn));
}
