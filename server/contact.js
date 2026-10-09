import { createHash } from "node:crypto";

export const RECIPIENT = "aliwasti786@gmail.com";
const DEFAULT_ORIGIN = "https://syed-ali-mustafa-wasti-portfolio.vercel.app";
const attempts = new Map();

export function configuration(env = process.env) {
  const origins = (env.CONTACT_ALLOWED_ORIGINS || DEFAULT_ORIGIN).split(",").map(s => s.trim()).filter(Boolean);
  return {
    enabled: Boolean(env.RESEND_API_KEY?.trim() && env.CONTACT_FROM_EMAIL?.trim() && env.TURNSTILE_SECRET_KEY?.trim() && env.TURNSTILE_SITE_KEY?.trim())
      && !/^[123]x0{10,}/.test(env.TURNSTILE_SITE_KEY || "")
      && !/^[123]x0{10,}/.test(env.TURNSTILE_SECRET_KEY || ""),
    siteKey: env.TURNSTILE_SITE_KEY || "",
    origins,
  };
}

export function validateContact(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Invalid submission." };
  if (body.website) return { error: "This submission could not be accepted." };
  const fields = { name: [2, 100], email: [3, 254], subject: [3, 160], message: [20, 5000] };
  const data = {};
  for (const [field, [min, max]] of Object.entries(fields)) {
    if (typeof body[field] !== "string") return { error: `Please enter your ${field}.` };
    const value = body[field].trim();
    if (value.length < min || value.length > max) return { error: `${field[0].toUpperCase() + field.slice(1)} must be ${min}–${max} characters.` };
    if (field !== "message" && /[\r\n\u0000-\u001f]/.test(value)) return { error: `Invalid ${field}.` };
    if (field === "message" && /\u0000/.test(value)) return { error: "Invalid message." };
    data[field] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: "Please enter a valid email address." };
  if (typeof body.token !== "string" || !body.token || body.token.length > 2048) return { error: "Please complete the security check." };
  if (typeof body.requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestId)) return { error: "Please refresh the page and try again." };
  return { data: { ...data, token: body.token, requestId: body.requestId } };
}

export function emailPayload(data, from) {
  return {
    from, to: [RECIPIENT], reply_to: data.email,
    subject: `[Portfolio] ${data.subject}`,
    text: `New portfolio message\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
  };
}

// Best-effort per-instance throttling. Turnstile remains mandatory across instances.
function rateLimited(ip) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const key = createHash("sha256").update(ip).digest("hex");
  if (!attempts.has(key) && attempts.size >= 10_000) attempts.delete(attempts.keys().next().value);
  const value = attempts.get(key) || { count: 0, until: now + 600_000 };
  value.count++;
  attempts.set(key, value);
  return value.count > 6;
}

export async function handleContact(req, res, { env = process.env, fetcher = fetch } = {}) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const config = configuration(env);
  if (req.method === "GET") return res.status(200).json({ enabled: config.enabled, siteKey: config.enabled ? config.siteKey : "" });
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const origin = req.headers.origin;
  if (!origin || !config.origins.includes(origin)) return res.status(403).json({ error: "Please send your message from the portfolio website." });
  if (!(req.headers["content-type"] || "").startsWith("application/json")) return res.status(415).json({ error: "Invalid submission format." });
  if (!config.enabled) return res.status(503).json({ error: "Direct messaging is not available yet. Please use the email link instead." });
  let body = req.body;
  try {
    if (typeof body === "string") {
      if (Buffer.byteLength(body) > 24_000) return res.status(413).json({ error: "Your message is too large." });
      body = JSON.parse(body);
    }
    if (Buffer.byteLength(JSON.stringify(body) || "") > 24_000) return res.status(413).json({ error: "Your message is too large." });
  } catch {
    return res.status(400).json({ error: "Invalid submission." });
  }
  const checked = validateContact(body);
  if (checked.error) return res.status(400).json({ error: checked.error });
  const ip = String(req.headers["x-vercel-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    res.setHeader("Retry-After", "600");
    return res.status(429).json({ error: "Too many attempts. Please wait a few minutes or use the email link." });
  }
  const data = checked.data;
  try {
    const verificationResponse = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: data.token }),
      signal: AbortSignal.timeout(10_000),
    });
    const verification = await verificationResponse.json();
    if (!verificationResponse.ok || !verification.success || verification.action !== "contact" || verification.hostname !== new URL(origin).hostname) {
      return res.status(400).json({ error: "The security check expired or failed. Please complete it again." });
    }
    const payload = emailPayload(data, env.CONTACT_FROM_EMAIL);
    const digest = createHash("sha256").update(JSON.stringify(payload)).digest("hex").slice(0, 32);
    const delivery = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `contact-${data.requestId}-${digest}` },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(12_000),
    });
    if (!delivery.ok) return res.status(502).json({ error: "The email service could not accept your message. Please retry or use the email link." });
    const result = await delivery.json();
    if (!result.id) return res.status(502).json({ error: "Delivery could not be confirmed. Please use the email link." });
    // Accepted by the email provider, not a guarantee of final inbox delivery.
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "We couldn't confirm your message was sent. Please retry or use the email link." });
  }
}
