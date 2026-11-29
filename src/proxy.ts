import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import {
  LLMS_ASSET_PATHNAME,
  getMarkdownAssetPathname,
  getMarkdownRoutePathname,
  getPagePathFromHtmlPathname,
  getPagePathFromMarkdownPathname,
} from "./lib/markdownAssetPaths";
import { LEGACY_SITE_URL, SITE_URL } from "./lib/site";
import { ANALYTICS_CATALOG_PATH } from "./lib/websiteAnalytics/catalog";

const SITE_HOST = new URL(SITE_URL).hostname;
const LEGACY_SITE_HOST = new URL(LEGACY_SITE_URL).hostname;

function getMarkdownAlternatePathname(pathname: string): string {
  return getMarkdownRoutePathname(getPagePathFromHtmlPathname(pathname));
}

function negotiateMarketingResponse(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") ?? "";

  if (host === `www.${SITE_HOST}` || host === `www.${LEGACY_SITE_HOST}`) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.host = host === `www.${SITE_HOST}` ? SITE_HOST : LEGACY_SITE_HOST;
    return NextResponse.redirect(redirectUrl, 308);
  }

  if (pathname.startsWith("/__markdown/") || pathname === ANALYTICS_CATALOG_PATH) {
    return NextResponse.next();
  }

  if (pathname === "/llms.txt") {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = LLMS_ASSET_PATHNAME;
    return NextResponse.rewrite(rewriteUrl);
  }

  const markdownPagePath = getPagePathFromMarkdownPathname(pathname);
  if (markdownPagePath !== null) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = getMarkdownAssetPathname(markdownPagePath);
    return NextResponse.rewrite(rewriteUrl);
  }

  const accept = request.headers.get("accept") || "";
  if (
    accept.includes("text/markdown") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/_next/")
  ) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = getMarkdownAssetPathname(
      getPagePathFromHtmlPathname(pathname)
    );
    return NextResponse.rewrite(rewriteUrl);
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");

  response.headers.set(
    "Link",
    `<${getMarkdownAlternatePathname(pathname)}>; rel="alternate"; type="text/markdown"`
  );

  return response;
}

export function proxy(request: NextRequest, event: NextFetchEvent): NextResponse {
  try {
    return negotiateMarketingResponse(request);
  } catch (error) {
    try {
      event.waitUntil(import("./sentry.server.config").then(({ captureProxyError }) => captureProxyError(error)));
    } finally {
      throw error;
    }
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|tiff?|ico)|robots\\.txt).*)",
  ],
};
