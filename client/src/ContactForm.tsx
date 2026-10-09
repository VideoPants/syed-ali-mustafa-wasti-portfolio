import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle, Send } from "lucide-react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

export default function ContactForm() {
  const [config, setConfig] = useState<{ enabled: boolean; siteKey: string } | null>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const requestId = useRef("");
  const sending = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]), headers: { Accept: "application/json" } })
      .then(async response => {
        if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) throw new Error();
        const result = await response.json();
        setConfig({ enabled: result.enabled === true && Boolean(result.siteKey), siteKey: result.siteKey || "" });
      }).catch(() => { if (!controller.signal.aborted) setConfig({ enabled: false, siteKey: "" }); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!config?.enabled) return;
    let cancelled = false;
    const mount = () => {
      if (cancelled || !widgetRef.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: config.siteKey, action: "contact", theme: "auto", size: "flexible",
        callback: (value: string) => { setToken(value); setNotice(current => current.startsWith("The security check") ? "" : current); },
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setNotice("The security check couldn't load. Retry, or use the email link."); },
      });
    };
    let script = document.querySelector<HTMLScriptElement>('script[data-contact-security]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.contactSecurity = "true";
      document.head.appendChild(script);
    }
    const fail = () => setNotice("The security check couldn't load. Please use the email link.");
    script.addEventListener("load", mount);
    script.addEventListener("error", fail);
    mount();
    return () => {
      cancelled = true;
      script?.removeEventListener("load", mount);
      script?.removeEventListener("error", fail);
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [config]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || !config?.enabled || !token) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    sending.current = true;
    setStatus("sending");
    setNotice("");
    if (!requestId.current) requestId.current = crypto.randomUUID();
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token, requestId: requestId.current }),
        signal: AbortSignal.timeout(25_000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(result.error || "Your message could not be sent. Please retry.");
      form.reset();
      requestId.current = "";
      setStatus("success");
      setNotice("Your message was submitted successfully. Thank you for reaching out.");
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error && error.name !== "TimeoutError" ? error.message : "We couldn't confirm your message was sent. Please retry or use the email link.");
    } finally {
      sending.current = false;
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }

  return <form className="contact-form" onSubmit={submit} data-testid="contact-form"
    onInput={() => { if (!sending.current) { requestId.current = ""; if (status === "success") { setStatus("idle"); setNotice(""); } } }}>
    <div className="contact-form-heading"><span className="section-label">SEND A MESSAGE</span><Send size={18} aria-hidden="true"/></div>
    <div className="contact-form-fields">
      <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Name" disabled={status === "sending"}/></label>
      <label htmlFor="contact-email">Your email<input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" disabled={status === "sending"}/></label>
      <label className="contact-field-wide" htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" required minLength={3} maxLength={160} placeholder="What would you like to discuss?" disabled={status === "sending"}/></label>
      <label className="contact-field-wide" htmlFor="contact-message">Message<textarea id="contact-message" name="message" required minLength={20} maxLength={5000} rows={5} placeholder="Tell me a little about your idea, opportunity, or question…" disabled={status === "sending"}/></label>
    </div>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this empty<input id="contact-website" name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {config?.enabled && <div ref={widgetRef} className="contact-security" aria-label="Spam protection"/>}
    <p className={`contact-form-notice notice-${status}`} role={status === "error" ? "alert" : "status"} aria-live="polite">
      {notice || (config === null ? "Checking message availability…" : !config.enabled ? "Direct messaging is being set up. You can still reach me using the email link." : "Your message is delivered through Resend. Cloudflare Turnstile helps protect this form from spam.")}
    </p>
    <div className="contact-form-actions">
      <button className="primary-button" type="submit" disabled={!config?.enabled || !token || status === "sending"} data-testid="contact-send">
        {status === "sending" ? <LoaderCircle size={16} className="contact-spinner"/> : status === "success" ? <Check size={16}/> : <Send size={16}/>}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <a href="mailto:aliwasti786@gmail.com">Email directly <ArrowUpRight size={15}/></a>
    </div>
  </form>;
}
