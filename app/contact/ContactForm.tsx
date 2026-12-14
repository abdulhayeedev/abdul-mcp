"use client";
import { useEffect, useRef, useState } from "react";

const EMAIL = "inputabdul@gmail.com";
// Web3Forms access key. It is public by design: it only lets this form send mail to the address it was created for.
const ACCESS_KEY = "d29ea647-2f45-413b-a760-1477ec86b44f";
const WA = "447310679346";
// hCaptcha site key for Web3Forms free plans (public, from their docs).
const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const TOPICS = ["Just saying hi", "A question", "Collaboration", "Feedback", "Something else"];

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [f, setF] = useState({ name: "", email: "", company: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "captcha">("idle");
  const [token, setToken] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const render = () => {
      if (!boxRef.current || widgetId.current !== null || !w.hcaptcha) return;
      widgetId.current = w.hcaptcha.render(boxRef.current, {
        sitekey: HCAPTCHA_SITEKEY,
        theme: "dark",
        callback: (t: string) => { setToken(t); setStatus((s) => (s === "captcha" ? "idle" : s)); },
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    if (w.hcaptcha) { render(); return; }
    let el = document.getElementById("hcaptcha-script") as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = "hcaptcha-script";
      el.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
      el.async = true;
      el.defer = true;
      document.head.appendChild(el);
    }
    el.addEventListener("load", render);
    return () => el?.removeEventListener("load", render);
  }, []);

  const mailtoFallback = () => {
    const subject = `${topic} - message from ${f.name}`;
    const body =
      `Hi Abdul,\n\n${f.message}\n\n---\nName: ${f.name}\nEmail: ${f.email}` +
      (f.company ? `\nCompany: ${f.company}` : "") +
      `\nWriting about: ${topic}`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const sendMail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const honeypot = (new FormData(e.currentTarget).get("botcheck") as string) || "";
    if (honeypot) return; // a bot filled the hidden field
    if (!token) { setStatus("captcha"); return; }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `${topic} - message from ${f.name} (abdulhayeedev.com)`,
          from_name: "abdulhayeedev.com contact form",
          name: f.name,
          email: f.email,
          company: f.company || "-",
          topic,
          message: f.message,
          "h-captcha-response": token,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("sent");
        setF({ name: "", email: "", company: "", message: "" });
        setTopic(TOPICS[0]);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const w = window as any;
        if (w.hcaptcha && widgetId.current !== null) w.hcaptcha.reset(widgetId.current);
        setToken("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const sendWhatsApp = () => {
    const text = `Hi Abdul, ${f.name ? "I'm " + f.name + ". " : ""}${f.message || "I found your portfolio and wanted to get in touch."}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="ct-form reveal" onSubmit={sendMail}>
      <div className="ct-head">
        <span>SEND A MESSAGE</span>
        <span>Fastest way to reach me. * required.</span>
      </div>

      <div className="ct-row">
        <label className="ct-field">
          <span>NAME *</span>
          <input required value={f.name} onChange={set("name")} placeholder="Ada Lovelace" autoComplete="name" />
        </label>
        <label className="ct-field">
          <span>EMAIL *</span>
          <input required type="email" value={f.email} onChange={set("email")} placeholder="ada@company.com" autoComplete="email" />
        </label>
      </div>

      <label className="ct-field">
        <span>COMPANY</span>
        <input value={f.company} onChange={set("company")} placeholder="Optional" autoComplete="organization" />
      </label>

      <div className="ct-field">
        <span>I&apos;M WRITING ABOUT</span>
        <div className="ct-chips" role="group" aria-label="Topic">
          {TOPICS.map((t) => (
            <button
              type="button"
              key={t}
              className={"ct-chip" + (t === topic ? " on" : "")}
              aria-pressed={t === topic}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <label className="ct-field">
        <span>MESSAGE *</span>
        <textarea required rows={5} value={f.message} onChange={set("message")} placeholder="What would you like to ask or talk about?" />
      </label>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

      <div className="ct-captcha" ref={boxRef} />

      <div className="ct-actions">
        <button type="submit" className="btn solid" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message \u2192"}
        </button>
        <button type="button" className="btn" onClick={sendWhatsApp}>Send on WhatsApp &#8599;</button>
      </div>
      <div className="ct-status" role="status" aria-live="polite">
        {status === "captcha" && <p className="bad">Please tick the box above to confirm you are human.</p>}
        {status === "sent" && <p className="ok">Message sent. Thank you, I will reply to your email soon.</p>}
        {status === "error" && (
          <p className="bad">
            Sorry, that did not send. <a href={mailtoFallback()}>Email me instead</a> or use WhatsApp.
          </p>
        )}
      </div>
      <p className="ct-note">Your message is emailed straight to me. Nothing is stored on this site.</p>
    </form>
  );
}
