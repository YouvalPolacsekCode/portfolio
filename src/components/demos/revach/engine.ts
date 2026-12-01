/**
 * A small client-side port of Revach's purchase decision
 * (src/engine/decisions.ts `evaluatePurchase` and src/engine/forecast.ts
 * `commitmentEvents` / `settlementForCharge` in the product repo).
 *
 * The rules are the product's; the household is the seeded demo household
 * (Avi and Noa are invented), reduced to the two checking accounts a purchase
 * can be paid from. Money is integer shekels here (the product uses agorot).
 *
 * FICTIONAL DATA. Every figure below is synthetic.
 */

export type ISODate = string;
export type Payer = "mine" | "shared";
export type Method = "card" | "bank";
export type Verdict = "BUY" | "WAIT" | "SACRIFICE" | "DONT_BUY" | "INSUFFICIENT_DATA";

export const AS_OF: ISODate = "2026-11-29";
export const HORIZON_DAYS = 45;
export const SETTLEMENT_DAY = 10;

// ── Dates ──────────────────────────────────────────────────────────────────
const toD = (s: ISODate) => new Date(`${s}T00:00:00Z`);
const toS = (d: Date) => d.toISOString().slice(0, 10);
export function addDays(s: ISODate, n: number): ISODate {
  const d = toD(s);
  d.setUTCDate(d.getUTCDate() + n);
  return toS(d);
}
/** Add months; optionally pin the day of month (clamped to the month's length). */
export function addMonths(s: ISODate, n: number, day?: number): ISODate {
  const d = toD(s);
  const want = day ?? d.getUTCDate();
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return toS(new Date(Date.UTC(y, m, Math.min(want, last))));
}
export const diffDays = (a: ISODate, b: ISODate) => Math.round((toD(a).getTime() - toD(b).getTime()) / 86_400_000);
const dateOnDay = (s: ISODate, day: number) => addMonths(s, 0, day);

export const HORIZON_END = addDays(AS_OF, HORIZON_DAYS);

// ── The demo household ─────────────────────────────────────────────────────
export interface CashEvent {
  date: ISODate;
  amount: number;
  label: string;
  /** Unverified funding: the conservative projection leaves it out. */
  unverified?: boolean;
  kind?: "salary" | "bill" | "card" | "transfer" | "sim";
}

export interface CheckingAccount {
  id: "avi" | "joint";
  name: string;
  he: string;
  balance: number;
  /** Safety buffer (the product's reserve / floor). */
  floor: number;
  events: CashEvent[];
}

export const ACCOUNTS: Record<"avi" | "joint", CheckingAccount> = {
  avi: {
    id: "avi",
    name: "Avi's checking",
    he: "מזרחי · Avi",
    balance: 11240,
    floor: 2000,
    events: [
      {
        date: "2026-12-01",
        amount: 19500,
        label: "Avi's salary",
        kind: "salary",
      },
      {
        date: "2026-12-02",
        amount: -9800,
        label: "Top-up to the joint account",
        kind: "transfer",
      },
      {
        date: "2026-12-10",
        amount: -1472,
        label: "Avi's card settles",
        kind: "card",
      },
      {
        date: "2027-01-01",
        amount: 19500,
        label: "Avi's salary",
        kind: "salary",
      },
      {
        date: "2027-01-02",
        amount: -9800,
        label: "Top-up to the joint account",
        kind: "transfer",
      },
      {
        date: "2027-01-10",
        amount: -790,
        label: "Avi's card settles",
        kind: "card",
      },
    ],
  },
  joint: {
    id: "joint",
    name: "Joint checking",
    he: "מזרחי משותף",
    balance: 24380,
    floor: 10000,
    events: [
      {
        date: "2026-12-02",
        amount: 9800,
        label: "Top-up from Avi",
        kind: "transfer",
      },
      {
        date: "2026-12-03",
        amount: -7400,
        label: "Rent (check)",
        kind: "bill",
      },
      {
        date: "2026-12-04",
        amount: -4700,
        label: "Kindergarten (check)",
        kind: "bill",
      },
      {
        date: "2026-12-10",
        amount: -3258,
        label: "Shared card settles",
        kind: "card",
      },
      {
        date: "2026-12-10",
        amount: 9800,
        label: "Top-up from Noa",
        unverified: true,
        kind: "transfer",
      },
      {
        date: "2026-12-12",
        amount: -2000,
        label: "Savings transfer",
        kind: "transfer",
      },
      {
        date: "2027-01-02",
        amount: 9800,
        label: "Top-up from Avi",
        kind: "transfer",
      },
      {
        date: "2027-01-03",
        amount: -7400,
        label: "Rent (check)",
        kind: "bill",
      },
      {
        date: "2027-01-04",
        amount: -4700,
        label: "Kindergarten (check)",
        kind: "bill",
      },
      {
        date: "2027-01-10",
        amount: -2075,
        label: "Shared card settles",
        kind: "card",
      },
      {
        date: "2027-01-10",
        amount: 9800,
        label: "Top-up from Noa",
        unverified: true,
        kind: "transfer",
      },
      {
        date: "2027-01-12",
        amount: -2000,
        label: "Savings transfer",
        kind: "transfer",
      },
    ],
  },
};

export interface Budget {
  name: string;
  he: string;
  amount: number;
  remaining: number;
  /** Added to the seeded household for this demo, so every verdict is reachable. */
  addedForDemo?: boolean;
}

/** Discretionary budgets in each scope (non-discretionary ones never enter the decision). */
export const BUDGETS: Record<Payer, Budget[]> = {
  mine: [
    {
      name: "Avi · discretionary",
      he: "Avi · חופשי",
      amount: 1800,
      remaining: 1512,
    },
  ],
  shared: [
    {
      name: "Shared flexible",
      he: "גמיש משותף",
      amount: 1600,
      remaining: 1455,
    },
    {
      name: "Shared · outings",
      he: "בילויים משותף",
      amount: 800,
      remaining: 450,
      addedForDemo: true,
    },
  ],
};

/** Planned monthly saving into goals in each scope (shared: emergency fund + summer getaway). */
const MONTHLY_SAVE: Record<Payer, { amount: number; goals: number }> = {
  mine: { amount: 0, goals: 0 },
  shared: { amount: 3700, goals: 2 },
};

// ── Forecast ───────────────────────────────────────────────────────────────
export interface Point {
  date: ISODate;
  balance: number;
}

/** Day-by-day end-of-day balances, AS_OF to the horizon, conservative (unverified funding left out). */
export function project(acc: CheckingAccount, extra: CashEvent[] = []): Point[] {
  const evs = [...acc.events.filter((e) => !e.unverified), ...extra];
  const out: Point[] = [];
  let bal = acc.balance;
  for (let i = 0; i <= HORIZON_DAYS; i++) {
    const d = addDays(AS_OF, i);
    for (const e of evs) if (e.date === d) bal += e.amount;
    out.push({ date: d, balance: bal });
  }
  return out;
}

export interface Headroom {
  headroom: number;
  minDate: ISODate;
  minBalance: number;
  firstShortfall: { date: ISODate; amount: number } | null;
}

export function headroom(acc: CheckingAccount, pts: Point[]): Headroom {
  let min = pts[0];
  for (const p of pts) if (p.balance < min.balance) min = p;
  const below = pts.find((p) => p.balance < acc.floor);
  return {
    headroom: min.balance - acc.floor,
    minDate: min.date,
    minBalance: min.balance,
    firstShortfall: below ? { date: below.date, amount: acc.floor - below.balance } : null,
  };
}

/** Next settlement on/after `from`. */
function nextSettlement(from: ISODate): ISODate {
  const s = dateOnDay(from, SETTLEMENT_DAY);
  return s >= from ? s : addMonths(s, 1, SETTLEMENT_DAY);
}
/** Charges within 3 days of the cutoff roll to the next cycle. */
export function settlementForCharge(date: ISODate): ISODate {
  const s = nextSettlement(date);
  return diffDays(s, date) < 3 ? addMonths(s, 1, SETTLEMENT_DAY) : s;
}

/** Split an amount into n parts that sum exactly (the remainder goes to the first parts). */
function allocate(total: number, n: number): number[] {
  const base = Math.floor(total / n);
  let rem = total - base * n;
  return Array.from({ length: n }, () => base + (rem-- > 0 ? 1 : 0));
}

/** The purchase as cash events: a card purchase lands on settlement dates, installments are spread. */
export function purchaseEvents(amount: number, method: Method, installments: number, on: ISODate): CashEvent[] {
  const n = method === "card" && installments > 1 ? installments : 1;
  const parts = allocate(amount, n);
  const out: CashEvent[] = [];
  const first = method === "card" ? settlementForCharge(on) : on;
  parts.forEach((p, i) => {
    const d = i === 0 ? first : method === "card" ? addMonths(first, i, SETTLEMENT_DAY) : addMonths(first, i);
    if (d <= HORIZON_END)
      out.push({
        date: d,
        amount: -p,
        label: n > 1 ? `This purchase (${i + 1}/${n})` : "This purchase",
        kind: "sim",
      });
  });
  return out;
}

// ── Decision ───────────────────────────────────────────────────────────────
export interface Input {
  amount: number;
  payer: Payer;
  method: Method;
  installments: number;
  /** Simulates a bank feed that hasn't synced: coverage becomes insufficient. */
  stale: boolean;
}

export interface Decision {
  verdict: Verdict;
  /** What the numbers would say; shown when data is insufficient, never as approval. */
  indicative: Exclude<Verdict, "INSUFFICIENT_DATA">;
  reasons: string[];
  account: CheckingAccount;
  base: Point[];
  after: Point[];
  baseHr: Headroom;
  hr: Headroom;
  budget: Budget;
  budgetAfter: number;
  goalDelayDays: number | null;
  cutFrom: { name: string; amount: number }[];
  nextSuitableDate: ISODate | null;
  cashHits: CashEvent[];
  /** Installments that fall beyond the 45-day window. */
  beyond: number;
  perPayment: number;
  n: number;
}

export const ils = (n: number) => `${n < 0 ? "-" : ""}₪${Math.abs(Math.round(n)).toLocaleString("en-US")}`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtDate = (s: ISODate) => `${Number(s.slice(8, 10))} ${MONTHS[Number(s.slice(5, 7)) - 1]}`;

export function evaluate(input: Input): Decision {
  const amount = Math.max(0, Math.round(input.amount));
  const account = input.payer === "shared" ? ACCOUNTS.joint : ACCOUNTS.avi;
  const n = input.method === "card" ? Math.max(1, Math.min(36, input.installments)) : 1;
  const mk = (on: ISODate) => purchaseEvents(amount, input.method, n, on);

  const base = project(account);
  const baseHr = headroom(account, base);
  const evs = mk(AS_OF);
  const after = project(account, evs);
  const hr = headroom(account, after);

  const budgets = BUDGETS[input.payer];
  const budget = budgets[0];
  // The installments rule: the whole price counts against the budget once, today.
  const budgetAfter = budget.remaining - amount;

  const save = MONTHLY_SAVE[input.payer];
  const overBudget = budgetAfter < 0 ? -budgetAfter : 0;
  const goalDelayDays =
    save.amount > 0 && overBudget > 0 ? Math.ceil((overBudget * 30) / save.amount) : overBudget > 0 && save.goals ? null : 0;

  const reasons: string[] = [];
  const cutFrom: { name: string; amount: number }[] = [];
  let nextSuitableDate: ISODate | null = null;
  let verdict: Exclude<Verdict, "INSUFFICIENT_DATA">;

  if (hr.headroom < 0) {
    // The first upcoming income date (into this account), or a month later, when it would fit.
    const incomeDates = [...new Set(account.events.filter((e) => e.kind === "salary" && e.amount > 0).map((e) => e.date))];
    for (const d of [...incomeDates, addMonths(AS_OF, 1)].sort()) {
      const trial = headroom(account, project(account, mk(d)));
      if (trial.headroom >= 0) {
        nextSuitableDate = d;
        break;
      }
    }
    verdict = nextSuitableDate ? "WAIT" : "DONT_BUY";
    reasons.push(
      baseHr.headroom < 0
        ? `${account.name} is already projected below its safety buffer.`
        : `It would push ${account.name} below its safety buffer${hr.firstShortfall ? ` on ${fmtDate(hr.firstShortfall.date)}` : ""}.`,
    );
    if (nextSuitableDate) reasons.push(`It fits after ${fmtDate(nextSuitableDate)}.`);
  } else if (budgetAfter < 0) {
    const others = budgets.filter((b) => b !== budget && b.remaining > 0).sort((a, b) => b.remaining - a.remaining);
    let need = -budgetAfter;
    for (const o of others) {
      if (need <= 0) break;
      const take = Math.min(need, o.remaining);
      cutFrom.push({ name: o.name, amount: take });
      need -= take;
    }
    if (need <= 0) {
      verdict = "SACRIFICE";
      reasons.push(`Over the ${budget.name} budget by ${ils(-budgetAfter)}. Cover it by cutting elsewhere.`);
    } else if (amount <= budget.amount) {
      verdict = "WAIT";
      nextSuitableDate = addMonths(AS_OF, 1, 1);
      reasons.push(`Not enough left in this month's budgets. It fits next month's ${budget.name}.`);
    } else {
      cutFrom.length = 0;
      verdict = "DONT_BUY";
      reasons.push("Bigger than the whole monthly budget for this kind of spending. Plan it as a goal instead.");
    }
  } else {
    verdict = "BUY";
    reasons.push("Fits the budget and keeps the safety buffer through the forecast window.");
  }

  const perPayment = n > 1 ? Math.floor(amount / n) : amount;
  const common = {
    indicative: verdict,
    account,
    base,
    after,
    baseHr,
    hr,
    budget,
    budgetAfter,
    goalDelayDays,
    cutFrom,
    nextSuitableDate,
    cashHits: evs,
    beyond: n - evs.length,
    perPayment,
    n,
  };

  if (input.stale) {
    return {
      ...common,
      verdict: "INSUFFICIENT_DATA",
      reasons: [`${account.name} last synced 4 days ago, so its balance can't be trusted for a decision.`, ...reasons],
    };
  }
  return { ...common, verdict, reasons };
}

export const VERDICTS: { v: Verdict; he: string; en: string }[] = [
  { v: "BUY", he: "לקנות", en: "Buy" },
  { v: "SACRIFICE", he: "לוותר על משהו", en: "Sacrifice" },
  { v: "WAIT", he: "לחכות", en: "Wait" },
  { v: "DONT_BUY", he: "לא לקנות", en: "Don't buy" },
  { v: "INSUFFICIENT_DATA", he: "אין מספיק נתונים", en: "Data insufficient" },
];
