// One fictional day with Jeff. Every person, address and amount is invented.

export type Src = "Calendar" | "Gmail" | "WhatsApp" | "Transcript" | "Brain" | "Home" | "Bank feed";

export type Body =
  | { kind: "brief"; rows: { text: string; src: Src }[] }
  | { kind: "reply"; from: string; inbound: string; checked: string; draft: string }
  | { kind: "prebrief"; rows: { text: string; src: Src }[] }
  | { kind: "errand"; ask: string; steps: { text: string; pause?: boolean }[] }
  | { kind: "code"; ask: string; steps: string[]; pr: { n: number; title: string; add: number; del: number } }
  | { kind: "money"; amount: string; note: string; draft: string };

export interface Moment {
  id: string;
  time: string;
  label: string;
  title: string;
  body: Body;
  /** Present when the moment ends in something that reaches a person. */
  approve?: { verb: string; done: string };
}

export const DAY: Moment[] = [
  {
    id: "brief",
    time: "08:00",
    label: "Morning brief",
    title: "Three things today.",
    body: {
      kind: "brief",
      rows: [
        { text: "The dentist moved to Thursday, 16:00. Your calendar already shows it.", src: "Calendar" },
        { text: "Omar's quote for 40 sensor kits is waiting for your yes.", src: "Gmail" },
        { text: "The water heater faulted at 06:12. Sam usually answers within the hour.", src: "Home" },
      ],
    },
  },
  {
    id: "reply",
    time: "09:12",
    label: "WhatsApp",
    title: "Noa asked about Friday.",
    body: {
      kind: "reply",
      from: "Noa",
      inbound: "Still on for Friday? Can we push to 20:30?",
      checked: "Friday is free after 19:00",
      draft: "20:30 works. See you there!",
    },
    approve: { verb: "send on WhatsApp", done: "Sent to Noa" },
  },
  {
    id: "prebrief",
    time: "10:40",
    label: "Pre-brief",
    title: "Design review with Dana in 20 minutes.",
    body: {
      kind: "prebrief",
      rows: [
        { text: "Last time she asked for the pricing page copy. You said Monday.", src: "Transcript" },
        { text: "Two of her comments on the draft are still unanswered.", src: "Gmail" },
        { text: "Still open: launch on Tuesday or Thursday.", src: "Brain" },
      ],
    },
  },
  {
    id: "errand",
    time: "13:05",
    label: "Errand",
    title: "Returning the desk lamp.",
    body: {
      kind: "errand",
      ask: "Return the desk lamp, it flickers.",
      steps: [
        { text: "Signed in with the saved login" },
        { text: "Opened the order, chose Faulty item" },
        { text: "Paused for the SMS code. You typed it in.", pause: true },
        { text: "Courier pickup Wed 2 Dec, 09:00-13:00" },
      ],
    },
    approve: { verb: "submit the return", done: "Return booked" },
  },
  {
    id: "code",
    time: "16:20",
    label: "Code job",
    title: "The studio site's CI is green again.",
    body: {
      kind: "code",
      ask: "Fix the CI on studio-site.",
      steps: ["Cloned the repo on the home box", "2 tests failing: a date format", "Patched it, all tests pass", "Pushed a branch, opened a PR"],
      pr: { n: 42, title: "Fix date format in footer", add: 6, del: 2 },
    },
  },
  {
    id: "money",
    time: "18:00",
    label: "Money",
    title: "Charged twice on the 3rd.",
    body: {
      kind: "money",
      amount: "2 × 39.90",
      note: "Streaming service, same day, same amount",
      draft: "Hi, my card was charged twice on the 3rd. Please refund the duplicate.",
    },
    approve: { verb: "send the refund request", done: "Refund request sent" },
  },
];
