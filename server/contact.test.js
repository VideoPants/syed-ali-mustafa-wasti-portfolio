import test from "node:test";
import assert from "node:assert/strict";
import { configuration, emailPayload, handleContact, validateContact, RECIPIENT } from "./contact.js";

const origin = "https://syed-ali-mustafa-wasti-portfolio.vercel.app";
const env = {
  RESEND_API_KEY: "test-only-not-a-real-key", CONTACT_FROM_EMAIL: "Portfolio <hello@example.com>",
  TURNSTILE_SITE_KEY: "test-site-key", TURNSTILE_SECRET_KEY: "test-only-secret",
};
const valid = {
  name: "Test Visitor", email: "visitor@example.com", subject: "Project opportunity",
  message: "A test message with enough content for validation.", token: "test-token",
  requestId: "550e8400-e29b-41d4-a716-446655440000", website: "",
};
let index = 0;
const request = (body = valid, overrides = {}) => ({
  method: "POST", headers: { origin, "content-type": "application/json" }, body,
  socket: { remoteAddress: `test-${++index}` }, ...overrides,
});
function response() {
  return {
    code: 0, headers: {}, body: null,
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
  };
}
function mockFetch({ verify = {}, delivery = {}, fail = false } = {}) {
  const calls = [];
  const fn = async (url, options) => {
    calls.push({ url, options });
    if (fail) throw new Error("Mock network failure");
    if (url.includes("siteverify")) return { ok: true, json: async () => ({ success: true, action: "contact", hostname: new URL(origin).hostname, ...verify }) };
    return { ok: true, json: async () => ({ id: "mock-email-id", ...delivery }) };
  };
  fn.calls = calls;
  return fn;
}

test("configuration fails closed until all settings exist, and reveals no secrets", async () => {
  assert.equal(configuration({}).enabled, false);
  for (const key of Object.keys(env)) assert.equal(configuration({ ...env, [key]: "" }).enabled, false);
  assert.equal(configuration({ ...env, TURNSTILE_SITE_KEY: "1x00000000000000000000AA" }).enabled, false);
  assert.equal(configuration({ ...env, TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA" }).enabled, false);
  const res = response();
  await handleContact(request(valid, { method: "GET" }), res, { env });
  assert.deepEqual(res.body, { enabled: true, siteKey: "test-site-key" });
  assert.ok(!JSON.stringify(res.body).includes(env.RESEND_API_KEY));
});
test("validates required fields, lengths, header injection, bots and token", () => {
  assert.ok(validateContact(valid).data);
  for (const field of ["name", "email", "subject", "message", "token", "requestId"]) assert.ok(validateContact({ ...valid, [field]: "" }).error);
  for (const change of [{ email: "not-email" }, { subject: "Hello\r\nBcc: evil@example.com" }, { website: "bot" }, { message: "x".repeat(5001) }, { token: "x".repeat(2049) }, { requestId: "bad" }]) assert.ok(validateContact({ ...valid, ...change }).error);
});
test("recipient and sender cannot be overridden; reply-to is the visitor", () => {
  const payload = emailPayload({ ...valid, to: "evil@example.com", from: "evil@example.com" }, env.CONTACT_FROM_EMAIL);
  assert.deepEqual(payload.to, [RECIPIENT]);
  assert.equal(payload.from, env.CONTACT_FROM_EMAIL);
  assert.equal(payload.reply_to, valid.email);
  assert.equal(payload.html, undefined);
});
test("rejects foreign/missing origins, wrong methods and wrong content type before provider calls", async () => {
  for (const [overrides, expected] of [
    [{ headers: { origin: "https://evil.example", "content-type": "application/json" } }, 403],
    [{ headers: { "content-type": "application/json" } }, 403],
    [{ method: "DELETE" }, 405],
    [{ headers: { origin, "content-type": "text/plain" } }, 415],
  ]) {
    const res = response(), fetcher = mockFetch();
    await handleContact(request(valid, overrides), res, { env, fetcher });
    assert.equal(res.code, expected);
    assert.equal(fetcher.calls.length, 0);
  }
});
test("rejects oversized, malformed and unconfigured requests", async () => {
  for (const [body, settings, expected] of [["{", env, 400], ["x".repeat(25_000), env, 413], [valid, {}, 503]]) {
    const res = response();
    await handleContact(request(body), res, { env: settings, fetcher: mockFetch() });
    assert.equal(res.code, expected);
  }
});
test("requires a successful token with correct hostname and action before sending", async () => {
  for (const verify of [{ success: false }, { action: "wrong" }, { hostname: "evil.example" }]) {
    const fetcher = mockFetch({ verify }), res = response();
    await handleContact(request(), res, { env, fetcher });
    assert.equal(res.code, 400);
    assert.equal(fetcher.calls.length, 1);
  }
});
test("success sends only to fixed inbox with reply-to and stable idempotency", async () => {
  const fetcher = mockFetch(), res = response();
  await handleContact(request(), res, { env, fetcher });
  assert.equal(res.code, 200);
  assert.deepEqual(res.body, { ok: true });
  const send = fetcher.calls[1];
  assert.deepEqual(JSON.parse(send.options.body).to, [RECIPIENT]);
  assert.equal(JSON.parse(send.options.body).reply_to, valid.email);
  assert.match(send.options.headers["Idempotency-Key"], /^contact-550e8400-/);
  const retry = mockFetch(), other = response();
  await handleContact(request(), other, { env, fetcher: retry });
  assert.equal(send.options.headers["Idempotency-Key"], retry.calls[1].options.headers["Idempotency-Key"]);
});
test("provider and network failures never return a false success", async () => {
  for (const fetcher of [mockFetch({ fail: true }), mockFetch({ delivery: { id: null } }), async url => url.includes("siteverify") ? { ok: true, json: async () => ({ success: true, action: "contact", hostname: new URL(origin).hostname }) } : { ok: false }]) {
    const res = response();
    await handleContact(request(), res, { env, fetcher });
    assert.equal(res.code, 502);
    assert.ok(res.body.error);
    assert.equal(res.body.ok, undefined);
  }
});
test("per-instance throttling blocks the seventh attempt", async () => {
  const req = request();
  for (let n = 0; n < 7; n++) {
    const res = response();
    await handleContact(req, res, { env, fetcher: mockFetch({ verify: { success: false } }) });
    assert.equal(res.code, n === 6 ? 429 : 400);
  }
});
