"use client";

import { useState } from "react";

/**
 * Tadiran / Gree-family IR frame builder.
 *
 * This is a faithful port of `encode_tadiran_state` and `tadiran_checksum`
 * from services/ir_protocol.py. Same byte layout, same nibble maps, same
 * checksum. The point of making it interactive is that the bug in the story
 * is only obvious when you can move the temperature and watch byte 2.
 *
 * Byte layout, validated against 36 checksum-valid captures taken off real
 * hardware on 2026-07-27:
 *   0  constant 0x01
 *   1  fan (high nibble) | mode (low nibble)
 *   2  temperature * 2
 *   3  unused
 *   4  unused
 *   5  0xc0 on a power press, 0x30 otherwise
 *   6  0xc0 swing on, 0x00 swing off
 *   7  nibble-sum checksum of bytes 0 to 6
 */

const MODES = [
  { key: "cool", nibble: 0x1 },
  { key: "dry", nibble: 0x2 },
  { key: "fan", nibble: 0x3 },
  { key: "heat", nibble: 0x4 },
  { key: "auto", nibble: 0x5 },
] as const;

const FANS = [
  { key: "low", nibble: 0x1 },
  { key: "medium", nibble: 0x2 },
  { key: "high", nibble: 0x3 },
  { key: "auto", nibble: 0x4 },
] as const;

const TEMP_MIN = 16;
const TEMP_MAX = 31;

/** sum of all nibbles of bytes 0..6, mod 256 */
function checksum(payload: number[]): number {
  return (
    payload
      .slice(0, 7)
      .reduce((acc, b) => acc + (b >> 4) + (b & 0x0f), 0) & 0xff
  );
}

function buildFrame(
  modeNibble: number,
  fanNibble: number,
  temp: number,
  swing: boolean,
  powerPress: boolean,
): number[] {
  const p = [0, 0, 0, 0, 0, 0, 0, 0];
  p[0] = 0x01;
  p[1] = (fanNibble << 4) | modeNibble;
  p[2] = temp * 2;
  p[5] = powerPress ? 0xc0 : 0x30;
  p[6] = swing ? 0xc0 : 0x00;
  p[7] = checksum(p);
  return p;
}

const hex = (b: number) => b.toString(16).padStart(2, "0").toUpperCase();
const bin = (b: number) => b.toString(2).padStart(8, "0");

const BYTE_MEANING: Record<number, string> = {
  0: "Constant header. 0x01 in every frame captured.",
  1: "Fan in the high nibble, mode in the low nibble.",
  2: "Temperature, doubled. This is the byte that caused the bug.",
  3: "Unused in every capture.",
  4: "Unused in every capture.",
  5: "0xC0 on a power press, 0x30 on a settings press.",
  6: "0xC0 when swing is on, 0x00 when it is off.",
  7: "Nibble-sum checksum of bytes 0 to 6.",
};

export function IrDecoder() {
  const [modeIdx, setModeIdx] = useState(0);
  const [fanIdx, setFanIdx] = useState(1);
  const [temp, setTemp] = useState(24);
  const [swing, setSwing] = useState(false);
  const [powerPress, setPowerPress] = useState(false);
  const [selected, setSelected] = useState(2);

  const frame = buildFrame(
    MODES[modeIdx].nibble,
    FANS[fanIdx].nibble,
    temp,
    swing,
    powerPress,
  );

  const byte2 = frame[2];
  const bit1 = (byte2 >> 1) & 1;

  return (
    <div className="border border-rule bg-raised">
      <div className="border-b border-rule px-5 py-3">
        <p className="kicker">Tadiran frame builder</p>
        <p className="mt-1 text-[0.8125rem] text-muted">
          A port of the real encoder. Move the temperature and watch bit 1.
        </p>
      </div>

      <div className="grid gap-8 p-5 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-10">
        {/* ------------------------------------------------ controls */}
        <div className="grid min-w-0 gap-6">
          <Control label="Mode">
            <div className="flex flex-wrap gap-1.5">
              {MODES.map((m, i) => (
                <Chip
                  key={m.key}
                  active={i === modeIdx}
                  onClick={() => setModeIdx(i)}
                >
                  {m.key}
                </Chip>
              ))}
            </div>
          </Control>

          <Control label="Fan">
            <div className="flex flex-wrap gap-1.5">
              {FANS.map((f, i) => (
                <Chip
                  key={f.key}
                  active={i === fanIdx}
                  onClick={() => setFanIdx(i)}
                >
                  {f.key}
                </Chip>
              ))}
            </div>
          </Control>

          <Control label={`Temperature, ${temp}°C`}>
            <input
              type="range"
              min={TEMP_MIN}
              max={TEMP_MAX}
              value={temp}
              onChange={(e) => {
                setTemp(Number(e.target.value));
                setSelected(2);
              }}
              aria-label="Target temperature in degrees Celsius"
              className="w-full accent-[var(--accent)]"
            />
            <div className="mt-1 flex justify-between font-mono text-[0.6875rem] text-faint">
              <span>{TEMP_MIN}</span>
              <span>{TEMP_MAX}</span>
            </div>
          </Control>

          <div className="flex flex-wrap gap-1.5">
            <Chip active={swing} onClick={() => setSwing((v) => !v)}>
              swing
            </Chip>
            <Chip active={powerPress} onClick={() => setPowerPress((v) => !v)}>
              power press
            </Chip>
          </div>
        </div>

        {/* --------------------------------------------------- frame */}
        <div className="min-w-0">
          <div className="scroll-x">
            <div className="flex min-w-max gap-1.5">
              {frame.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={i === selected}
                  aria-label={`Byte ${i}, value 0x${hex(b)}`}
                  className={`w-[52px] border px-1 py-2.5 text-center transition-colors ${
                    i === selected
                      ? "border-accent bg-accent-wash"
                      : "border-rule hover:border-rule-strong"
                  }`}
                >
                  <span className="block font-mono text-[0.625rem] text-faint">
                    {i}
                  </span>
                  <span className="num mt-1 block text-[1rem] text-ink">
                    {hex(b)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
            <span className="font-mono text-ink">byte {selected}</span>{" "}
            {BYTE_MEANING[selected]}
          </p>

          {/* Byte 2 in binary, with bit 1 called out. */}
          <div className="mt-6 border-t border-rule pt-5">
            <p className="kicker">Byte 2 in binary</p>
            <div className="mt-3 flex flex-wrap items-end gap-x-1 gap-y-2">
              {bin(byte2)
                .split("")
                .map((digit, i) => {
                  const bitIndex = 7 - i;
                  const isBit1 = bitIndex === 1;
                  return (
                    <span
                      key={i}
                      className={`num inline-flex h-9 w-8 items-center justify-center border text-[1rem] ${
                        isBit1
                          ? "border-accent bg-accent text-accent-ink"
                          : "border-rule text-muted"
                      }`}
                    >
                      {digit}
                    </span>
                  );
                })}
              <span className="ml-2 num text-[0.8125rem] text-faint">
                = {byte2} = {temp} &times; 2
              </span>
            </div>

            <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink">
              Bit 1 currently reads{" "}
              <span className="num text-accent">{bit1}</span>. Step the
              temperature by one degree and it flips, every single time, because
              the byte is the temperature doubled.
            </p>
            <p className="mt-2 max-w-[54ch] text-[0.875rem] leading-relaxed text-muted">
              The first decoder read that bit as the power state. It was reading
              the least significant bit of a doubled integer.
            </p>
          </div>

          <div className="mt-6 border-t border-rule pt-5">
            <p className="font-mono text-[0.75rem] text-muted">
              checksum(bytes 0 to 6) = 0x{hex(frame[7])}
              <span className="text-faint"> · verified against 36 of 36 captures</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Control({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 text-[0.8125rem] font-medium text-ink">{label}</p>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 font-mono text-[0.75rem] transition-colors active:scale-[0.97] ${
        active
          ? "bg-ink text-paper"
          : "border border-rule-strong text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
