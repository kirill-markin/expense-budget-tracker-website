import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveAnalyticsBuildMode } from "@/lib/websiteAnalytics/buildMode";
import { getAnalyticsBaseUrl } from "@/lib/websiteAnalytics/transport";

const production: NodeJS.ProcessEnv = {
  NODE_ENV: "production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
};
const canonical = new URL("https://nentaf.com");
const localhost = new URL("http://localhost:3000");

test("the production switch blocks the collector even in a Vercel production build", () => {
  const mode = resolveAnalyticsBuildMode(false, {
    ...production,
    NEXT_PUBLIC_NENTAF_ANALYTICS_TEST: "1",
  });
  assert.equal(mode, "off");
  assert.equal(getAnalyticsBaseUrl(mode, canonical), null);
  assert.equal(getAnalyticsBaseUrl(mode, localhost), null);
});

test("an enabled production candidate selects the fixed collector only on the canonical origin", () => {
  const mode = resolveAnalyticsBuildMode(true, production);
  assert.equal(getAnalyticsBaseUrl(mode, canonical), "https://api.nentaf.com/analytics");
  for (const origin of [
    "http://nentaf.com",
    "https://nentaf.com:444",
    "https://www.nentaf.com",
    "https://nentaf.vercel.app",
    "https://expense-budget-tracker.com",
    localhost.origin,
  ]) {
    assert.equal(getAnalyticsBaseUrl(mode, new URL(origin)), null, origin);
  }
});

test("preview, staging, and non-Vercel builds stay off even with analytics environment values", () => {
  for (const env of [
    { ...production, VERCEL_ENV: "preview", VERCEL_TARGET_ENV: "preview" },
    { ...production, VERCEL_ENV: "preview", VERCEL_TARGET_ENV: "staging" },
    { ...production, VERCEL_TARGET_ENV: "staging" },
    { ...production, VERCEL: undefined },
    { ...production, VERCEL_TARGET_ENV: undefined },
  ]) {
    const mode = resolveAnalyticsBuildMode(true, {
      ...env,
      NEXT_PUBLIC_NENTAF_ANALYTICS_TEST: "1",
      NEXT_PUBLIC_VERCEL_ENV: "production",
      NENTAF_WEBSITE_ANALYTICS_MODE: "production",
    });
    assert.equal(mode, "off");
    assert.equal(getAnalyticsBaseUrl(mode, canonical), null);
    assert.equal(getAnalyticsBaseUrl(mode, localhost), null);
  }
});

test("the mock requires an opt-in on an HTTP localhost development origin", () => {
  const mode = resolveAnalyticsBuildMode(false, {
    NODE_ENV: "development",
    NEXT_PUBLIC_NENTAF_ANALYTICS_TEST: "1",
  });
  assert.equal(getAnalyticsBaseUrl(mode, localhost), "http://localhost:4317/analytics");
  for (const origin of [canonical.origin, "http://127.0.0.1:3000", "https://localhost:3000", "http://localhost.example:3000"]) {
    assert.equal(getAnalyticsBaseUrl(mode, new URL(origin)), null, origin);
  }
  assert.equal(resolveAnalyticsBuildMode(false, { NODE_ENV: "development" }), "off");
  assert.equal(resolveAnalyticsBuildMode(false, {
    NODE_ENV: "development",
    VERCEL_ENV: "preview",
    NEXT_PUBLIC_NENTAF_ANALYTICS_TEST: "1",
  }), "off");
});
