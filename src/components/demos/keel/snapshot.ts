/**
 * The demo snapshot behind the hero terminal: Keel's APP_MODE=demo seed as
 * its own screens show it (research/keel-demo-data.json, v2 captures).
 *
 * FICTIONAL DATA. Real ticker symbols with invented prices, quantities and
 * news. Not market data, not anyone's account, not investment advice.
 */

export interface Holding {
  symbol: string;
  name: string;
  qty: number;
  value: number;
  dayUsd: number;
  dayPct: number;
  weight: number;
}

export const HOLDINGS: Holding[] = [
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", qty: 38, value: 22591.38, dayUsd: -494.38, dayPct: -2.14, weight: 18.9 },
  { symbol: "MSFT", name: "Microsoft", qty: 24, value: 18127.68, dayUsd: -259.2, dayPct: -1.41, weight: 15.1 },
  { symbol: "NVDA", name: "NVIDIA", qty: 118, value: 16700.54, dayUsd: -372.88, dayPct: -2.18, weight: 14.0 },
  { symbol: "QQQ", name: "Invesco QQQ Trust", qty: 19, value: 10407.06, dayUsd: -349.41, dayPct: -3.25, weight: 8.7 },
  { symbol: "AMZN", name: "Amazon.com", qty: 50, value: 9350.5, dayUsd: -380.0, dayPct: -3.91, weight: 7.8 },
  { symbol: "JPM", name: "JPMorgan Chase", qty: 26, value: 9163.44, dayUsd: -214.24, dayPct: -2.28, weight: 7.7 },
  { symbol: "AAPL", name: "Apple", qty: 25, value: 7321.0, dayUsd: -206.0, dayPct: -2.74, weight: 6.1 },
  { symbol: "GOOGL", name: "Alphabet", qty: 21, value: 6945.54, dayUsd: -175.35, dayPct: -2.46, weight: 5.8 },
  { symbol: "SCHD", name: "Schwab U.S. Dividend Equity ETF", qty: 198, value: 5633.1, dayUsd: -95.04, dayPct: -1.66, weight: 4.7 },
  { symbol: "UNH", name: "UnitedHealth Group", qty: 9, value: 4172.31, dayUsd: -19.17, dayPct: -0.46, weight: 3.5 },
  { symbol: "XOM", name: "Exxon Mobil", qty: 19, value: 3038.67, dayUsd: -43.32, dayPct: -1.41, weight: 2.5 },
];

export const TOTAL = { value: 119672.81, dayUsd: -2608.99, dayPct: -2.13, unrealized: 33238.1, unrealizedPct: 41.44, cash: 6221.59 };
export const SYNCED = "30 Nov, 15:35";

const f2 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const f0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
/** Signed dollars. Keel pairs every gain or loss colour with a sign. */
export const usd = (n: number, cents = true) => `${n < 0 ? "−" : n > 0 ? "+" : ""}$${(cents ? f2 : f0).format(Math.abs(n))}`;
export const plain = (n: number) => `$${f2.format(n)}`;
export const pc = (n: number) => `${n < 0 ? "−" : n > 0 ? "+" : ""}${Math.abs(n).toFixed(2)}%`;
