import type { DebugImage, Event, EventItem, Exception, StackFrame, Transport } from "@sentry/core";
import { redactSentryMessage } from "./sentryRedaction";

export type SentryEnvironment = "preview" | "production";
type SentryRuntime = "browser" | "nodejs";

const CLIENT_CHUNK = /^app:\/\/\/_next\/(static\/(?:immutable\/)?chunks\/[\w.-]+\.js)(?:[?#].*)?$/;
const SERVER_CHUNK = /^(?:app:\/\/\/_next\/|(?:file:\/\/)?\/(?:[^?#]*\/)?\.next\/)(server\/(?:middleware\.js|(?:app|chunks)\/[\w./()[\]~-]+\.[cm]?js))(?:[?#].*)?$/;
const DEBUG_ID = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i;
const EVENT_ID = /^[a-f\d]{32}$/i;
const EXCEPTION_TYPES = [
  "Error", "AggregateError", "EvalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError",
  "DOMException", "ErrorEvent", "AbortError", "DataCloneError", "InvalidStateError", "NetworkError", "NotAllowedError",
  "NotFoundError", "NotSupportedError", "OperationError", "QuotaExceededError", "SecurityError", "TimeoutError",
  "UnhandledRejection", "UnknownError",
];
const CAPTURE_MECHANISMS = [
  "internal",
  "auto.browser.global_handlers.onerror",
  "auto.browser.global_handlers.onunhandledrejection",
  "auto.function.nextjs.on_request_error",
  "auto.function.nextjs.proxy",
];

export const errorMonitoringOptions = {
  sendDefaultPii: false,
  sendClientReports: false,
  tracesSampleRate: undefined,
  tracesSampler: undefined,
  tracePropagationTargets: [],
  beforeSendLog: () => null,
  beforeSendMetric: () => null,
};

export function isSentryEnvironment(value: string | undefined): value is SentryEnvironment {
  return value === "preview" || value === "production";
}

export function requirePublicSentryDsn(value: string): string {
  if (!/^https:\/\/[a-f\d]{32}@o\d+\.ingest\.de\.sentry\.io\/\d+$/.test(value)) {
    throw new Error("NEXT_PUBLIC_SENTRY_DSN must be an EU Sentry public client key.");
  }
  return value;
}

function getCodeFile(value: string | undefined, runtime: SentryRuntime): string | undefined {
  const pattern = runtime === "browser" ? CLIENT_CHUNK : SERVER_CHUNK;
  const path = value?.match(pattern)?.[1];
  return path ? `app:///_next/${path}` : undefined;
}

function sanitizeException(exception: Exception, runtime: SentryRuntime, eventMessage: string | undefined): Exception {
  const frames: StackFrame[] = (exception.stacktrace?.frames ?? []).flatMap((frame) => {
    const filename = getCodeFile(frame.abs_path ?? frame.filename, runtime);
    return filename ? [{ filename, lineno: frame.lineno, colno: frame.colno, in_app: frame.in_app }] : [];
  });
  const message = (typeof exception.value === "string" && exception.value.trim()) ||
    (typeof eventMessage === "string" && eventMessage.trim()) || "No error message";
  const mechanism = exception.mechanism;

  return {
    type: exception.type && EXCEPTION_TYPES.includes(exception.type) ? exception.type : "Error",
    value: redactSentryMessage(message),
    mechanism: {
      type: mechanism && CAPTURE_MECHANISMS.includes(mechanism.type) ? mechanism.type : "generic",
      handled: mechanism?.handled,
      synthetic: mechanism?.synthetic,
    },
    stacktrace: frames.length ? { frames } : undefined,
  };
}

function sanitizeEvent(event: Event, environment: SentryEnvironment, runtime: SentryRuntime): Event | null {
  const exceptions = event.exception?.values;
  if (!exceptions?.length) return null;

  const values = exceptions.map((exception, index) =>
    sanitizeException(exception, runtime, index === exceptions.length - 1 ? event.message : undefined)
  );
  const hasRetainedFrames = values.some((exception) => exception.stacktrace);
  const hasReceivedFrames = exceptions.some((exception) => exception.stacktrace?.frames?.length);
  const stackState = hasRetainedFrames ? "retained" : hasReceivedFrames ? "filtered" : "stackless";

  const images: DebugImage[] = (event.debug_meta?.images ?? []).flatMap((image) => {
    const codeFile = getCodeFile(image.code_file, runtime);
    return image.type === "sourcemap" && codeFile && DEBUG_ID.test(image.debug_id)
      ? [{ type: "sourcemap", code_file: codeFile, debug_id: image.debug_id }]
      : [];
  });

  return {
    event_id: event.event_id,
    timestamp: event.timestamp,
    platform: "javascript",
    level: "error",
    environment,
    release: /^[a-f\d]{40}$/.test(event.release ?? "") ? event.release : undefined,
    tags: { runtime, stack_state: stackState },
    exception: { values },
    debug_meta: images.length ? { images } : undefined,
  };
}

// The transport also receives attachments and telemetry that bypass the error callback.
export function restrictSentryTransport(transport: Transport, environment: SentryEnvironment, runtime: SentryRuntime): Transport {
  return {
    flush: (timeout) => transport.flush(timeout),
    send: ([, items]) => {
      const error = items.find((item): item is EventItem => item[0].type === "event");
      const event = error && sanitizeEvent(error[1], environment, runtime);
      if (!event?.event_id || !EVENT_ID.test(event.event_id)) return Promise.resolve({});

      const headers = { event_id: event.event_id, sent_at: new Date().toISOString() };
      return transport.send([headers, [[{ type: "event" }, event]]]);
    },
  };
}
