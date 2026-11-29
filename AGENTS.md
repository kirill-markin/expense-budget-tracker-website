# expense-budget-tracker-website

Marketing website for Nentaf. Static Next.js site deployed on Vercel.

**Git Workflow**: use a PR to `main`; require the `Media Git guard` check before merging. Deploy is automatic after merge.

Publish media with `npm run media:add`; commit the manifest and content URL, never media binaries. Read [publishing](docs/media.md) and [Git safeguards](docs/media-git.md) before adding media.

## Rules

- Use English for code comments and documentation.
- Prefer functional programming and pure functions.
- Use classes only for connectors to external systems.
- Use strict typing across functions, variables, and collections.
- Avoid fallback logic unless explicitly requested.
- Raise explicit, actionable errors with context.
- Keep changes minimal and scoped to the current request.
- Prefer non-interactive terminal commands.
- RTL support: use CSS logical properties such as `inset-inline-start`/`end`, `margin-inline-start`/`end`, `padding-inline-start`/`end`, and `text-align: start`/`end`; do not use physical directional properties.

## Development

- `npm run dev`: development server with Turbopack
- `npm run build`: production build
- `npm run lint`: ESLint

## BigQuery Analytics

- The EU BigQuery project `expense-budget-tracker-505006` is the Google Search Console bulk export destination for `expense-budget-tracker.com` (`searchconsole`, enabled 2026-08-09) and `nentaf.com` (`searchconsole_nentaf`). Use them for page and query clicks, search impressions, CTR, and average position.
- Verify complete daily URL exports in `ExportLog` for each property while its domain served the site in the analysis window, including any migration overlap. Map legacy article URLs to their verified Nentaf destinations, deduplicate overlapping observations, and treat missing exports as coverage gaps.
- Use `npm run bigquery:query` with GoogleSQL on stdin for Search Console and SEO analysis; the implementation is `scripts/queryBigQuery.ts`.
- The ignored `.env.bigquery.local` stores the local key path, project ID, location, and per-query byte limit. The service-account JSON stays outside the repository.
- Never use or modify `gcloud` authentication for this integration, and never commit local configuration or credentials. If the configuration, key, or API access is unavailable, ask the user to provision or restore it instead of falling back to another Google identity.

## Stack

- Next.js 15 App Router, TypeScript, React 19 Server Components
- Tailwind CSS v4 + CSS Modules
- Markdown via `gray-matter` and `remark`
- Path alias: `@/*` -> `./src/*`

## Core Principles

- Static generation first: pre-render all content at build time; no request-time server computation.
- Server Components first: use client components only where interactivity is required (`AuthButton`, header mobile menu).
- Public content only: no secret pages, private data, or server-side personalization.
- No request-time HTML rendering: do not add SSR, server-side cookie checks, or similar HTML personalization; if a UI detail depends on browser state, handle it after load in a small client component.
- Narrow runtime negotiation layer: keep the proxy only for `.md` URLs, `Accept: text/markdown`, `Vary: Accept`, `Link rel="alternate"`, and existing host-level redirects; never use it for HTML rendering or personalization.
- Static Markdown and LLM assets: `.md` URLs and `Accept: text/markdown` are required public interfaces; generate Markdown and `llms.txt` at build time whenever possible and use the runtime proxy only to route to those prebuilt assets.
- Shrink client islands over time instead of adding SSR; prefer server-rendered shells with small client islands for auth buttons and mobile navigation.

## Project Structure

- `src/app/`: landing, features, pricing, docs, blog, privacy, terms
- `src/components/`: shared components (`Header`, `Footer`, `AuthButton`)
- `src/content/<locale>/pages/`: localized marketing page source files
- `src/content/<locale>/docs/`: localized documentation markdown files
- `src/content/<locale>/blog/`: localized blog markdown files
- `src/lib/`: utilities (`auth` helpers)

## Auth Integration

Use the browser-visible `logged_in` marker only to choose between "Log In / Sign Up" and "Open App". Keep authentication on the product hosts.

## Domain Layout

| Domain | What | Where |
| --- | --- | --- |
| `nentaf.com` | Marketing site | Vercel |
| `app.nentaf.com` | Main app | AWS ECS |
| `auth.nentaf.com` | Cognito sign-in and MCP OAuth | AWS ECS |
| `api.nentaf.com` | Agent API | AWS API Gateway |
| `mcp.nentaf.com` | MCP | AWS API Gateway |

Keep existing API, MCP and OAuth links on `expense-budget-tracker.com` available for legacy clients.

## Client Entry Points

- Use `https://app.nentaf.com` for browser entry, `GET https://api.nentaf.com/v1/` for Agent API discovery, and `https://mcp.nentaf.com/mcp` for MCP.
- Start here for instructions: `src/content/en/docs/getting-started.md`, `src/content/en/docs/agent-setup.md`, and `src/content/en/docs/api.md`

## Content

Typed content modules power composed/list pages:
- `src/content/en/pages/home.ts`
- `src/content/en/pages/features.ts`
- `src/content/en/pages/pricing.ts`

Mostly text pages stay Markdown-backed:
- `src/content/en/pages/privacy/index.md`
- `src/content/en/pages/terms/index.md`
- `src/content/<locale>/docs/*.md`
- `src/content/<locale>/blog/*.md`

Standalone blog originals may be published in any supported locale. Translate from a suitable live version in any language and reuse its slug across locales. Automated blog translations require evidence of local readership and useful Nentaf product fit for each target locale.

Keep typed content models mirrored with the other marketing website repository. Build-time generation must produce both HTML and Markdown from the same source of truth.
