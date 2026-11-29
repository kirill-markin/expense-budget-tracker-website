import type { Instrumentation } from "next";
import { isSentryEnvironment } from "./lib/sentryTransport";

export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { default: nodeProcess } = await import("node:process");

    nodeProcess.stdout.write(
      `${JSON.stringify({
        event: "runtime_versions",
        node: nodeProcess.version,
        undici: nodeProcess.versions.undici,
      })}\n`
    );

    const environment = process.env.VERCEL_ENV;
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (isSentryEnvironment(environment) && dsn) {
      const { initSentry } = await import("./sentry.server.config");
      initSentry(environment, dsn);
    }
  }
}

export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  if (process.env.NEXT_RUNTIME === "nodejs" && isSentryEnvironment(process.env.VERCEL_ENV) && process.env.NEXT_PUBLIC_SENTRY_DSN) {
    const { captureRequestError } = await import("./sentry.server.config");
    captureRequestError(error, { method: request.method, headers: {}, path: context.routePath }, context);
  }
};
