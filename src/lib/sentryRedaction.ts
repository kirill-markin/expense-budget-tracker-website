export const SENTRY_REJECTION_PREFIX = "Non-Error promise rejection captured with value: ";

const REDACTED = "[redacted]";
const QUOTED_VALUE = String.raw`"(?:\\[\s\S]|[^"\\])*(?:"|$)|'(?:\\[\s\S]|[^'\\])*(?:'|$)|\x60(?:\\[\s\S]|[^\x60\\])*(?:\x60|$)`;
const UNQUOTED_VALUE = String.raw`\S*[^\s"'\x60<>,;)}]|\S+`;
const CREDENTIAL_NAME = [
  "api[ _-]?key", "(?:access|refresh|id|auth|visitor|session|csrf|xsrf)[ _-]?token",
  "password", "passwd", "passphrase", "(?:client[_-]?)?secret", "(?:private|secret(?:[ _-]?access)?)[ _-]?key",
  "session[ _-]?id", "sid", "logged_in", "csrf", "xsrf",
].join("|");
const HEADER_VALUE = String.raw`${QUOTED_VALUE}|[^"'\x60\r\n][^\r\n]*`;
const AUTHORIZATION_SCHEME = String.raw`(?:Bearer|Basic)[ \t]+`;
const AUTHORIZATION_VALUE = String.raw`${AUTHORIZATION_SCHEME}[\w.~+/-]+=*(?=[ \t]*(?:[;,)\]}\r\n]|$)|[ \t]+status(?:[ _-]?code)?[ \t]*[:=])`;
const COOKIE_HEADER = new RegExp(
  String.raw`(\b(?:cookies?|set-cookie)["'\x60]?[ \t]*[:=][ \t]*)(${HEADER_VALUE})`,
  "gi",
);
const AUTHORIZATION_HEADER = new RegExp(
  String.raw`(\b(?:proxy-)?authorization["'\x60]?[ \t]*[:=][ \t]*)(${AUTHORIZATION_VALUE}|${HEADER_VALUE})`,
  "gi",
);
const BARE_TOKEN_FIELD = String.raw`(?<![a-z\d])token["'\x60]?[ \t]*=|(?:["'\x60]token["'\x60]|(?<=^|[\r\n{])[ \t]*token)[ \t]*:|(?<![a-z\d])token[ \t]*:(?=[ \t]*["'\x60]?${AUTHORIZATION_SCHEME})`;
const CREDENTIAL_FIELD = new RegExp(
  String.raw`((?:(?<![a-z\d])(?:${CREDENTIAL_NAME})["'\x60]?[ \t]*[:=]|${BARE_TOKEN_FIELD})[ \t]*)(${QUOTED_VALUE}|${AUTHORIZATION_VALUE}|(?:${AUTHORIZATION_SCHEME})?(?:${UNQUOTED_VALUE}))`,
  "gi",
);
const NATIVE_ERROR_PREFIX = String.raw`(?:TypeError: )?`;
const INVALID_HEADER_VALUE = new RegExp(
  String.raw`^(${NATIVE_ERROR_PREFIX}Headers\.(?:append|set): )"[\s\S]*" is an invalid header value\.$`,
);
const BROWSER_REQUEST_PREFIX = "(?:Failed to (?:construct 'Request'|execute 'fetch' on 'Window'): )?";
const REQUEST_URL = new RegExp(
  String.raw`^(${NATIVE_ERROR_PREFIX}${BROWSER_REQUEST_PREFIX})(Request cannot be constructed from a URL that includes credentials: |Failed to parse URL from )([\s\S]+)$`,
);
const NETWORK_PATH = /^[\u0000-\u0020]*[\\/]{2}/;
const URL_SCHEME = /^[\u0000-\u0020]*[a-z][a-z\d+.-]*:/i;
const URI_AUTHORITY = String.raw`(?:\b(?:https?|ftp|wss?):[\\/]*|(?:\b[a-z][a-z\d+.-]*:)?//)`;
const URI_USER_INFO = new RegExp(String.raw`(${URI_AUTHORITY})[^\\/\s?#]+@`, "gi");
const URI_SUFFIX = new RegExp(
  String.raw`((?:${URI_AUTHORITY}|(?<![\w/])(?:\.{1,2})?/)[^\s"'\x60<>?#]*[?#])[^\s"'\x60<>]+`,
  "gi",
);
const URI_FIELD = /[?&#]([^?&#=\s"'\x60<>]+)=/g;
const URI_CREDENTIAL_NAME = new RegExp(String.raw`^(?:${CREDENTIAL_NAME}|x-api-key|token|code|key|state|sig|signature|credential)$`, "i");
const RELATIVE_URI_VALUE = new RegExp(String.raw`^(?:${QUOTED_VALUE}|(?:${AUTHORIZATION_SCHEME})?(?:[^\s&#]*[^\s&#"'\x60<>,;)}]|[^\s&#]+))`, "i");
const REQUEST_URI_VALUE = /^[^&#]+/;
const BEARER = /(\bBearer[ \t]+)[\w.~+/-]+=*/gi;
const JWT = /\beyJ[\w-]+\.[\w-]+\.[\w-]+\b/g;

function redactField(_match: string, field: string, value: string): string {
  const quote = value[0];
  return quote === '"' || quote === "'" || quote === "`"
    ? `${field}${quote}${REDACTED}${quote}`
    : `${field}${REDACTED}`;
}

function redactUriCredentials(message: string, valuePattern: RegExp): string {
  let end = 0;
  let redacted = "";
  for (const match of message.matchAll(URI_FIELD)) {
    if (match.index < end) continue;
    const [field, key] = match;
    const name = new URLSearchParams(`${key}=`).keys().next().value;
    if (!name || !URI_CREDENTIAL_NAME.test(name)) continue;

    const valueStart = match.index + field.length;
    const value = message.slice(valueStart).match(valuePattern)?.[0];
    if (!value) continue;

    redacted += message.slice(end, valueStart) + REDACTED;
    end = valueStart + value.length;
  }
  return redacted + message.slice(end);
}

function redactRequestUrl(_match: string, wrapper: string, reason: string, input: string): string {
  const prefix = wrapper + reason;
  const networkPath = NETWORK_PATH.test(input);
  if (reason === "Failed to parse URL from " && !networkPath && !URL_SCHEME.test(input)) {
    return prefix + redactUriCredentials(input, REQUEST_URI_VALUE);
  }

  let url: URL;
  try {
    url = new URL(input, networkPath ? "https://example.invalid" : undefined);
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    return prefix + REDACTED;
  }

  const scheme = networkPath ? "" : url.protocol;
  const credentials = url.username || url.password ? `${REDACTED}@` : "";
  const suffix = url.search ? `?${REDACTED}` : url.hash ? `#${REDACTED}` : "";
  return `${prefix}${scheme}//${credentials}${url.host}${url.pathname}${suffix}`;
}

export function redactSentryMessage(message: string): string {
  const prefix = message.startsWith(SENTRY_REJECTION_PREFIX) ? SENTRY_REJECTION_PREFIX : "";
  const redacted = message.slice(prefix.length)
    .replace(INVALID_HEADER_VALUE, `$1"${REDACTED}" is an invalid header value.`)
    .replace(REQUEST_URL, redactRequestUrl)
    .replace(URI_USER_INFO, `$1${REDACTED}@`)
    .replace(COOKIE_HEADER, redactField)
    .replace(AUTHORIZATION_HEADER, redactField)
    .replace(CREDENTIAL_FIELD, redactField)
    .replace(BEARER, `$1${REDACTED}`);

  return prefix + redactUriCredentials(redacted, RELATIVE_URI_VALUE)
    .replace(URI_SUFFIX, `$1${REDACTED}`)
    .replace(JWT, REDACTED);
}
