---
title: Privacy Policy
description: Privacy policy for Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: November 2026
---
## What We Collect

When you use the cloud version, we store the financial data you enter (transactions, budgets, account names) and your email address for authentication. Self-hosted instances do not send any data to us.

## Operator

The hosted Nentaf service is operated by SAMO DANNI EOOD (VAT: BG207395566). Nentaf was created by Kirill Markin, and [kirill-markin.com](https://kirill-markin.com/) is the related personal website for the same creator and product ecosystem.

This policy applies to the hosted website, app, API, and remote MCP service operated by us. Self-hosted instances remain under their operator's control.

## How We Use Your Data

Your financial data is used solely to provide the service. We do not sell it or use it for advertising. We disclose it to a third-party client only when you direct the service to do so, such as by authorizing an MCP connection. Each workspace is isolated via Postgres row-level security.

## MCP and Third-Party AI Clients

When you connect an AI client to the hosted MCP service, Nentaf processes the OAuth authorization request, the requested tool and its arguments, the selected workspace, and the financial records needed to fulfill a read request or apply an approved write. Writes made through MCP become part of the same hosted financial data as changes made in the web app.

The service stores the registered client's name and redirect URLs, connection and scope metadata, creation, activity, and revocation timestamps, and one-way hashes of OAuth authorization codes and access and refresh tokens. It does not store the raw OAuth tokens. The MCP service does not store the AI client's conversation as a product conversation, although it receives each tool request and returns the requested result.

The AI client is a separate third party and may process or retain prompts, tool arguments, and returned financial data under its own terms and privacy policy. Review the client's policy before connecting it. You can revoke an MCP connection at any time from **Settings > Agent Access**. See Data Deletion below for how to request deletion of your hosted account.

## Data Storage

Cloud data is stored in AWS RDS (Postgres) in the eu-central-1 region with daily automated backups. Data is encrypted at rest and in transit.

## Cookies

We use a `session` cookie for authentication (HttpOnly, Secure, SameSite=Lax). No tracking cookies or third-party analytics. For our own website analytics, we store your preferences and, when permitted, a visitor ID token in the browser’s local storage.

## Website Analytics

We use our own analytics on nentaf.com to understand how people find and use the site and to improve its pages and navigation.

When website analytics is enabled for your browser, we record views of selected public pages, a signal that a page was visible for at least 10 seconds in total and you interacted with it, and clicks on selected links, such as the link that opens the app. Each event includes the time and a preset page ID. Clicks also include a preset link ID. For page views, we record the page language, a broad device type, and how you arrived, such as via search. If we recognize the referring site from a fixed list, we also record its name.

Analytics requests omit sign-in cookies, Nentaf app activity, account data, financial data, text you enter, full URLs (including referrer URLs), and URL parameters.

When analytics is enabled, we use the estimated country of your connection to decide whether to ask for consent. We use a persistent visitor ID only with your consent in the European Economic Area (EEA), the United Kingdom, Åland, French Guiana, Guadeloupe, Martinique, the French part of Saint Martin, Réunion and Mayotte, and when we can’t determine the country. In these cases, we show a consent banner if you haven’t made a choice. In other known countries, we set our own visitor ID automatically if your analytics settings allow it and you haven’t declined.

The ID is random and helps us recognize return visits from the same browser. We store its token in the browser’s local storage (`localStorage`). Each token is valid for 90 days. We can also link some engagement and clicks to the corresponding page view.

For events collected without a persistent ID, including while you’re deciding or after you decline the ID, our service can derive a temporary pseudonym from the connection’s IP address observed through a trusted source and the browser’s user-agent, when both are usable. The pseudonym can link activity only within the same calendar day in UTC. We use a fresh random key each day and delete it shortly after the day ends. After deletion, we can no longer derive that day’s pseudonym from the IP address and user-agent. Events already recorded that day can still share the same pseudonym. We don’t retain the raw IP address or user-agent in analytics.

You can decline the ID in the banner. To remove a saved token and withdraw permission for the ID, turn off **Allow a visitor ID** in **Analytics settings** at the bottom of this page or in the site footer. To stop all website analytics requests from this browser, turn off **Website analytics**. This leaves any still-permitted token in local storage. Once it expires, it can no longer be used. Your choices are stored in this browser. If we detect Global Privacy Control (GPC) or Do Not Track (DNT), we stop analytics requests, remove any saved token and clear any earlier permission. We keep any earlier refusal.

Individual event records in the live analytics database become eligible for deletion after 90 days. Cleanup is scheduled every five minutes, and successful runs remove eligible records in batches. The encrypted processing queue is configured to retain messages for one day, and the encrypted queue for failed messages for three days. RDS backups have a seven-day retention period, and daily AWS Backup copies have a 35-day retention period.

For questions or requests about website analytics, contact [Support](/support/). The in-app account deletion process below covers hosted account data.

## Data Deletion

You can request deletion of your hosted account from Settings in the app. When we accept the request, we remove your account and private records from the live database and delete workspaces where you are the only member. We remove your sign-in identity and stored chat files separately after accepting the request.

Shared workspaces keep their financial records and public links, and other members keep their access. If a workspace where you are the only member contains private data belonging to another account or monthly sharing settings that are still linked to another account, even if sharing is turned off, contact support to have your deletion request reviewed.

Routine database backups can retain copies for up to 35 days. Other backups, service and audit logs, and copies held by third parties follow separate retention schedules. For self-hosted instances, you control the database directly.

## Open Source

The entire codebase is open source. You can audit exactly what the application does with your data.
