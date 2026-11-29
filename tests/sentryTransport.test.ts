import assert from "node:assert/strict";
import test from "node:test";
import type { Envelope, EventEnvelope, Transport } from "@sentry/core";
import { requirePublicSentryDsn, restrictSentryTransport } from "../src/lib/sentryTransport";

const EVENT_ID = "0123456789abcdef0123456789abcdef";
const DEBUG_ID = "01234567-89ab-4def-8123-456789abcdef";

test("Sentry rejects malformed client configuration without echoing its value", () => {
  assert.throws(() => requirePublicSentryDsn("private configuration value"), {
    message: "NEXT_PUBLIC_SENTRY_DSN must be an EU Sentry public client key.",
  });
});

test("Sentry sends only allowlisted exception data and preserves debug ID matching", async () => {
  for (const [runtime, path, codeFile] of [
    ["browser", "app:///_next/static/chunks/abc.js?private#private", "app:///_next/static/chunks/abc.js"],
    ["browser", "app:///_next/static/immutable/chunks/abc.js?private", "app:///_next/static/immutable/chunks/abc.js"],
    ["nodejs", "file:///var/task/.next/server/chunks/[root]__abc.js?private", "app:///_next/server/chunks/[root]__abc.js"],
    ["nodejs", "/var/task/.next/server/middleware.js", "app:///_next/server/middleware.js"],
  ] as const) {
    const sent: Envelope[] = [];
    const transport: Transport = {
      send: async (envelope) => { sent.push(envelope); return { statusCode: 200 }; },
      flush: async () => true,
    };
    const envelope: EventEnvelope = [
      { event_id: EVENT_ID, sent_at: "private", dsn: "private", trace: { transaction: "private" } },
      [
        [{ type: "event", private: "private" }, {
          event_id: EVENT_ID,
          request: { url: "https://example.test/private?private", cookies: { cookie: "private" } },
          user: { email: "private" },
          message: "private",
          breadcrumbs: [{ message: "private" }],
          release: "private",
          exception: { values: [{
            type: "private",
            value: "private",
            mechanism: { type: "private", handled: false, data: { target: "private" } },
            stacktrace: { frames: [
              { abs_path: path, lineno: 12, colno: 34, function: "private", vars: { secret: "private" } },
              { filename: "app:///private?private", lineno: 1 },
            ] },
          }] },
          debug_meta: { images: [
            { type: "sourcemap", debug_id: DEBUG_ID, code_file: path },
            { type: "sourcemap", debug_id: DEBUG_ID, code_file: "https://example.test/private" },
          ] },
        }],
        [{ type: "attachment", length: 7, filename: "private" }, "private"],
      ],
    ];

    await restrictSentryTransport(transport, "preview", runtime).send(envelope);

    assert.equal(sent.length, 1);
    const [headers, items] = sent[0];
    assert.equal(headers.event_id, EVENT_ID);
    assert.equal(items.length, 1);
    assert.doesNotMatch(JSON.stringify(sent), /private/);
    assert.deepEqual(JSON.parse(JSON.stringify(items[0][1])), {
      event_id: EVENT_ID,
      platform: "javascript",
      level: "error",
      environment: "preview",
      tags: { runtime },
      exception: { values: [{
        type: "Error",
        value: "Exception details redacted",
        mechanism: { type: "generic", handled: false },
        stacktrace: { frames: [{ filename: codeFile, lineno: 12, colno: 34 }] },
      }] },
      debug_meta: { images: [{ type: "sourcemap", code_file: codeFile, debug_id: DEBUG_ID }] },
    });
  }
});

test("Sentry drops envelopes without exceptions", async () => {
  const transport: Transport = {
    send: async () => assert.fail("Non-exception envelope reached the network transport"),
    flush: async () => true,
  };
  const restricted = restrictSentryTransport(transport, "production", "browser");
  await restricted.send([{ event_id: EVENT_ID, sent_at: "2026-01-01T00:00:00Z" }, [
    [{ type: "event" }, { event_id: EVENT_ID, message: "test" }],
  ]]);
  await restricted.send([{ sent_at: "2026-01-01T00:00:00Z" }, [
    [{ type: "session" }, { sid: EVENT_ID, init: true, started: "2026-01-01T00:00:00Z", timestamp: "2026-01-01T00:00:00Z", status: "ok", errors: 0, attrs: {} }],
  ]]);
});
