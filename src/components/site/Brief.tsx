"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { ME } from "@/lib/site";

/**
 * The project form. The site is static (GitHub Pages), so submissions go to
 * Web3Forms, a free form relay that emails them on: no server, no database,
 * nothing stored here. The access key is public by design (it can only send
 * to the owner's inbox) and is set at build time as NEXT_PUBLIC_WEB3FORMS_KEY.
 * Without a key the form falls back to composing an email in the visitor's
 * own client, so contact never breaks.
 *
 * Spam: a honeypot field, a minimum fill time, a per-browser cooldown, and
 * the relay's own filtering.
 */
const ENDPOINT = "https://api.web3forms.com/submit";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const KINDS = ["Product build", "AI agent or automation", "Web or mobile app", "Integration or internal tool", "Prototype or MVP", "Partnership or role", "Something else"];
const MIN_FILL_MS = 3000;
const COOLDOWN_MS = 60_000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Field = "what" | "name" | "email";
type State = "idle" | "sending" | "sent" | "error";

export function Brief() {
  const [kind, setKind] = useState(KINDS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [what, setWhat] = useState("");
  const [when, setWhen] = useState("");
  const [honey, setHoney] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<State>("idle");
  const [problem, setProblem] = useState("");
  const started = useRef(0);
  const whatRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
  }, []);
  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (what.trim().length < 20) e.what = "A sentence or two about what you need, please (20 characters or more).";
    else if (what.length > 4000) e.what = "Please keep it under 4,000 characters. We can go deeper on a call.";
    if (!name.trim()) e.name = "Your name, please.";
    else if (name.length > 100) e.name = "That name is too long.";
    if (!EMAIL.test(email.trim())) e.email = "An email address I can reply to, please.";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (state === "sending") return;
    const e = validate();
    setErrors(e);
    const first = (["what", "name", "email"] as Field[]).find((f) => e[f]);
    if (first) {
      ({ what: whatRef, name: nameRef, email: emailRef })[first].current?.focus();
      return;
    }
    const subject = `${kind}: ${name.trim()}`;
    const message = [what.trim(), when.trim() && `\nTiming: ${when.trim()}`].filter(Boolean).join("\n");

    // Bots fill hidden fields and submit instantly. Pretend it worked.
    if (honey || Date.now() - started.current < MIN_FILL_MS) {
      setState("sent");
      return;
    }

    if (!KEY) {
      window.location.href = `mailto:${ME.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`)}`;
      setState("sent");
      return;
    }

    const last = Number(sessionStorage.getItem("brief-sent") ?? 0);
    if (Date.now() - last < COOLDOWN_MS) {
      setProblem("Your message was just sent. Please wait a minute before sending another.");
      setState("error");
      return;
    }

    setState("sending");
    setProblem("");
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 15_000);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Portfolio enquiry · ${subject}`,
          from_name: "Portfolio contact form",
          name: name.trim(),
          email: email.trim(),
          kind,
          timing: when.trim() || "Not given",
          message: what.trim(),
          botcheck: false,
        }),
        signal: abort.signal,
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      sessionStorage.setItem("brief-sent", String(Date.now()));
      setState("sent");
    } catch (err) {
      setProblem(
        (err as Error).name === "AbortError"
          ? "The form timed out. Your text is still here: try again, or email me directly."
          : "Something went wrong sending your message. Your text is still here: try again, or email me directly.",
      );
      setState("error");
    } finally {
      clearTimeout(timer);
    }
  };

  const field = (bad?: string) =>
    `mt-2 block w-full border bg-raised px-3.5 py-3 text-ink placeholder:text-ink-3 focus:outline-none ${bad ? "border-error" : "border-rule-strong focus:border-ink"}`;

  if (state === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="border border-rule bg-plate p-5 focus:outline-none md:p-8">
        <p className="flex items-center gap-2 text-[1.25rem] font-[560] text-ink">
          <Check size={20} aria-hidden /> {KEY ? "Message sent." : "Your email app should have opened."}
        </p>
        <p className="mt-3 max-w-[48ch] text-ink-2">
          {KEY ? (
            <>
              Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}. I reply within two working days, to {email.trim() || "the address you gave"}.
            </>
          ) : (
            <>
              Send the message from there. Nothing opened? Write to{" "}
              <a className="link" href={`mailto:${ME.email}`}>
                {ME.email}
              </a>
              .
            </>
          )}
        </p>
        <button
          type="button"
          className="link mt-6 text-ink-2"
          onClick={() => {
            setWhat("");
            setWhen("");
            setState("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`b-${f}-err`} className="mt-2 text-sm text-error">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="border border-rule bg-plate p-5 md:p-8" aria-describedby="brief-note" aria-busy={state === "sending"}>
      <fieldset>
        <legend className="font-[560]">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <label
              key={k}
              className={`cursor-pointer border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal ${
                kind === k ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink hover:border-ink"
              }`}
            >
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
              {k}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 md:mt-7">
        <label htmlFor="b-what" className="font-[560]">
          What are you trying to build?
        </label>
        <textarea
          id="b-what"
          ref={whatRef}
          rows={4}
          maxLength={4000}
          value={what}
          onChange={(e) => setWhat(e.target.value)}
          aria-invalid={!!errors.what}
          aria-describedby={errors.what ? "b-what-err" : "b-what-help"}
          className={field(errors.what)}
        />
        {err("what") ?? (
          <p id="b-what-help" className="mt-2 text-sm text-ink-2">
            The problem, who it is for, and anything that exists already.
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="b-name" className="font-[560]">
            Your name
          </label>
          <input
            id="b-name"
            ref={nameRef}
            value={name}
            maxLength={100}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "b-name-err" : undefined}
            className={field(errors.name)}
            autoComplete="name"
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="b-email" className="font-[560]">
            Your email
          </label>
          <input
            id="b-email"
            ref={emailRef}
            type="email"
            inputMode="email"
            value={email}
            maxLength={200}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "b-email-err" : undefined}
            className={field(errors.email)}
            autoComplete="email"
          />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="b-when" className="font-[560]">
            Timing <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input id="b-when" value={when} maxLength={120} onChange={(e) => setWhen(e.target.value)} className={field()} autoComplete="off" placeholder="By March" />
        </div>
      </div>

      {/* Honeypot: invisible to people, irresistible to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="checkbox" name="botcheck" tabIndex={-1} checked={honey} onChange={(e) => setHoney(e.target.checked)} />
        </label>
      </div>

      <button type="submit" disabled={state === "sending"} className="btn btn-primary mt-6 w-full justify-center disabled:opacity-60 sm:w-auto md:mt-8">
        {state === "sending" ? "Sending…" : KEY ? "Send message" : "Open in my email app"}
      </button>

      <div id="brief-note" className="mt-4 text-sm" role="status" aria-live="polite">
        {state === "error" ? (
          <p className="text-error">
            {problem}{" "}
            <a className="link" href={`mailto:${ME.email}`}>
              {ME.email}
            </a>
          </p>
        ) : (
          <p className="text-ink-2">{KEY ? "Goes straight to my inbox. Nothing is stored on this site." : "This opens your email app with the message filled in."}</p>
        )}
      </div>
    </form>
  );
}
