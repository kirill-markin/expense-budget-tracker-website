import * as Sentry from "@sentry/nextjs";
import { errorMonitoringOptions, isSentryEnvironment, requirePublicSentryDsn, restrictSentryTransport } from "./lib/sentryTransport";

const environment = process.env.NEXT_PUBLIC_VERCEL_ENV;
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (isSentryEnvironment(environment) && dsn) {
  Sentry.init({
    ...errorMonitoringOptions,
    dsn: requirePublicSentryDsn(dsn),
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
}
