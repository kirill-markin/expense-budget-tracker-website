import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { marketingMediaManifest } from "./src/lib/marketingMedia";
import { isSentryEnvironment, requirePublicSentryDsn } from "./src/lib/sentryTransport";
import { APP_ORIGIN, AUTH_ORIGIN, SITE_NAME, SITE_URL } from "./src/lib/site";
import { resolveAnalyticsBuildMode } from "./src/lib/websiteAnalytics/buildMode";

// Enable only in the release that publishes the approved analytics Privacy disclosures.
const WEBSITE_ANALYTICS_PRODUCTION_ENABLED = true;

const mediaHosts = [...new Set(marketingMediaManifest.map(({ url }) => new URL(url).hostname))];
if (mediaHosts.length !== 1 || mediaHosts[0] !== "kisawtnsjrjeautf.public.blob.vercel-storage.com") {
  throw new Error("Marketing media must use the dedicated Expense Budget Tracker Blob store.");
}

const nextConfig: NextConfig = {
  trailingSlash: true,
  outputFileTracingExcludes: {
    "/*": ["public/blog/**/*", "src/content/**/*"],
  },
  images: {
    formats: ["image/webp", "image/avif"],
    remotePatterns: mediaHosts.map((hostname) => ({
      protocol: "https" as const,
      hostname,
      port: "",
      pathname: "/marketing/*",
      search: "",
    })),
    unoptimized: false,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    SITE_URL: `${SITE_URL}/`,
    SITE_NAME,
    APP_URL: APP_ORIGIN,
    AUTH_URL: AUTH_ORIGIN,
    NENTAF_WEBSITE_ANALYTICS_MODE: resolveAnalyticsBuildMode(
      WEBSITE_ANALYTICS_PRODUCTION_ENABLED,
      process.env,
    ),
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
  async headers() {
    const headers = [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=604800",
          },
          {
            key: "Vary",
            value: "Accept",
          },
        ],
      },
      {
        source: "/:directory(blog|home)/:image(.*\\.(?:png|jpe?g|webp|avif|gif|tiff?))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "x-vercel-enable-rewrite-caching", value: "1" },
          { key: "Vercel-CDN-Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];

    if (process.env.VERCEL_ENV !== "production") {
      headers.push({
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      });
    }

    return headers;
  },
  async rewrites() {
    return marketingMediaManifest.map(({ publicPath, url }) => ({
      source: publicPath.replaceAll(".", "\\."),
      destination: url,
    }));
  },
};

function getNextConfig(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && isSentryEnvironment(process.env.VERCEL_ENV)) {
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (Boolean(dsn) !== Boolean(process.env.SENTRY_AUTH_TOKEN)) {
      throw new Error("Set both NEXT_PUBLIC_SENTRY_DSN and SENTRY_AUTH_TOKEN in the Vercel build environment for Nentaf monitoring.");
    }
    if (dsn) requirePublicSentryDsn(dsn);
  }
  return nextConfig;
}

export default process.env.SENTRY_AUTH_TOKEN ? withSentryConfig(getNextConfig, {
  org: "samo-danni-eood",
  project: "nentaf-website",
  sentryUrl: "https://de.sentry.io/",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  errorHandler: (error) => {
    const secrets = [process.env.SENTRY_AUTH_TOKEN, process.env.NEXT_PUBLIC_SENTRY_DSN];
    const message = secrets.reduce<string>((message, secret) =>
      secret ? message.replaceAll(secret, "[redacted]") : message, error.message
    );
    throw new Error(`Nentaf Sentry build integration failed: ${message}`);
  },
  telemetry: false,
  buildTimeInstrumentation: false,
  routeManifestInjection: false,
  suppressOnRouterTransitionStartWarning: true,
  bundleSizeOptimizations: { excludeTracing: true },
  sourcemaps: {
    deleteSourcemapsAfterUpload: true,
  },
}) : getNextConfig;
