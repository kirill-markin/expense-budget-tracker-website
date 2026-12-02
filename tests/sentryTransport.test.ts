import assert from "node:assert/strict";
import test from "node:test";
import type { Envelope, Event, EventEnvelope, EventItem, Transport } from "@sentry/core";
import { requirePublicSentryDsn, restrictSentryTransport } from "../src/lib/sentryTransport";

const EVENT_ID = "0123456789abcdef0123456789abcdef";
const DEBUG_ID = "01234567-89ab-4def-8123-456789abcdef";
const RELEASE = "0123456789abcdef0123456789abcdef01234567";

async function captureEnvelope(envelope: EventEnvelope, runtime: "browser" | "nodejs"): Promise<Envelope> {
  const sent: Envelope[] = [];
  const transport: Transport = {
    send: async (outgoing) => { sent.push(outgoing); return { statusCode: 200 }; },
    flush: async () => true,
  };
  await restrictSentryTransport(transport, "preview", runtime).send(envelope);
  assert.equal(sent.length, 1);
  return sent[0];
}

async function captureBrowserEvent(event: Event): Promise<Event> {
  const envelope: EventEnvelope = [
    { event_id: EVENT_ID, sent_at: "2026-01-01T00:00:00Z" },
    [[{ type: "event" }, { ...event, event_id: EVENT_ID }]],
  ];
  const [, items] = await captureEnvelope(envelope, "browser");
  const error = items.find((item): item is EventItem => item[0].type === "event");
  assert.ok(error);
  return error[1];
}

test("Sentry rejects malformed client configuration without echoing its value", () => {
  assert.throws(() => requirePublicSentryDsn("private configuration value"), {
    message: "NEXT_PUBLIC_SENTRY_DSN must be an EU Sentry public client key.",
  });
});

test("Sentry sends only allowlisted exception data and preserves debug ID matching", async () => {
  for (const [runtime, path, codeFile, mechanism] of [
    ["browser", "app:///_next/static/chunks/abc.js?private#private", "app:///_next/static/chunks/abc.js", "auto.browser.global_handlers.onerror"],
    ["browser", "app:///_next/static/immutable/chunks/abc.js?private", "app:///_next/static/immutable/chunks/abc.js", "auto.browser.global_handlers.onerror"],
    ["browser", "app:///_next/static/chunks/abc.js?private", "app:///_next/static/chunks/abc.js", "internal"],
    ["nodejs", "file:///var/task/.next/server/chunks/[root]__abc.js?private", "app:///_next/server/chunks/[root]__abc.js", "auto.function.nextjs.on_request_error"],
    ["nodejs", "/var/task/.next/server/middleware.js", "app:///_next/server/middleware.js", "auto.function.nextjs.proxy"],
  ] as const) {
    const envelope: EventEnvelope = [
      { event_id: EVENT_ID, sent_at: "private", dsn: "private", trace: { transaction: "private" } },
      [
        [{ type: "event", private: "private" }, {
          event_id: EVENT_ID,
          request: { url: "https://example.test/private?private", cookies: { cookie: "private" } },
          user: { email: "private" },
          message: "private",
          breadcrumbs: [{ message: "private" }],
          contexts: { nextjs: { route_path: "/private" } },
          tags: { customer: "private" },
          extra: { payload: "private" },
          release: "private",
          exception: { values: [{
            type: "TypeError",
            value: "Could not initialize the copy button",
            mechanism: { type: mechanism, handled: false, data: { target: "private" } },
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

    const sent = await captureEnvelope(envelope, runtime);
    const [headers, items] = sent;
    assert.equal(headers.event_id, EVENT_ID);
    assert.equal(items.length, 1);
    assert.doesNotMatch(JSON.stringify(sent), /private/);
    assert.deepEqual(JSON.parse(JSON.stringify(items[0][1])), {
      event_id: EVENT_ID,
      platform: "javascript",
      level: "error",
      environment: "preview",
      tags: { runtime, stack_state: "retained" },
      exception: { values: [{
        type: "TypeError",
        value: "Could not initialize the copy button",
        mechanism: { type: mechanism, handled: false },
        stacktrace: { frames: [{ filename: codeFile, lineno: 12, colno: 34 }] },
      }] },
      debug_meta: { images: [{ type: "sourcemap", code_file: codeFile, debug_id: DEBUG_ID }] },
    });
  }
});

test("Sentry distinguishes stackless rejections from browser errors whose frames were filtered", async () => {
  const rejection = await captureBrowserEvent({
    release: RELEASE,
    exception: { values: [{
      type: "UnhandledRejection",
      value: "Non-Error promise rejection captured with value: Clipboard permission was denied",
      mechanism: { type: "auto.browser.global_handlers.onunhandledrejection", handled: false },
    }] },
  });
  assert.equal(rejection.release, RELEASE);
  assert.equal(rejection.tags?.stack_state, "stackless");
  assert.equal(rejection.exception?.values?.[0].type, "UnhandledRejection");
  assert.match(rejection.exception?.values?.[0].value ?? "", /Clipboard permission was denied/);
  assert.equal(rejection.exception?.values?.[0].mechanism?.type, "auto.browser.global_handlers.onunhandledrejection");
  assert.equal(rejection.exception?.values?.[0].stacktrace, undefined);

  const error = await captureBrowserEvent({
    exception: { values: [{
      type: "NotAllowedError",
      value: "Clipboard write requires user activation",
      mechanism: { type: "auto.browser.global_handlers.onerror", handled: false },
      stacktrace: { frames: [{ filename: "chrome-extension://private-id/clipboard.js", lineno: 5 }] },
    }] },
  });
  assert.equal(error.tags?.stack_state, "filtered");
  assert.equal(error.exception?.values?.[0].type, "NotAllowedError");
  assert.equal(error.exception?.values?.[0].mechanism?.type, "auto.browser.global_handlers.onerror");
  assert.equal(error.exception?.values?.[0].stacktrace, undefined);
  assert.doesNotMatch(JSON.stringify(error), /private-id/);
});

test("Sentry uses a diagnostic message when an exception has no text", async () => {
  const error = await captureBrowserEvent({
    message: "Analytics policy request failed: visitorToken=private-visitor",
    exception: { values: [
      { type: "TypeError" },
      { type: "private-type", value: "   ", mechanism: { type: "private-origin", handled: true } },
    ] },
  });
  const [cause, exception] = error.exception?.values ?? [];
  assert.equal(cause.value, "No error message");
  assert.equal(exception.value, "Analytics policy request failed: visitorToken=[redacted]");
  assert.equal(exception.type, "Error");
  assert.equal(exception.mechanism?.type, "generic");
  assert.equal(error.message, undefined);
  assert.doesNotMatch(JSON.stringify(error), /private-/);
});

test("Sentry removes credentials from exception text and keeps the failure readable", async () => {
  const response = JSON.stringify({
    visitorToken: "private-visitor",
    clientSecret: 'private value with a "quote"',
    "x-api-key": "private-api-key",
    reason: "Collector unavailable",
  });
  for (const [message, expected] of [
    [
      "Request failed with HTTP 401\r\nCookie: sid=private-session; account=private-account\r\nAuthorization: Bearer private-auth\r\nSet-Cookie: custom=private-cookie; Secure\r\nProxy-Authorization: Basic cHJpdmF0ZTpwYXNz",
      "Request failed with HTTP 401\r\nCookie: [redacted]\r\nAuthorization: [redacted]\r\nSet-Cookie: [redacted]\r\nProxy-Authorization: [redacted]",
    ],
    [
      `Analytics identity request failed: ${response}`,
      'Analytics identity request failed: {"visitorToken":"[redacted]","clientSecret":"[redacted]","x-api-key":"[redacted]","reason":"Collector unavailable"}',
    ],
    [
      "Could not authenticate (DATABASE_PASSWORD=private!s#e?c&r'3); Bearer private-bearer; status=403",
      "Could not authenticate (DATABASE_PASSWORD=[redacted]); Bearer [redacted]; status=403",
    ],
    ["Could not authenticate with API key: private-api-key", "Could not authenticate with API key: [redacted]"],
    [
      "Could not verify eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.private_signature",
      "Could not verify [redacted]",
    ],
    [
      "Redirect to /oauth/callback?%63ode=private-code&account=private-account#private-fragment failed",
      "Redirect to /oauth/callback?[redacted] failed",
    ],
    ["Failed to parse URL from callback?code=private-code", "Failed to parse URL from callback?code=[redacted]"],
    ["Redirect failed at ?%63ode=private-code", "Redirect failed at ?%63ode=[redacted]"],
    ["Redirect failed at ?%74oken=Bearer private-token", "Redirect failed at ?%74oken=[redacted]"],
    ["Redirect failed at ?%74oken=basic cHJpdmF0ZTpwYXNz", "Redirect failed at ?%74oken=[redacted]"],
    [
      'Redirect failed at ?flow="signin&%63ode=private-code"',
      'Redirect failed at ?flow="signin&%63ode=[redacted]"',
    ],
    [
      'Redirect to /callback?flow=signin&%63ode="private-code with spaces" failed',
      "Redirect to /callback?[redacted] failed",
    ],
    ["token: Bearer private-token", "token: [redacted]"],
    ["Non-Error promise rejection captured with value: token: private-token; status=401", "Non-Error promise rejection captured with value: token: [redacted]; status=401"],
    ["Non-Error promise rejection captured with value: Parser reached an unexpected delimiter, token: bracket", "Non-Error promise rejection captured with value: Parser reached an unexpected delimiter, token: bracket"],
    ["Login rejected: auth token: Basic cHJpdmF0ZTpwYXNz; status=401", "Login rejected: auth token: [redacted]; status=401"],
    ["Login rejected: token: Basic cHJpdmF0ZTpwYXNz;status=401", "Login rejected: token: [redacted];status=401"],
    ['Login rejected: token: "Basic cHJpdmF0ZTpwYXNz"', 'Login rejected: token: "[redacted]"'],
    ["Request failed; Authorization: Bearer private-token; status=401", "Request failed; Authorization: [redacted]; status=401"],
    ["Request failed; Proxy-Authorization: Basic cHJpdmF0ZTpwYXNz; status=407", "Request failed; Proxy-Authorization: [redacted]; status=407"],
    ["[Authorization: Bearer private-token] HTTP 401", "[Authorization: [redacted]] HTTP 401"],
    ["Authorization: Bearer private-token status=401", "Authorization: [redacted] status=401"],
    ['Login rejected: {"token":"private-token"}', 'Login rejected: {"token":"[redacted]"}'],
    ["Login rejected: token=private-token", "Login rejected: token=[redacted]"],
    ["Missing document frequency for blog token: budget", "Missing document frequency for blog token: budget"],
    ["Parser reached an unexpected delimiter, token: bracket", "Parser reached an unexpected delimiter, token: bracket"],
    ["Missing token weights for blog post: budgets", "Missing token weights for blog post: budgets"],
  ]) {
    const event = await captureBrowserEvent({ exception: { values: [{ type: "Error", value: message }] } });
    assert.equal(event.exception?.values?.[0].value, expected);
  }
});

test("Sentry removes credentials from URLs echoed by native Request errors", async () => {
  const credentialError = "Request cannot be constructed from a URL that includes credentials: ";
  const redactedUrl = "https://[redacted]@api.nentaf.com/v1/?[redacted]";
  for (const [uri, expected] of [
    ["https://private%40user:private%21password@api.nentaf.com/v1/?sessionToken=private-token#private-fragment", credentialError + redactedUrl],
    ["https:private'user:private!password@api.nentaf.com/v1/?sessionToken=private-token#private-fragment", credentialError + redactedUrl],
    ["https:\\private-user:private!password@api.nentaf.com/v1/?sessionToken=private-token#private-fragment", credentialError + redactedUrl],
    ['https://private-user:private password@api.nentaf.com/v1/?%63ode="private code"#private fragment', credentialError + redactedUrl],
    ["callback?flow=signin&%63ode=private code", "Failed to parse URL from callback?flow=signin&%63ode=[redacted]"],
    ["//private-user:private password@api.nentaf.com/v1/", "Failed to parse URL from //[redacted]@api.nentaf.com/v1/"],
    ["https://private-user:private password@[malformed", "Failed to parse URL from [redacted]"],
  ]) {
    let message: string | undefined;
    assert.throws(() => new Request(uri), (error) => {
      assert.ok(error instanceof TypeError);
      message = error.message;
      assert.ok(message.includes(uri));
      return true;
    });
    const event = await captureBrowserEvent({ exception: { values: [{ type: "TypeError", value: message }] } });
    assert.equal(event.exception?.values?.[0].value, expected);
    assert.doesNotMatch(JSON.stringify(event), /private/);
  }
});

test("Sentry removes multiline values echoed by native Headers errors", async () => {
  const cookie = 'sample=private-example\r\nmember="private-value"';
  for (const [operation, setCookie] of [
    ["append", () => new Headers({ Cookie: cookie })],
    ["set", () => new Headers().set("Cookie", cookie)],
  ] as const) {
    let message: string | undefined;
    assert.throws(setCookie, (error) => {
      assert.ok(error instanceof TypeError);
      message = error.message;
      assert.ok(message.includes(cookie));
      return true;
    });
    const event = await captureBrowserEvent({ exception: { values: [{ type: "TypeError", value: message }] } });
    assert.equal(event.exception?.values?.[0].value, `Headers.${operation}: "[redacted]" is an invalid header value.`);
    assert.doesNotMatch(JSON.stringify(event), /private/);
  }
});

test("Sentry scrubs native Request and Headers text in stackless string rejections", async () => {
  const prefix = "Non-Error promise rejection captured with value: TypeError: ";
  const nativeErrors = [
    () => new Request("https://sample:private password@api.nentaf.com/v1/"),
    () => new Headers({ Cookie: "sample=private-example\nmember=private-value" }),
  ];
  const expected = [
    "Request cannot be constructed from a URL that includes credentials: https://[redacted]@api.nentaf.com/v1/",
    'Headers.append: "[redacted]" is an invalid header value.',
  ];

  for (const [index, fail] of nativeErrors.entries()) {
    let message: string | undefined;
    assert.throws(fail, (error) => {
      assert.ok(error instanceof TypeError);
      message = error.message;
      return true;
    });
    const event = await captureBrowserEvent({ exception: { values: [{
      type: "UnhandledRejection",
      value: prefix + message,
      mechanism: { type: "auto.browser.global_handlers.onunhandledrejection", handled: false },
    }] } });
    assert.equal(event.exception?.values?.[0].value, prefix + expected[index]);
    assert.equal(event.tags?.stack_state, "stackless");
    assert.doesNotMatch(JSON.stringify(event), /private/);
  }
});

test("Sentry scrubs credentialed URLs from Chromium Request and fetch rejections", async () => {
  for (const operation of ["construct 'Request'", "execute 'fetch' on 'Window'"]) {
    const prefix = "Non-Error promise rejection captured with value: TypeError: Failed to ";
    const reason = prefix + operation + ": Request cannot be constructed from a URL that includes credentials: ";
    const event = await captureBrowserEvent({ exception: { values: [{
      type: "UnhandledRejection",
      value: reason + "https://sample:private password@api.nentaf.com/v1/",
      mechanism: { type: "auto.browser.global_handlers.onunhandledrejection", handled: false },
    }] } });

    assert.equal(event.exception?.values?.[0].value, reason + "https://[redacted]@api.nentaf.com/v1/");
    assert.equal(event.tags?.stack_state, "stackless");
    assert.doesNotMatch(JSON.stringify(event), /private/);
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
