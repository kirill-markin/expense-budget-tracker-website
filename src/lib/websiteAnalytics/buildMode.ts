export type AnalyticsBuildMode = "off" | "production" | "local_mock";

export function resolveAnalyticsBuildMode(
  productionEnabled: boolean,
  env: NodeJS.ProcessEnv,
): AnalyticsBuildMode {
  if (productionEnabled && env.NODE_ENV === "production" &&
    env.VERCEL === "1" && env.VERCEL_ENV === "production" && env.VERCEL_TARGET_ENV === "production") {
    return "production";
  }

  if (env.NODE_ENV === "development" && env.NEXT_PUBLIC_NENTAF_ANALYTICS_TEST === "1" &&
    (env.VERCEL_ENV === undefined || env.VERCEL_ENV === "development") &&
    (env.VERCEL_TARGET_ENV === undefined || env.VERCEL_TARGET_ENV === "development")) {
    return "local_mock";
  }

  return "off";
}
