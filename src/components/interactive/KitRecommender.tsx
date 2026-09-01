"use client";

import { useState } from "react";

/**
 * A reduced port of the Define Your Home pack engine.
 *
 * Real prices, real pack contents, real rules. Simplified in one way, stated
 * on the page: the shipped engine reads pack contents from the site catalogue
 * and counts each device type separately, where this counts rooms. The
 * behaviour worth showing survives the simplification, which is that a pack is
 * only recommended once it is mostly used, and a pack that falls one item short
 * becomes a note rather than a sale.
 */

interface Room {
  id: string;
  label: string;
  /** does this room want a presence sensor */
  presence: boolean;
  /** replaceable bulbs, so the lighting pack applies */
  bulbs: number;
  /** plug-driven appliances */
  plugs: number;
  /** wants climate sensing */
  climate: boolean;
  /** door or window worth reporting */
  opening: boolean;
}

const ROOMS: Room[] = [
  { id: "living", label: "Living room", presence: true, bulbs: 2, plugs: 1, climate: true, opening: false },
  { id: "bedroom", label: "Bedroom", presence: true, bulbs: 2, plugs: 0, climate: true, opening: false },
  { id: "kids", label: "Kids' room", presence: true, bulbs: 1, plugs: 0, climate: true, opening: false },
  { id: "kitchen", label: "Kitchen", presence: false, bulbs: 1, plugs: 2, climate: false, opening: false },
  { id: "bathroom", label: "Bathroom", presence: true, bulbs: 1, plugs: 0, climate: false, opening: true },
  { id: "office", label: "Office", presence: true, bulbs: 1, plugs: 1, climate: true, opening: false },
  { id: "entrance", label: "Entrance", presence: false, bulbs: 1, plugs: 0, climate: false, opening: true },
];

const PACKS = {
  lighting: { label: "Lighting", price: 349, holds: 5, unit: "smart bulbs" },
  extraRoom: { label: "Extra room", price: 799, holds: 1, unit: "presence rooms" },
  plugs: { label: "Plugs", price: 249, holds: 3, unit: "smart plugs" },
  climate: { label: "Climate", price: 449, holds: 3, unit: "climate sensors" },
  security: { label: "Security", price: 599, holds: 5, unit: "door and window sensors" },
};

const STARTER = { label: "Ziggy Starter", price: 2290 };

/** A pack is recommended once at least two thirds of it would be used. */
const THRESHOLD = 2 / 3;

interface Line {
  label: string;
  price: number;
  detail: string;
}

function recommend(selected: Room[]) {
  const lines: Line[] = [{ label: STARTER.label, price: STARTER.price, detail: "The hub, the bridge, a presence sensor and lighting for the first room" }];
  const nearly: string[] = [];
  const limits: string[] = [];

  // The starter covers one presence room; every additional one needs a pack.
  const presenceRooms = selected.filter((r) => r.presence).length;
  const extraRooms = Math.max(0, presenceRooms - 1);
  if (extraRooms > 0) {
    lines.push({
      label: `${PACKS.extraRoom.label} ×${extraRooms}`,
      price: PACKS.extraRoom.price * extraRooms,
      detail: `${extraRooms} more ${extraRooms === 1 ? "room that" : "rooms that"} should notice you`,
    });
  }

  const consider = (
    key: keyof typeof PACKS,
    used: number,
  ) => {
    const pack = PACKS[key];
    if (used === 0) return;
    if (used >= pack.holds * THRESHOLD) {
      lines.push({
        label: pack.label,
        price: pack.price,
        detail: `${used} of ${pack.holds} ${pack.unit} used`,
      });
    } else if (used >= pack.holds * THRESHOLD - 1) {
      nearly.push(
        `${pack.label} would cover ${used} of ${pack.holds} ${pack.unit}. One more and it earns its place.`,
      );
    }
  };

  // The starter already lights the first room, so discount one room's bulbs.
  const bulbs = Math.max(
    0,
    selected.reduce((n, r) => n + r.bulbs, 0) - (selected[0]?.bulbs ?? 0),
  );
  consider("lighting", bulbs);
  consider("plugs", selected.reduce((n, r) => n + r.plugs, 0));
  consider("climate", selected.filter((r) => r.climate).length);
  consider("security", selected.filter((r) => r.opening).length);

  if (selected.filter((r) => r.climate).length > 1) {
    limits.push(
      "More than one air conditioner driven by infrared. Ziggy can send to each, but it cannot read back the state of a unit that has no network interface.",
    );
  }

  const total = lines.reduce((n, l) => n + l.price, 0);
  return { lines, nearly, limits, total };
}

const shekel = (n: number) => `₪${n.toLocaleString("en-US")}`;

export function KitRecommender() {
  const [picked, setPicked] = useState<string[]>(["living", "bedroom"]);

  const selected = ROOMS.filter((r) => picked.includes(r.id));
  const { lines, nearly, limits, total } = recommend(selected);

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="border border-rule bg-raised">
      <div className="border-b border-rule px-5 py-3">
        <p className="kicker">The pack engine, reduced</p>
        <p className="mt-1 text-[0.8125rem] text-muted">
          Pick rooms. Watch what it refuses to sell you.
        </p>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          {ROOMS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => toggle(r.id)}
              aria-pressed={picked.includes(r.id)}
              className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] transition-colors active:scale-[0.97] ${
                picked.includes(r.id)
                  ? "bg-ink text-paper"
                  : "border border-rule-strong text-muted hover:text-ink"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {selected.length === 0 ? (
          <p className="py-12 text-center text-[0.875rem] text-faint">
            No rooms yet. Pick one to see a recommendation.
          </p>
        ) : (
          <>
            <ul className="mt-7 grid gap-4">
              {lines.map((l) => (
                <li
                  key={l.label}
                  className="flex items-baseline justify-between gap-4 border-t border-rule pt-4"
                >
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink">
                      {l.label}
                    </p>
                    <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-muted">
                      {l.detail}
                    </p>
                  </div>
                  <span className="num shrink-0 text-[0.9375rem] text-ink">
                    {shekel(l.price)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-baseline justify-between border-t-2 border-ink pt-4">
              <span className="text-[0.9375rem] font-medium text-ink">
                Total, VAT included
              </span>
              <span className="num text-[1.375rem] text-ink">
                {shekel(total)}
              </span>
            </div>
            <p className="mt-2 text-[0.8125rem] text-faint">
              Plus ₪49 a month, shown separately, never folded into the headline.
            </p>

            {nearly.length > 0 && (
              <div className="mt-6 border-l-2 border-accent bg-accent-wash px-4 py-3">
                <p className="kicker">Nearly covered</p>
                <ul className="mt-2 grid gap-1.5">
                  {nearly.map((n) => (
                    <li
                      key={n}
                      className="text-[0.875rem] leading-relaxed text-ink"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {limits.length > 0 && (
              <div className="mt-4 border-l-2 border-rule-strong bg-band px-4 py-3">
                <p className="kicker">What it will not do</p>
                <ul className="mt-2 grid gap-1.5">
                  {limits.map((l) => (
                    <li
                      key={l}
                      className="text-[0.875rem] leading-relaxed text-muted"
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
