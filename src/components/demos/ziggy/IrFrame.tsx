"use client";

import { useState, type ReactNode } from "react";

/**
 * Tadiran-family IR frame builder. A port of encode_tadiran_state and
 * tadiran_checksum (services/ir_protocol.py): same byte layout, same nibble
 * maps, same checksum, validated against 36 checksum-valid captures.
 *   0 constant 0x01 · 1 fan | mode · 2 temperature x 2 · 3, 4 unused
 *   5 0xC0 power press, 0x30 otherwise · 6 swing · 7 nibble-sum checksum
 */

const MODES = [
  ["cool", 0x1],
  ["dry", 0x2],
  ["fan", 0x3],
  ["heat", 0x4],
  ["auto", 0x5],
] as const;
const FANS = [
  ["low", 0x1],
  ["medium", 0x2],
  ["high", 0x3],
  ["auto", 0x4],
] as const;

const checksum = (p: number[]) => p.slice(0, 7).reduce((a, b) => a + (b >> 4) + (b & 0x0f), 0) & 0xff;

function frame(mode: number, fan: number, temp: number, swing: boolean, power: boolean) {
  const p = [0x01, (fan << 4) | mode, temp * 2, 0, 0, power ? 0xc0 : 0x30, swing ? 0xc0 : 0x00, 0];
  p[7] = checksum(p);
  return p;
}

const hex = (b: number) => b.toString(16).padStart(2, "0").toUpperCase();

const MEANING = [
  "Constant header. 0x01 in every capture.",
  "Fan in the high nibble, mode in the low nibble.",
  "Temperature, doubled. The byte behind the bug.",
  "Unused in every capture.",
  "Unused in every capture.",
  "0xC0 on a power press, 0x30 on a settings press.",
  "0xC0 with swing on, 0x00 with it off.",
  "Nibble-sum checksum of bytes 0 to 6.",
];

export function IrFrame() {
  const [mode, setMode] = useState(0);
  const [fan, setFan] = useState(1);
  const [temp, setTemp] = useState(24);
  const [swing, setSwing] = useState(false);
  const [power, setPower] = useState(false);
  const [sel, setSel] = useState(2);

  const f = frame(MODES[mode][1], FANS[fan][1], temp, swing, power);
  const b2 = f[2];
  const bit1 = (b2 >> 1) & 1;

  return (
    <div className="border border-rule bg-raised">
      <div className="grid gap-8 p-4 sm:p-6 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-10">
        <div className="grid min-w-0 content-start gap-5">
          <Group label="Mode">
            {MODES.map(([k], i) => (
              <Chip key={k} on={i === mode} onClick={() => setMode(i)}>
                {k}
              </Chip>
            ))}
          </Group>
          <Group label="Fan">
            {FANS.map(([k], i) => (
              <Chip key={k} on={i === fan} onClick={() => setFan(i)}>
                {k}
              </Chip>
            ))}
          </Group>
          <div>
            <label htmlFor="ir-temp" className="mb-2 block text-[0.85rem] font-[540]">
              Temperature, <span className="num">{temp}°C</span>
            </label>
            <input
              id="ir-temp"
              type="range"
              min={16}
              max={31}
              value={temp}
              onChange={(e) => {
                setTemp(Number(e.target.value));
                setSel(2);
              }}
              className="w-full accent-[var(--accent)]"
            />
            <div className="t-spec mt-1 flex justify-between text-[0.7rem] text-ink-3">
              <span>16</span>
              <span>31</span>
            </div>
          </div>
          <Group label="Flags">
            <Chip on={swing} onClick={() => setSwing((v) => !v)}>
              swing
            </Chip>
            <Chip on={power} onClick={() => setPower((v) => !v)}>
              power press
            </Chip>
          </Group>
        </div>

        <div className="min-w-0">
          <p className="mb-2 text-[0.85rem] font-[540]">The frame the blaster sends</p>
          <div className="scroll-x">
            <div className="flex min-w-max gap-1">
              {f.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSel(i)}
                  aria-pressed={i === sel}
                  aria-label={`Byte ${i}, 0x${hex(b)}`}
                  className={`w-[46px] border px-1 py-2 text-center transition-colors sm:w-[54px] ${
                    i === sel ? "border-ink bg-accent-wash" : "border-rule-strong bg-paper hover:border-ink"
                  }`}
                >
                  <span className="t-spec block text-[0.65rem] text-ink-3">{i}</span>
                  <span className="num mt-0.5 block font-mono text-[0.95rem] text-ink">{hex(b)}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-[0.9rem] text-ink-2" aria-live="polite">
            <span className="t-spec text-ink">byte {sel}</span> {MEANING[sel]}
          </p>

          <div className="mt-6 border-t border-rule pt-5">
            <p className="text-[0.85rem] font-[540]">Byte 2 in binary</p>
            <div className="mt-3 flex flex-wrap items-center gap-1">
              {b2
                .toString(2)
                .padStart(8, "0")
                .split("")
                .map((d, i) => {
                  const isBit1 = 7 - i === 1;
                  return (
                    <span
                      key={i}
                      className={`num inline-flex h-9 w-8 items-center justify-center border font-mono ${
                        isBit1 ? "border-ink bg-accent text-on-signal" : "border-rule-strong text-ink-2"
                      }`}
                    >
                      {d}
                    </span>
                  );
                })}
              <span className="t-spec ms-2 text-ink-2">
                = {b2} = {temp} × 2
              </span>
            </div>
            <p className="mt-4 max-w-[54ch] text-[0.95rem] leading-relaxed text-ink" aria-live="polite">
              Bit 1 reads <span className="num font-[600]">{bit1}</span>. Move the temperature one degree and it flips, every
              time.
            </p>
            <p className="mt-1.5 max-w-[54ch] text-[0.88rem] leading-relaxed text-ink-2">
              The first decoder, built from three captures, read that bit as the power state. Walking the temperature up
              read on, off, on, off, while the unit never changed power.
            </p>
            <p className="t-spec mt-4 text-[0.75rem] text-ink-2">
              checksum(bytes 0-6) = 0x{hex(f[7])} · checked against 36 of 36 captures
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.85rem] font-[540]">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`t-spec h-8 border px-2.5 text-[0.75rem] transition-colors ${
        on ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
