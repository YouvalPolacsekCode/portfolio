/**
 * A fictional shell for the mirror demo. Nothing runs: a few commands are
 * answered from canned output for a demo project. The real product attaches
 * a node-pty to `tmux -L macterm attach -t =<name>` on the Mac.
 */
export const PROMPT = "orbit-api % ";
export const PHONE_COLS = 34;
export const MAC_COLS = 62;

export type Result = { out: string[] } | { clear: true } | { tick: true };

const CANNED: Record<string, string[]> = {
  ls: ["README.md  package.json  src  test"],
  "ls src": ["index.js  stats.js"],
  pwd: ["/Users/demo/orbit-api"],
  whoami: ["demo"],
  hostname: ["studio-mac"],
  "git status": ["On branch main", "nothing to commit, working tree clean"],
  "git log --oneline": ["4be21c0 mean of nothing is zero", "9a07f3e add mean of a list", "1d5c8aa sum of nothing is zero", "70e3b19 first commit"],
  "npm test": [
    "> orbit-api@1.0.0 test",
    "> node --test",
    "",
    "✔ sum adds numbers (0.53ms)",
    "✔ sum of nothing is zero (0.04ms)",
    "✔ mean of a list (0.04ms)",
    "✔ mean of nothing is zero (0.03ms)",
    "ℹ tests 4",
    "ℹ pass 4",
    "ℹ fail 0",
  ],
  claude: ["(demo) Claude Code would start here, in a real PTY.", "Nothing runs on this page."],
  help: ["demo commands: ls, ls src, git status,", "git log --oneline, npm test, tick,", "pwd, whoami, clear"],
};

export function run(raw: string): Result {
  const cmd = raw.trim().replace(/\s+/g, " ");
  if (!cmd) return { out: [] };
  if (cmd === "clear") return { clear: true };
  if (cmd === "tick") return { tick: true };
  const hit = CANNED[cmd];
  if (hit) return { out: hit };
  return { out: [`zsh: command not found: ${cmd.split(" ")[0]}`, "try: help"] };
}

/** Split logical lines into rows of `cols` characters, as a terminal wraps them. */
export function wrap(lines: string[], cols: number): string[] {
  const rows: string[] = [];
  for (const l of lines) {
    const chars = Array.from(l);
    if (!chars.length) rows.push("");
    for (let i = 0; i < chars.length; i += cols) rows.push(chars.slice(i, i + cols).join(""));
  }
  return rows;
}
