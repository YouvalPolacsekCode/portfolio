"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowCounterClockwise,
  ArrowRight,
  Browser,
  CalendarBlank,
  Check,
  CheckCircle,
  GitPullRequest,
  Pause,
  Receipt,
  SunHorizon,
  UsersThree,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { DemoBadge } from "@/components/site/Bits";
import { DAY, type Body, type Src } from "./moments";

const ICON = {
  brief: SunHorizon,
  reply: WhatsappLogo,
  prebrief: UsersThree,
  errand: Browser,
  code: GitPullRequest,
  money: Receipt,
} as const;

// Butler motion: nothing slides. Lines fade in at reading pace, and only when asked.
const list = { show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] as const } } };

export function DayDemo() {
  const [at, setAt] = useState(0);
  const [approved, setApproved] = useState<Set<string>>(() => new Set());
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = DAY[at];
  const last = at === DAY.length - 1;

  const go = (i: number, focus = false) => {
    const n = (i + DAY.length) % DAY.length;
    setAt(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown") go(at + 1, true);
    else if (k === "ArrowLeft" || k === "ArrowUp") go(at - 1, true);
    else if (k === "Home") go(0, true);
    else if (k === "End") go(DAY.length - 1, true);
    else return;
    e.preventDefault();
    // keep the case page's arrow-key navigation from also firing
    e.stopPropagation();
  };

  const approve = () => setApproved((s) => new Set(s).add(m.id));
  const restart = () => {
    setApproved(new Set());
    setAt(0);
  };

  const done = approved.has(m.id);
  const live = done && m.approve ? `${m.time}, ${m.approve.done}.` : `${m.time}, ${m.label}. ${m.title}${m.approve ? " Waiting for your approval." : ""}`;

  return (
    <div className="border border-rule bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 md:px-6">
        <p className="font-guest text-[1.2rem]">Tuesday, 1 December</p>
        <DemoBadge>Demo day, fictional people</DemoBadge>
      </div>

      <div role="tablist" aria-label="Moments in the day" className="grid grid-cols-6 border-b border-rule" onKeyDown={onKey}>
        {DAY.map((d, i) => {
          const Icon = ICON[d.body.kind];
          const sel = i === at;
          return (
            <button
              key={d.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`jd-tab-${d.id}`}
              aria-selected={sel}
              aria-controls="jd-panel"
              tabIndex={sel ? 0 : -1}
              onClick={() => go(i)}
              className={`relative flex min-w-0 flex-col items-center gap-1.5 px-1 pt-4 pb-3 transition-colors md:items-start md:px-5 ${
                i ? "border-s border-rule" : ""
              } ${sel ? "bg-accent-wash text-ink" : "text-ink-3 hover:bg-plate hover:text-ink"}`}
            >
              <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] ${sel ? "bg-accent" : "bg-transparent"}`} />
              <span className="flex items-center gap-1.5">
                <Icon size={18} weight={sel ? "fill" : "regular"} aria-hidden className={sel ? "text-accent" : ""} />
                {approved.has(d.id) && <Check size={12} weight="bold" aria-label="approved" className="text-accent" />}
              </span>
              <span className="num text-[0.8rem] md:text-[0.95rem]">{d.time}</span>
              <span className="hidden text-[0.85rem] md:block">{d.label}</span>
            </button>
          );
        })}
      </div>

      <div id="jd-panel" role="tabpanel" aria-labelledby={`jd-tab-${m.id}`} className="grid gap-8 p-4 md:min-h-[27rem] md:grid-cols-12 md:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={m.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-4 md:col-span-12 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <p className="font-guest num text-[2.25rem] leading-none font-[300] tracking-[-0.03em] text-accent md:text-[clamp(3rem,6vw,5rem)]">{m.time}</p>
              <h3 className="font-guest mt-2 max-w-[20ch] text-[1.5rem] leading-[1.1] font-[400] md:mt-5 md:max-w-[14ch] md:text-[clamp(1.7rem,2.6vw,2.4rem)]">{m.title}</h3>
            </div>
            <div className="md:col-span-8">
              <div className="border border-rule-strong">
                <div className="flex items-center gap-2 border-b border-rule bg-plate px-4 py-2.5 text-[0.85rem] text-ink-2">
                  {(() => {
                    const Icon = ICON[m.body.kind];
                    return <Icon size={15} aria-hidden />;
                  })()}
                  {m.label}
                  {m.approve && !done && <span className="ms-auto t-spec text-accent">Waiting for you</span>}
                </div>
                <motion.div variants={list} initial="hidden" animate="show" className="p-4 md:p-6">
                  <MomentBody b={m.body} />
                </motion.div>
                {m.approve && (
                  <div className="border-t border-rule px-4 py-3 md:px-6">
                    {done ? (
                      <p className="flex min-h-11 items-center gap-2 font-[560] text-accent">
                        <CheckCircle size={22} weight="fill" aria-hidden />
                        {m.approve.done}
                        <span className="t-label ms-2 text-ink-3">Demo: nothing was sent</span>
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={approve}
                        className="btn min-h-11 border-accent bg-accent text-paper duration-[120ms] hover:bg-paper hover:text-accent active:scale-[0.97]"
                      >
                        Approve: {m.approve.verb}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-rule px-4 py-3 md:px-6">
        <p className="t-spec text-ink-3">
          {at + 1} / {DAY.length}
        </p>
        <button type="button" onClick={last ? restart : () => go(at + 1)} className="btn btn-ghost min-h-11">
          {last ? (
            <>
              Start the day again <ArrowCounterClockwise size={15} aria-hidden />
            </>
          ) : (
            <>
              Next moment <ArrowRight size={15} aria-hidden />
            </>
          )}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {live}
      </p>
    </div>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="t-spec shrink-0 self-start border border-rule px-1.5 py-0.5 text-ink-3">{children}</span>;
}

function Rows({ rows, numbered }: { rows: { text: string; src: Src }[]; numbered?: boolean }) {
  return (
    <ul className="grid gap-px bg-rule">
      {rows.map((r, i) => (
        <motion.li key={r.text} variants={item} className="flex items-start gap-3 bg-paper py-3.5 text-[1.02rem] first:pt-0 last:pb-0">
          {numbered && <span className="num w-4 shrink-0 text-ink-3">{i + 1}</span>}
          <span className="min-w-0 flex-1">{r.text}</span>
          <Chip>{r.src}</Chip>
        </motion.li>
      ))}
    </ul>
  );
}

function Ask({ children }: { children: ReactNode }) {
  return (
    <motion.p variants={item} className="ms-auto mb-4 w-fit max-w-[85%] bg-ink px-3.5 py-2 text-paper">
      {children}
    </motion.p>
  );
}

function Draft({ children }: { children: string }) {
  const reduce = useReducedMotion();
  const words = children.split(/(?<=\s)/);
  return (
    <motion.div variants={item} className="mt-4 border-s-[3px] border-accent bg-accent-wash px-4 py-3">
      <p className="t-label text-accent">Drafted by Jeff</p>
      <p className="font-guest mt-1.5 text-[1.2rem] leading-snug">
        {words.map((w, i) => (
          <motion.span
            key={i}
            style={{ whiteSpace: "pre-wrap" }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.35 + i * 0.08 }}
          >
            {w}
          </motion.span>
        ))}
      </p>
    </motion.div>
  );
}

/** A tiny drawn page, standing in for the worker's per-step screenshot. */
function Thumb({ i }: { i: number }) {
  return (
    <span aria-hidden className="grid h-9 w-12 shrink-0 content-start gap-1 border border-rule-strong bg-paper p-1">
      <span className="h-1 w-full bg-rule-strong" />
      <span className="h-1 bg-rule" style={{ width: `${50 + ((i * 17) % 40)}%` }} />
      <span className={`h-2 w-1/2 ${i === 3 ? "bg-accent" : "bg-rule"}`} />
    </span>
  );
}

function MomentBody({ b }: { b: Body }) {
  switch (b.kind) {
    case "brief":
      return <Rows rows={b.rows} />;
    case "prebrief":
      return <Rows rows={b.rows} numbered />;
    case "reply":
      return (
        <>
          <motion.div variants={item} className="w-fit max-w-[85%] bg-plate px-3.5 py-2">
            <p className="t-spec text-ink-3">{b.from}</p>
            <p>{b.inbound}</p>
          </motion.div>
          <motion.p variants={item} className="mt-4 flex items-center gap-2 text-[0.9rem] text-ink-2">
            <CalendarBlank size={15} aria-hidden /> Checked your calendar: {b.checked}.
          </motion.p>
          <Draft>{b.draft}</Draft>
        </>
      );
    case "errand":
      return (
        <>
          <Ask>{b.ask}</Ask>
          <ol className="grid gap-2">
            {b.steps.map((s, i) => (
              <motion.li
                key={s.text}
                variants={item}
                className={`flex items-center gap-3 px-2 py-1.5 ${s.pause ? "bg-accent-wash" : ""}`}
              >
                <Thumb i={i} />
                <span className="min-w-0 flex-1 text-[0.95rem]">{s.text}</span>
                {s.pause && <Pause size={16} weight="fill" aria-label="paused" className="shrink-0 text-accent" />}
              </motion.li>
            ))}
          </ol>
        </>
      );
    case "code":
      return (
        <>
          <Ask>{b.ask}</Ask>
          <ol className="grid gap-1.5">
            {b.steps.map((s) => (
              <motion.li key={s} variants={item} className="t-spec flex items-center gap-2 text-ink-2">
                <Check size={13} weight="bold" aria-hidden className="shrink-0 text-accent" />
                {s}
              </motion.li>
            ))}
          </ol>
          <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border border-rule-strong px-4 py-3">
            <GitPullRequest size={20} aria-hidden className="text-accent" />
            <span className="font-[560]">
              #{b.pr.n} {b.pr.title}
            </span>
            <span className="num t-spec text-ink-2">
              +{b.pr.add} -{b.pr.del}
            </span>
            <span className="t-spec flex items-center gap-1.5 text-ink-2">
              <span aria-hidden className="size-1.5 bg-accent" /> checks passing
            </span>
          </motion.div>
        </>
      );
    case "money":
      return (
        <>
          <motion.p variants={item} className="num text-[clamp(2rem,4vw,2.8rem)] leading-none font-[520] tracking-[-0.03em]">
            {b.amount}
          </motion.p>
          <motion.p variants={item} className="mt-2 text-ink-2">
            {b.note}
          </motion.p>
          <Draft>{b.draft}</Draft>
        </>
      );
  }
}

