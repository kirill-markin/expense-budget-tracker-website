import * as Sentry from "@sentry/nextjs";
import { errorMonitoringOptions, isSentryEnvironment, requirePublicSentryDsn, restrictSentryTransport, type SentryEnvironment } from "./lib/sentryTransport";

export { captureRequestError } from "@sentry/nextjs";

export function initSentry(environment: SentryEnvironment, dsn: string): void {
  Sentry.init({
    ...errorMonitoringOptions,
    dsn: requirePublicSentryDsn(dsn),
    environment,
    profileSessionSampleRate: 0,
    enableOpenTelemetrySetup: false,
    enableRuntimeChannelInjection: false,
    spotlight: false,
    integrations: (defaults) => defaults.filter(({ name }) =>
      ["EventFilters", "Dedupe", "DistDirRewriteFrames"].includes(name)
    ),
    transport: (options: Parameters<typeof Sentry.makeNodeTransport>[0]) =>
      restrictSentryTransport(Sentry.makeNodeTransport(options), environment, "nodejs"),
  });
}

export async function captureProxyError(error: unknown): Promise<void> {
  const environment = process.env.VERCEL_ENV;
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!isSentryEnvironment(environment) || !dsn) return;

  initSentry(environment, dsn);
  Sentry.captureException(error, { mechanism: { type: "auto.function.nextjs.proxy", handled: false } });
  await Sentry.flush(2000);
}
