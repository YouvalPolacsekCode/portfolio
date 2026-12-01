/**
 * A client-side port of Keel's deterministic what-if engine
 * (src/domain/scenario/engine.ts `applyShocks` in the product repo):
 * an index shock moves each position by beta x shock, an FX shock changes
 * only the shekel value of USD assets, and cash is held constant in USD.
 *
 * FICTIONAL DATA. Real ticker symbols, invented prices, quantities and betas,
 * from Keel's APP_MODE=demo seed. Not market data. Not investment advice.
 */

export interface Position {
  symbol: string;
  name: string;
  type: "stock" | "etf";
  value: number;
  /** Beta to the shocked index (Nasdaq), as Keel estimated it from the demo price history. */
  beta: number;
}

export const USD_ILS = 3.4533;
export const CASH = 6221.86;

export const POSITIONS: Position[] = [
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", type: "etf", value: 22591.38, beta: 0.99 },
  { symbol: "MSFT", name: "Microsoft", type: "stock", value: 18127.68, beta: 1.19 },
  { symbol: "NVDA", name: "NVIDIA", type: "stock", value: 16700.54, beta: 1.57 },
  { symbol: "QQQ", name: "Invesco QQQ Trust", type: "etf", value: 10407.06, beta: 1.22 },
  { symbol: "AMZN", name: "Amazon.com", type: "stock", value: 9350.5, beta: 1.08 },
  { symbol: "JPM", name: "JPMorgan Chase", type: "stock", value: 9163.44, beta: 0.99 },
  { symbol: "AAPL", name: "Apple", type: "stock", value: 7321.0, beta: 1.17 },
  { symbol: "GOOGL", name: "Alphabet", type: "stock", value: 6945.54, beta: 1.19 },
  { symbol: "SCHD", name: "Schwab U.S. Dividend Equity ETF", type: "etf", value: 5633.1, beta: 0.77 },
  { symbol: "UNH", name: "UnitedHealth Group", type: "stock", value: 4172.31, beta: 0.62 },
  { symbol: "XOM", name: "Exxon Mobil", type: "stock", value: 3038.67, beta: 0.6 },
];

export interface Row {
  symbol: string;
  name: string;
  type: Position["type"];
  beta: number;
  before: number;
  after: number;
  changePct: number;
  weightBefore: number;
  weightAfter: number;
  /** Shekel change of this position: its price move and the exchange-rate move together. */
  changeIls: number;
  changeIlsPct: number;
}

export interface Concentration {
  hhi: number;
  effectiveN: number;
  top1: number;
  top3: number;
  top3Symbols: string[];
}

export interface Result {
  rows: Row[];
  beforeUsd: number;
  afterUsd: number;
  changeUsd: number;
  changePct: number;
  rateAfter: number;
  beforeIls: number;
  afterIls: number;
  changeIls: number;
  changeIlsPct: number;
  /** ILS change split: what prices did, and what the exchange rate did. */
  priceEffectIls: number;
  fxEffectIls: number;
  before: Concentration;
  after: Concentration;
}

function concentration(values: { symbol: string; v: number }[], total: number): Concentration {
  const w = values.map((x) => ({ symbol: x.symbol, w: total > 0 ? x.v / total : 0 })).sort((a, b) => b.w - a.w);
  const hhi = w.reduce((s, x) => s + x.w * x.w, 0);
  return {
    hhi,
    effectiveN: hhi > 0 ? 1 / hhi : 0,
    top1: w[0]?.w ?? 0,
    top3: w.slice(0, 3).reduce((s, x) => s + x.w, 0),
    top3Symbols: w.slice(0, 3).map((x) => x.symbol),
  };
}

/** indexPct and fxPct are percentages, e.g. -15 and +5. fxPct moves USD/ILS (positive: the dollar strengthens). */
export function run(indexPct: number, fxPct: number): Result {
  const rows0 = POSITIONS.map((p) => {
    const factor = Math.max(0, 1 + (p.beta * indexPct) / 100);
    return { ...p, before: p.value, after: p.value * factor, changePct: (factor - 1) * 100 };
  });
  const beforeUsd = rows0.reduce((s, r) => s + r.before, 0) + CASH;
  const afterUsd = rows0.reduce((s, r) => s + r.after, 0) + CASH;
  const rateAfter = USD_ILS * (1 + fxPct / 100);
  const beforeIls = beforeUsd * USD_ILS;
  const afterIls = afterUsd * rateAfter;
  const rows: Row[] = rows0.map((r) => ({
    symbol: r.symbol,
    name: r.name,
    type: r.type,
    beta: r.beta,
    before: r.before,
    after: r.after,
    changePct: r.changePct,
    weightBefore: r.before / beforeUsd,
    weightAfter: r.after / afterUsd,
    changeIls: r.after * rateAfter - r.before * USD_ILS,
    changeIlsPct: ((r.after * rateAfter) / (r.before * USD_ILS) - 1) * 100,
  }));
  return {
    rows,
    beforeUsd,
    afterUsd,
    changeUsd: afterUsd - beforeUsd,
    changePct: (afterUsd / beforeUsd - 1) * 100,
    rateAfter,
    beforeIls,
    afterIls,
    changeIls: afterIls - beforeIls,
    changeIlsPct: (afterIls / beforeIls - 1) * 100,
    priceEffectIls: (afterUsd - beforeUsd) * USD_ILS,
    fxEffectIls: afterUsd * (rateAfter - USD_ILS),
    before: concentration(
      rows0.map((r) => ({ symbol: r.symbol, v: r.before })),
      beforeUsd,
    ),
    after: concentration(
      rows0.map((r) => ({ symbol: r.symbol, v: r.after })),
      afterUsd,
    ),
  };
}

const usdF = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const ilsF = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
export const usd = (n: number, sign = false) => `${sign && n > 0 ? "+" : n < 0 ? "-" : ""}${usdF.format(Math.abs(n))}`;
export const ils = (n: number, sign = false) => `${sign && n > 0 ? "+" : n < 0 ? "-" : ""}₪${ilsF.format(Math.abs(Math.round(n)))}`;
export const pct = (n: number, d = 1, sign = true) => `${sign && n > 0 ? "+" : n < 0 ? "-" : ""}${Math.abs(n).toFixed(d)}%`;
