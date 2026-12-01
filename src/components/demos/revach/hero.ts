/**
 * The hero figure's household: one joint checking account and one card
 * purchase, run through the same rules as engine.ts (Revach's forecast and
 * settlement rules): card charges land on the settlement date, installments
 * are spread over later settlements, only the 45-day window is forecast, and
 * safe to spend is the lowest projected point above the buffer, capped by
 * what is left in the flexible budget.
 *
 * FICTIONAL DATA. Every figure is invented for this figure.
 */
import { AS_OF, HORIZON_DAYS, addDays, addMonths, fmtDate, ils, settlementForCharge, SETTLEMENT_DAY, type ISODate } from "./engine";

export const SOFA = 6000;
export const BUFFER = 6000;
export const START = 11200;
/** What is left this month in the flexible budget: the cap on safe to spend. */
export const BUDGET_LEFT = 1650;
export const END = addDays(AS_OF, HORIZON_DAYS);

export interface Ev {
  date: ISODate;
  amount: number;
  label: string;
}

export const EVENTS: Ev[] = [
  { date: "2026-12-01", amount: 9800, label: "Top-up from Avi" },
  { date: "2026-12-01", amount: 9800, label: "Top-up from Noa" },
  { date: "2026-12-03", amount: -7400, label: "Rent (check)" },
  { date: "2026-12-04", amount: -4700, label: "Kindergarten (check)" },
  { date: "2026-12-10", amount: -5100, label: "Shared card settles" },
  { date: "2026-12-15", amount: -2000, label: "Savings transfer" },
  { date: "2026-12-18", amount: -1400, label: "Electricity and water" },
  { date: "2026-12-22", amount: -1800, label: "Council tax (arnona)" },
  { date: "2027-01-01", amount: 9800, label: "Top-up from Avi" },
  { date: "2027-01-01", amount: 9800, label: "Top-up from Noa" },
  { date: "2027-01-03", amount: -7400, label: "Rent (check)" },
  { date: "2027-01-04", amount: -4700, label: "Kindergarten (check)" },
  { date: "2027-01-10", amount: -3000, label: "Shared card settles" },
];

export const DAYS: ISODate[] = Array.from({ length: HORIZON_DAYS + 1 }, (_, i) => addDays(AS_OF, i));

export interface Payment {
  i: number;
  date: ISODate;
  amount: number;
  inWindow: boolean;
}

/** The sofa as cash events: n card payments, the remainder on the first. */
export function payments(n: number): Payment[] {
  const base = Math.floor(SOFA / n);
  let rem = SOFA - base * n;
  const first = settlementForCharge(AS_OF);
  return Array.from({ length: n }, (_, i) => {
    const date = i === 0 ? first : addMonths(first, i, SETTLEMENT_DAY);
    const amount = base + (rem-- > 0 ? 1 : 0);
    return { i, date, amount, inWindow: date <= END };
  });
}

export interface Outcome {
  n: number;
  pays: Payment[];
  base: number[];
  after: number[];
  lowI: number;
  low: number;
  /** Lowest point minus the buffer; negative is a shortfall. */
  room: number;
  safe: number;
  limit: "cash" | "budget" | "short";
  shortFrom: ISODate | null;
  inWindow: number;
  later: number;
}

function run(extra: Payment[]) {
  let bal = START;
  return DAYS.map((d) => {
    for (const e of EVENTS) if (e.date === d) bal += e.amount;
    for (const p of extra) if (p.inWindow && p.date === d) bal -= p.amount;
    return bal;
  });
}

export const BASE = run([]);

export function outcome(n: number): Outcome {
  const pays = payments(n);
  const after = run(pays);
  let lowI = 0;
  after.forEach((v, i) => {
    if (v < after[lowI]) lowI = i;
  });
  const low = after[lowI];
  const room = low - BUFFER;
  const shortI = after.findIndex((v) => v < BUFFER);
  const safe = Math.max(0, Math.min(room, BUDGET_LEFT));
  const limit = room < 0 ? "short" : room > BUDGET_LEFT ? "budget" : "cash";
  const inWindow = pays.filter((p) => p.inWindow).reduce((s, p) => s + p.amount, 0);
  return {
    n,
    pays,
    base: BASE,
    after,
    lowI,
    low,
    room,
    safe,
    limit,
    shortFrom: shortI >= 0 ? DAYS[shortI] : null,
    inWindow,
    later: pays.filter((p) => !p.inWindow).length,
  };
}

export function reason(o: Outcome): string {
  if (o.limit === "short")
    return `Joint checking drops below its buffer on ${fmtDate(o.shortFrom ?? DAYS[o.lowI])}, by up to ${ils(-o.room)}. Nothing is safe to spend.`;
  if (o.limit === "budget") return `Cash would allow ${ils(o.room)}. The ${ils(BUDGET_LEFT)} left in the flexible budget is the limit.`;
  return `The lowest point ahead is ${fmtDate(DAYS[o.lowI])}, ${ils(o.room)} above the buffer.`;
}
