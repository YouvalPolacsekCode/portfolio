/**
 * A scripted day for a disposable test being on the cycle engine, written
 * for the portfolio. Capability ids are real (CAPABILITIES.md); the times,
 * words and prices are fictional. The scripted fixture mind costs nothing:
 * the prices show how a live mind would be reserved and settled.
 */
export type Plan = { cart: boolean; gate: "none" | "preview" | "built"; pin: boolean; resting: boolean; at: [number, number] };

export type Moment = {
  id: string;
  time: string;
  label: string;
  capability: string;
  /** Written by the platform from state read back after the action. */
  fact: string;
  /** Text the mind wrote. Never a verified fact. */
  words: string;
  /** Maximum reserved before the call, and what it settled at. USD, fictional. */
  max: number;
  cost: number;
  plan: Plan;
};

export const SHARE = 3.2; // today's even share of what is left this month, fictional

export const DAY: Moment[] = [
  {
    id: "wake",
    time: "06:12",
    label: "Woke",
    capability: "waking",
    fact: "Woke because something changed near the body: first light.",
    words: "It is light. The cart is where I left it.",
    max: 0.42,
    cost: 0.07,
    plan: { cart: true, gate: "none", pin: false, resting: false, at: [60, 164] },
  },
  {
    id: "goal",
    time: "06:14",
    label: "Set a goal",
    capability: "goal.create",
    fact: "Goal recorded, in its own words. Nothing suggested it.",
    words: "A gate in the wall, so the path can go through.",
    max: 0.38,
    cost: 0.05,
    plan: { cart: true, gate: "none", pin: false, resting: false, at: [60, 164] },
  },
  {
    id: "dry",
    time: "06:20",
    label: "Tried a blueprint",
    capability: "blueprint.dry_run",
    fact: "Dry run measured. The gate does not exist in the world yet.",
    words: "Two posts and a frame. It should clear the cart.",
    max: 0.45,
    cost: 0.09,
    plan: { cart: true, gate: "preview", pin: false, resting: false, at: [96, 150] },
  },
  {
    id: "build",
    time: "06:31",
    label: "Built it",
    capability: "blueprint.instantiate",
    fact: "Built in three stages. Overlap with the wall: 2 cm, reported and allowed.",
    words: "It stands. It touches the wall a little.",
    max: 0.52,
    cost: 0.11,
    plan: { cart: true, gate: "built", pin: false, resting: false, at: [96, 150] },
  },
  {
    id: "memory",
    time: "06:40",
    label: "Kept a memory",
    capability: "memory.record",
    fact: "Memory stored at this place, with where it came from.",
    words: "The gate opens toward the open side.",
    max: 0.36,
    cost: 0.04,
    plan: { cart: true, gate: "built", pin: true, resting: false, at: [96, 150] },
  },
  {
    id: "rest",
    time: "06:42",
    label: "Rested",
    capability: "rest.begin",
    fact: "Resting for as long as it asked. Nothing wakes it early but a change.",
    words: "Enough for now.",
    max: 0.3,
    cost: 0.03,
    plan: { cart: true, gate: "built", pin: true, resting: true, at: [96, 150] },
  },
];
