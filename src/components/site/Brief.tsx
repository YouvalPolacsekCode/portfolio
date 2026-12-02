"use client";

import { useState } from "react";
import { ME } from "@/lib/site";

const KINDS = ["Product build", "AI agent or automation", "Web or mobile app", "Integration or internal tool", "Prototype or MVP", "Partnership or role", "Something else"];

/**
 * The site is static, so the brief composes an email in the visitor's own
 * client. Nothing is stored or sent by this page.
 */
export function Brief() {
  const [kind, setKind] = useState(KINDS[0]);
  const [name, setName] = useState("");
  const [what, setWhat] = useState("");
  const [when, setWhen] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (what.trim().length < 12) {
      setError("A sentence or two about what you need, please.");
      return;
    }
    setError("");
    const body = [`What: ${what.trim()}`, when && `Timing: ${when}`, "", name && `From: ${name}`].filter(Boolean).join("\n");
    window.location.href = `mailto:${ME.email}?subject=${encodeURIComponent(`${kind}: ${name || "new enquiry"}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "mt-2 block w-full border border-rule-strong bg-raised px-3.5 py-3 text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={submit} noValidate className="border border-rule bg-plate p-5 md:p-8" aria-describedby="brief-note">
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
          rows={4}
          value={what}
          onChange={(e) => setWhat(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "b-what-err" : "b-what-help"}
          className={field}
        />
        {error ? (
          <p id="b-what-err" className="mt-2 text-sm text-error">
            {error}
          </p>
        ) : (
          <p id="b-what-help" className="mt-2 text-sm text-ink-2">
            The problem, who it is for, and anything that exists already.
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="b-when" className="font-[560]">
            Timing
          </label>
          <input id="b-when" value={when} onChange={(e) => setWhen(e.target.value)} className={field} autoComplete="off" placeholder="By March" />
        </div>
        <div>
          <label htmlFor="b-name" className="font-[560]">
            Your name
          </label>
          <input id="b-name" value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" placeholder="Your name" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full md:mt-8 justify-center sm:w-auto">
        Open in my email app
      </button>
      <p id="brief-note" className="mt-4 text-sm text-ink-2" role="status">
        {sent ? (
          <>
            Your email app should have opened with the message ready. Nothing opened? Write to{" "}
            <a className="link" href={`mailto:${ME.email}`}>
              {ME.email}
            </a>
            .
          </>
        ) : (
          "This opens your email app with the message filled in. Nothing is stored here."
        )}
      </p>
    </form>
  );
}
