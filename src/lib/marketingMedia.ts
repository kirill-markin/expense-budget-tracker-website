import manifest from "../content/media-manifest.json";
import { LEGACY_SITE_URL, SITE_URL } from "./site";

export interface MarketingMediaAsset {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly sha256: string;
  readonly bytes: number;
}

export interface MarketingMedia extends MarketingMediaAsset {
  readonly publicPath: string;
  readonly original?: MarketingMediaAsset;
}

export function validateMediaPublicPath(value: string): string {
  if (!/^\/(blog|home)\/(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.(png|jpe?g|webp|avif|gif|tiff?)$/.test(value)
    || value.split("/").some((segment) => segment === "." || segment === "..")) {
    throw new Error(`Invalid marketing media public path: ${value}. Use /blog/ or /home/ and a raster filename.`);
  }
  return value;
}

function parseAsset(value: unknown, context: string): MarketingMediaAsset {
  if (typeof value !== "object" || value === null) {
    throw new Error(`Invalid media asset at ${context}: expected an object.`);
  }
  const { url, width, height, sha256, bytes } = value as Record<string, unknown>;
  if (typeof sha256 !== "string" || !/^[a-f0-9]{64}$/.test(sha256)
    || typeof url !== "string") {
    throw new Error(`Invalid media URL or SHA-256 at ${context}.`);
  }
  const parsedUrl = new URL(url);
  if (parsedUrl.protocol !== "https:"
    || !/^[a-z0-9]+\.public\.blob\.vercel-storage\.com$/.test(parsedUrl.hostname)
    || parsedUrl.port || parsedUrl.username || parsedUrl.password || parsedUrl.search || parsedUrl.hash
    || !new RegExp(`^/marketing/${sha256}\\.(png|jpg|webp|avif|gif|tiff)$`).test(parsedUrl.pathname)) {
    throw new Error(`Invalid immutable public Blob URL at ${context}: ${url}.`);
  }
  if (typeof width !== "number" || !Number.isSafeInteger(width) || width <= 0
    || typeof height !== "number" || !Number.isSafeInteger(height) || height <= 0
    || typeof bytes !== "number" || !Number.isSafeInteger(bytes) || bytes <= 0) {
    throw new Error(`Invalid dimensions or byte count at ${context}: expected positive integers.`);
  }
  return { url, width, height, sha256, bytes };
}

export function parseMediaManifest(value: unknown): readonly MarketingMedia[] {
  if (!Array.isArray(value)) {
    throw new Error("Invalid media manifest: expected an array.");
  }
  const paths = new Set<string>();
  return value.map((entry: unknown, index: number): MarketingMedia => {
    const asset = parseAsset(entry, `entry ${index}`);
    const { publicPath, original } = entry as Record<string, unknown>;
    if (typeof publicPath !== "string") {
      throw new Error(`Missing media publicPath at entry ${index}.`);
    }
    validateMediaPublicPath(publicPath);
    if (paths.has(publicPath)) {
      throw new Error(`Duplicate media public path: ${publicPath}.`);
    }
    paths.add(publicPath);
    if (original === undefined) return { publicPath, ...asset };
    const originalAsset = parseAsset(original, `${publicPath}.original`);
    if (originalAsset.url === asset.url) {
      throw new Error(`Redundant original media URL for ${publicPath}.`);
    }
    return { publicPath, ...asset, original: originalAsset };
  });
}

export const marketingMediaManifest = parseMediaManifest(manifest);

const mediaByPublicPath = new Map(
  marketingMediaManifest.map((entry) => [entry.publicPath, entry])
);

export function resolveMarketingMediaUrl(value: string): string {
  const siteOrigin = [SITE_URL, LEGACY_SITE_URL].find((origin) => value.startsWith(`${origin}/`));
  const publicPath = siteOrigin === undefined ? value : value.slice(siteOrigin.length);
  const media = mediaByPublicPath.get(publicPath);
  if (media !== undefined) return media.url;
  if (/^\/(blog|home)\/.*\.(png|jpe?g|webp|avif|gif|tiff?)$/.test(publicPath)) {
    throw new Error(`Missing marketing media manifest entry: ${publicPath}. Publish it with npm run media:add.`);
  }
  return value;
}
