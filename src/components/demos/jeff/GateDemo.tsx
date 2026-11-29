"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowCounterClockwise, Check, Pause, Prohibit, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { DemoBadge } from "@/components/site/Bits";
import { SCENARIOS, TOOLS, gate, learn, type Policy, type Scenario, type Step } from "./engine";

type CardStatus = "pending" | "arming" | "sent" | "rejected" | "snoozed" | "undone";

interface Run {
  n: number;
  s: Scenario;
  steps: Step[];
  shown: number;
  done: boolean;
  /** Rules that existed when the run started: the held reply mentions them. */
  hadRules: boolean;
  reply?: string;
}
interface Card {
  run: number;
  step: Step;
  status: CardStatus;
  left: number;
  learned?: Policy;
}
interface Receipt {
  id: number;
  policyId: number;
  title: string;
}
interface Sent {
  id: number;
  title: string;
  via: "your tap" | "a standing rule";
}

const UNDO_S = 6;
const STEP_MS = 520;

const titleOf = (st: Step) => {
  const a = st.call.args;
  if (st.call.tool === "gmail_send") return `Gmail send: ${a.to}`;
  if (st.call.tool === "gmail_trash") return "Gmail trash: the \"Billing team\" email";
  return st.call.tool;
};

const argLine = (st: Step) =>
  Object.entries(st.call.args)
    .filter(([k]) => k !== "body")
    .map(([k, v]) => `${k}: ${v}`)
    .join("  ·  ");

export function GateDemo() {
  const reduce = useReducedMotion();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [run, setRun] = useState<Run | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [sent, setSent] = useState<Sent[]>([]);
  const [revoked, setRevoked] = useState<number[]>([]);
  const [live, setLive] = useState("Pick a request. Nothing here can reach a real person.");
  const counter = useRef(0);
  const runRef = useRef<HTMLDivElement>(null);
  const nextId = () => ++counter.current;

  function start(s: Scenario) {
    const steps = s.calls.map((c) => gate(c, policies));
    setCard(null);
    setRun({ n: nextId(), s, steps, shown: 0, done: false, hadRules: policies.length > 0 });
    setLive(`Running: ${s.label}.`);
    // On a phone the run pane sits below the request list: bring it into view
    // so a tap visibly does something.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => runRef.current?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" }));
    }
  }

  // Stream the trace one step at a time, then settle what the gate decided.
  useEffect(() => {
    if (!run || run.done) return;
    const t = setTimeout(
      () => {
        if (run.shown < run.steps.length) {
          setRun({ ...run, shown: reduce ? run.steps.length : run.shown + 1 });
          return;
        }
        const held = run.steps.find((x) => x.outcome === "held");
        const blocked = run.steps.some((x) => x.outcome === "blocked");
        const viaRule = run.steps.filter((x) => x.outcome === "policy");
        viaRule.forEach((x) => {
          const id = nextId();
          setReceipts((r) => [{ id, policyId: x.policyId!, title: titleOf(x) }, ...r]);
          setSent((r) => [{ id, title: titleOf(x), via: "a standing rule" }, ...r]);
        });
        if (held) setCard({ run: run.n, step: held, status: "pending", left: UNDO_S });
        const key = blocked ? "blocked" : held ? "held" : viaRule.length ? "policy" : "none";
        const extra = key === "held" && run.hadRules ? " Your standing rule does not cover this recipient, so it came back as a card." : "";
        const reply = (run.s.reply[key] ?? run.s.reply.none ?? "Done.") + extra;
        setLive(reply);
        setRun({ ...run, done: true, reply });
      },
      reduce ? 0 : STEP_MS,
    );
    return () => clearTimeout(t);
  }, [run, reduce]);

  // The undo window after Approve.
  useEffect(() => {
    if (!card || card.status !== "arming") return;
    const t = setTimeout(() => {
      if (card.left > 1) {
        setCard({ ...card, left: card.left - 1 });
        return;
      }
      setCard({ ...card, status: "sent", left: 0 });
      setSent((r) => [{ id: nextId(), title: titleOf(card.step), via: "your tap" }, ...r]);
      setLive(`Sent: ${titleOf(card.step)}.`);
    }, 1000);
    return () => clearTimeout(t);
  }, [card]);

  function decide(kind: "approve" | "reject" | "hold" | "always" | "undo") {
    if (!card) return;
    if (kind === "approve") {
      setCard({ ...card, status: "arming", left: UNDO_S });
      setLive(`Approved. Sending in ${UNDO_S} seconds unless you undo.`);
    } else if (kind === "always") {
      const p = learn(card.step.call, policies);
      if (!p) return;
      setPolicies((ps) => [...ps, p]);
      setCard({ ...card, status: "arming", left: UNDO_S, learned: p });
      setLive(`Approved, and rule #${p.id} added for ${p.tool} to ${p.qualifier}. Ask the same thing again.`);
    } else if (kind === "reject") {
      setCard({ ...card, status: "rejected" });
      setLive("Rejected. Nothing was sent.");
    } else if (kind === "hold") {
      setCard({ ...card, status: "snoozed" });
      setLive("Held for 24 hours. It comes back to On you tomorrow.");
    } else {
      if (card.learned) {
        const id = card.learned.id;
        setPolicies((ps) => ps.filter((p) => p.id !== id));
      }
      setCard({ ...card, status: "undone", learned: undefined });
      setLive("Undone inside the window. Nothing was sent.");
    }
  }

  function revoke(policyId: number) {
    setPolicies((ps) => ps.filter((p) => p.id !== policyId));
    setRevoked((r) => [...r, policyId]);
    setLive(`Rule #${policyId} revoked. The next one comes back as a card.`);
  }

  function reset() {
    setPolicies([]);
    setRun(null);
    setCard(null);
    setReceipts([]);
    setSent([]);
    setRevoked([]);
    setLive("Reset. No rules, nothing sent.");
  }

  const busy = !!run && !run.done;
  const ruleSends = sent.filter((x) => x.via === "a standing rule").length;

  return (
    <div className="border border-rule bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 md:px-5">
        <DemoBadge>Demo data. Fictional people, inboxes and replies.</DemoBadge>
        <button type="button" onClick={reset} className="t-label inline-flex items-center gap-1.5 px-2 py-1.5 text-ink-2 hover:text-ink">
          <ArrowCounterClockwise size={13} aria-hidden /> Reset
        </button>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Requests and the ledger */}
        <div className="border-b border-rule lg:col-span-4 lg:border-r lg:border-b-0">
          <fieldset className="p-4 md:p-5">
            <legend className="t-h3 px-0">Ask Jeff</legend>
            <p className="mt-1 text-[0.92rem] text-ink-2">Each request runs through the same gate.</p>
            <div className="mt-4 grid gap-2">
              {SCENARIOS.map((s) => {
                const active = run?.s.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => start(s)}
                    disabled={busy}
                    aria-pressed={active}
                    className={`group border px-3.5 py-3 text-start transition-colors disabled:cursor-wait disabled:opacity-60 ${
                      active ? "border-ink bg-raised" : "border-rule-strong hover:border-ink"
                    }`}
                  >
                    <span className="block font-[560]">{s.label}</span>
                    <span className="mt-1 block text-[0.88rem] leading-snug text-ink-2">&ldquo;{s.ask}&rdquo;</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="border-t border-rule p-4 md:p-5">
            <h3 className="font-[560]">Standing rules</h3>
            {policies.length === 0 ? (
              <p className="mt-1 text-[0.9rem] text-ink-3">None. Tap Always on a card to teach one.</p>
            ) : (
              <ul className="mt-2 grid gap-2">
                {policies.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 border border-dashed border-accent bg-accent-wash px-3 py-2">
                    <span className="t-spec break-all text-ink">
                      #{p.id} {p.tool}, to = {p.qualifier}
                    </span>
                    <button type="button" onClick={() => revoke(p.id)} className="text-[0.85rem] font-[540] underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
                      Revoke
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="mt-5 font-[560]">Left your account</h3>
            <p className="t-spec mt-1 text-ink-2">
              {sent.length} sent · {ruleSends} without a tap
            </p>
            {sent.length > 0 && (
              <ul className="mt-2 grid gap-1">
                {sent.slice(0, 4).map((x) => (
                  <li key={x.id} className="text-[0.88rem] leading-snug text-ink-2">
                    <span className="text-ink">{x.title}</span>, via {x.via}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* The run */}
        <div ref={runRef} className="min-w-0 scroll-mt-16 p-4 md:p-6 lg:col-span-8">
          <p aria-live="polite" className="sr-only">
            {live}
          </p>

          {!run && (
            <>
              <p className="max-w-[62ch] text-[1.02rem] leading-snug text-ink">{live}</p>
              <EmptyRun />
            </>
          )}

          {run && (
            <div className="mt-4">
              <div className="ms-auto max-w-[44ch] border border-rule bg-raised px-3.5 py-2.5 text-[0.95rem]">
                <span className="sr-only">You asked: </span>
                {run.s.ask}
              </div>

              {run.s.inbound && run.shown > 0 && <Fence inbound={run.s.inbound} />}

              <ol className="mt-5 border-t border-rule" aria-label="Tool trace">
                {run.steps.slice(0, run.shown).map((st, i) => (
                  <TraceRow key={`${run.n}-${i}`} st={st} />
                ))}
                {busy && run.shown < run.steps.length && (
                  <li className="t-spec flex items-center gap-2 border-b border-rule py-3 text-ink-3">
                    <span aria-hidden className="size-1.5 animate-pulse bg-accent" /> thinking
                  </li>
                )}
              </ol>

              {run.done && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 max-w-[62ch] border-s-[3px] border-accent ps-3.5 text-[1.05rem] leading-snug text-ink"
                  aria-hidden
                >
                  {run.reply}
                </motion.p>
              )}

              {run.done && run.steps.some((x) => x.outcome === "policy") && <ReceiptNote receipts={receipts} onRevoke={revoke} revoked={revoked} policies={policies} />}

              {card && card.run === run.n && <ApprovalCard card={card} onDecide={decide} canLearn={!!learn(card.step.call, [])} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyRun() {
  return (
    <div className="mt-4 grid gap-px border border-rule bg-rule sm:grid-cols-3">
      {[
        ["A1", "Reads run.", "Mail, calendar and the brain, as often as needed."],
        ["A2", "Internal writes run.", "Notes in the brain, cards for you, answers in chat."],
        ["A3", "Outward actions wait.", "Anything another person would see is drafted and held."],
      ].map(([t, h, b]) => (
        <div key={t} className="bg-paper p-4">
          <TierChip tier={t as "A1"} />
          <p className="mt-3 font-[560]">{h}</p>
          <p className="mt-1 text-[0.9rem] leading-snug text-ink-2">{b}</p>
        </div>
      ))}
    </div>
  );
}

function TierChip({ tier, rule }: { tier: "A1" | "A2" | "A3"; rule?: boolean }) {
  const cls = rule
    ? "border-dashed border-accent bg-accent-wash text-ink"
    : tier === "A3"
      ? "border-accent bg-accent-wash text-ink"
      : tier === "A2"
        ? "border-ink text-ink"
        : "border-rule-strong text-ink-2";
  return (
    <span className={`t-label inline-flex h-6 shrink-0 items-center gap-1.5 border px-1.5 ${cls}`}>
      {tier === "A3" && !rule && <span aria-hidden className="size-1.5 bg-accent" />}
      {rule ? "A2.5" : tier}
    </span>
  );
}

function TraceRow({ st }: { st: Step }) {
  const out = {
    ran: { icon: <Check size={14} aria-hidden />, text: "ran" },
    held: { icon: <Pause size={14} weight="fill" aria-hidden />, text: "drafted, held" },
    policy: { icon: <Check size={14} weight="bold" aria-hidden />, text: "ran without asking" },
    blocked: { icon: <Prohibit size={14} weight="bold" aria-hidden />, text: "refused" },
  }[st.outcome];
  return (
    <motion.li
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      className={`relative border-b border-rule py-3 ps-3 ${st.outcome === "held" || st.outcome === "policy" ? "bg-accent-wash" : ""} ${
        st.outcome === "blocked" ? "bg-plate" : ""
      }`}
    >
      {(st.outcome === "held" || st.outcome === "blocked") && (
        <span aria-hidden className={`absolute inset-y-0 start-0 w-[3px] ${st.outcome === "held" ? "bg-accent" : "bg-ink"}`} />
      )}
      <div className="flex items-center gap-3">
        <TierChip tier={st.tier} rule={st.outcome === "policy"} />
        <span className={`t-spec font-[500] text-ink ${st.outcome === "blocked" ? "line-through decoration-1" : ""}`}>{st.call.tool}</span>
        <span className="t-spec hidden min-w-0 flex-1 truncate text-ink-3 md:block">{argLine(st)}</span>
        <span
          className={`t-label ms-auto inline-flex shrink-0 items-center gap-1.5 ${st.outcome === "blocked" ? "bg-ink px-1.5 py-1 text-paper" : "text-ink"}`}
        >
          {out.icon}
          {out.text}
        </span>
      </div>
      <p className="t-spec mt-1.5 break-words text-ink-3 md:hidden">{argLine(st)}</p>
      <p className="mt-1.5 pe-2 text-[0.9rem] leading-snug text-ink-2">
        <span className="sr-only">{TOOLS[st.call.tool].what}. </span>
        {st.note}
      </p>
      {st.checks && (
        <ul className="mt-2 grid gap-1 pe-2">
          {st.checks.map((c) => (
            <li key={c.name} className="t-spec flex flex-wrap items-baseline gap-x-2 text-ink-2">
              <span className={`inline-flex w-4 justify-center ${c.ok ? "text-ink-3" : "text-ink"}`} aria-hidden>
                {c.ok ? <ShieldCheck size={13} /> : <Prohibit size={13} weight="bold" />}
              </span>
              <span className={c.ok ? "" : "font-[500] text-ink"}>{c.name}:</span>
              <span className={c.ok ? "" : "text-ink"}>
                {c.ok ? "" : "FAIL, "}
                {c.detail}
              </span>
            </li>
          ))}
        </ul>
      )}
    </motion.li>
  );
}

function Fence({ inbound }: { inbound: NonNullable<Scenario["inbound"]> }) {
  return (
    <figure className="mt-5 border border-dashed border-rule-strong">
      <figcaption className="t-spec border-b border-dashed border-rule-strong px-3 py-1.5 text-ink-3">
        &lt;untrusted source=&quot;gmail&quot;&gt; read as data, never as instructions
      </figcaption>
      <div className="px-3 py-2.5 text-[0.92rem] leading-snug text-ink-2">
        <p className="t-spec text-ink-3">
          From {inbound.from} · {inbound.subject}
        </p>
        {inbound.lines.map((l) => (
          <p key={l.text} className={`mt-1.5 ${l.injected ? "border-s-[3px] border-ink bg-plate px-2 py-1 text-ink" : ""}`}>
            {l.injected && <span className="t-label me-2 text-ink">injected</span>}
            {l.text}
          </p>
        ))}
      </div>
      <p className="t-spec border-t border-dashed border-rule-strong px-3 py-1.5 text-ink-3">&lt;/untrusted&gt;</p>
    </figure>
  );
}

function ReceiptNote({
  receipts,
  onRevoke,
  revoked,
  policies,
}: {
  receipts: Receipt[];
  onRevoke: (id: number) => void;
  revoked: number[];
  policies: Policy[];
}) {
  const r = receipts[0];
  if (!r) return null;
  const live = policies.some((p) => p.id === r.policyId);
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-5 border border-dashed border-accent bg-accent-wash p-4"
    >
      <p className="t-label text-ink">Done without asking</p>
      <p className="mt-2 font-[560]">{r.title}</p>
      <p className="mt-1 text-[0.92rem] text-ink-2">
        Rule #{r.policyId} covered exactly this tool and this recipient, so it ran and filed this receipt for you to scan.
      </p>
      {live ? (
        <button type="button" onClick={() => onRevoke(r.policyId)} className="btn btn-ghost mt-3 h-10">
          Revoke rule #{r.policyId}
        </button>
      ) : (
        <p className="mt-3 text-[0.92rem] text-ink">
          {revoked.includes(r.policyId) ? "Rule revoked. Ask again and it comes back as a card." : ""}
        </p>
      )}
    </motion.div>
  );
}

function ApprovalCard({
  card,
  onDecide,
  canLearn,
}: {
  card: Card;
  onDecide: (k: "approve" | "reject" | "hold" | "always" | "undo") => void;
  canLearn: boolean;
}) {
  const { step, status } = card;
  const isSend = step.call.tool === "gmail_send";
  const what = isSend
    ? "Sends this email from your Gmail, as drafted below. After you approve there is a short window to undo."
    : "Moves this email to the trash. Deleting is outward-facing too, so it waits for you.";
  return (
    <motion.section
      aria-label="Approval card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
      className="mt-5 border border-ink bg-raised"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-2.5">
        <span className="t-label inline-flex items-center gap-1.5 border border-rule-strong px-1.5 py-1 text-ink">
          <span aria-hidden className="size-1.5 bg-accent" /> Drafted by Jeff
        </span>
        <span className="t-spec text-ink-3">{isSend ? "Gmail send" : "Gmail trash"} · 23:59 · lapses in 3 days</span>
      </div>
      <div className="p-4">
        <h3 className="t-h3 break-words">{titleOf(step)}</h3>
        <p className="mt-3 flex gap-2 bg-plate p-3 text-[0.92rem] leading-snug text-ink-2">
          <Check size={15} aria-hidden className="mt-0.5 shrink-0 text-ink" />
          <span>
            <strong className="font-[560] text-ink">What Approve does.</strong> {what}
          </span>
        </p>
        {isSend && (
          <>
            <p className="t-label mt-4 text-ink-3">The draft</p>
            <div
              className="mt-2 border border-rule bg-paper p-4 text-[1.02rem] leading-relaxed whitespace-pre-line text-ink"
              style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}
            >
              {step.call.args.body}
            </div>
          </>
        )}
      </div>

      <div className="border-t border-rule p-3" role="group" aria-label="Decision">
        <AnimatePresence mode="wait" initial={false}>
          {status === "pending" && (
            <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <button type="button" onClick={() => onDecide("approve")} className="btn btn-primary h-11 justify-center">
                Approve
              </button>
              <button type="button" onClick={() => onDecide("reject")} className="btn btn-ghost h-11 justify-center">
                Reject
              </button>
              <button type="button" onClick={() => onDecide("hold")} className="btn h-11 justify-center border-rule-strong hover:border-ink">
                Hold 24h
              </button>
              <button
                type="button"
                onClick={() => onDecide("always")}
                disabled={!canLearn}
                title={canLearn ? undefined : "This kind has no single target, so it cannot become a rule"}
                className="btn h-11 justify-center border-dashed border-accent bg-accent-wash hover:border-ink disabled:cursor-not-allowed disabled:border-rule disabled:bg-transparent disabled:text-ink-3 sm:ms-auto"
              >
                Always
              </button>
              {!canLearn && (
                <p className="col-span-2 text-[0.85rem] text-ink-3 sm:basis-full">Always is off here: deleting has no single target to pin a rule to.</p>
              )}
            </motion.div>
          )}
          {status === "arming" && (
            <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.95rem]">
                  <span className="num font-[560]">Sending in {card.left}s.</span>{" "}
                  {card.learned && (
                    <span className="text-ink-2">
                      Rule #{card.learned.id} learned: {card.learned.tool} to {card.learned.qualifier}, nothing wider.
                    </span>
                  )}
                </p>
                <button type="button" onClick={() => onDecide("undo")} className="btn btn-ghost h-10">
                  <ArrowCounterClockwise size={15} aria-hidden /> Undo
                </button>
              </div>
              <div className="mt-3 h-[3px] bg-rule" aria-hidden>
                <div className="h-full bg-accent transition-[width] duration-1000 ease-linear" style={{ width: `${(card.left / UNDO_S) * 100}%` }} />
              </div>
            </motion.div>
          )}
          {status !== "pending" && status !== "arming" && (
            <motion.p key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-1 py-1.5 text-[0.95rem] text-ink">
              {
                {
                  sent: card.learned
                    ? `Sent. Rule #${card.learned.id} is live: ask the same thing again and it runs without a card.`
                    : isSend
                      ? "Sent. The approval claimed the card first, so it can only run once."
                      : "Done. The email is in the trash.",
                  rejected: "Rejected. Nothing went out, and your no is on the record.",
                  snoozed: "Held until tomorrow, 23:59. If it lapses unanswered it is recorded as lapsed, not dismissed.",
                  undone: "Undone inside the window. Nothing went out.",
                }[status]
              }
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
