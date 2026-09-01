/**
 * Jeff's run loop and where the gate sits in it.
 *
 * Drawn rather than screenshotted because the thing worth seeing is the
 * control flow, and no screenshot of a running agent shows control flow.
 * Colours come from theme tokens so it works in both modes.
 */
export function JeffLoop() {
  return (
    <figure>
      <div className="scroll-x border border-rule bg-raised p-5">
        <svg
          viewBox="0 0 860 330"
          role="img"
          aria-label="Jeff's run loop. A cron scheduler starts a loop, which pulls the brain vault and runs the agent. The agent calls tools through a gate. Tier A1 and A2 tools execute and their results return to the agent. Tier A3 tools are drafted into an approvals queue, where a human tap is required before the action is enacted."
          className="min-w-[760px]"
        >
          <defs>
            <marker
              id="jarrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-faint)" />
            </marker>
          </defs>

          <g
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="11"
            fill="var(--ink)"
          >
            {/* row 1: the loop */}
            <Box x={10} y={20} w={130} h={46} label="scheduler.py" sub="3 cron loops" />
            <Line x1={140} y1={43} x2={186} y2={43} />
            <Box x={186} y={20} w={130} h={46} label="brain.pull()" sub="git, onto /data" />
            <Line x1={316} y1={43} x2={362} y2={43} />
            <Box
              x={362}
              y={20}
              w={150}
              h={46}
              label="jeff_agent.run()"
              sub="Claude, tool use"
              strong
            />

            {/* down into the gate */}
            <Line x1={437} y1={66} x2={437} y2={104} />

            {/* the gate */}
            <rect
              x={330}
              y={104}
              width={214}
              height={46}
              fill="color-mix(in srgb, var(--accent) var(--wash-strength), transparent)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <text x={437} y={124} textAnchor="middle" fontSize="12" fill="var(--ink)">
              _gate(name, tier, fn)
            </text>
            <text
              x={437}
              y={139}
              textAnchor="middle"
              fontSize="10"
              fill="var(--ink-muted)"
            >
              wraps every one of 47 tools
            </text>

            {/* split */}
            <Line x1={380} y1={150} x2={380} y2={188} />
            <Line x1={494} y1={150} x2={494} y2={188} />

            {/* left branch: executes */}
            <Box
              x={196}
              y={188}
              w={190}
              h={50}
              label="A1 · A2 → fn(args)"
              sub="40 tools. Runs."
            />
            {/* result back up to the agent */}
            <path
              d="M 196 213 L 150 213 L 150 43 L 186 43"
              fill="none"
              stroke="var(--ink-faint)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x={112} y={130} fontSize="10" fill="var(--ink-faint)">
              result
            </text>

            {/* right branch: drafted */}
            <Box
              x={430}
              y={188}
              w={190}
              h={50}
              label="A3 → DRAFTED"
              sub="7 tools. Never runs here."
              accent
            />
            <Line x1={620} y1={213} x2={664} y2={213} />
            <Box x={664} y={188} w={186} h={50} label="approvals.json" sub="humanised + enact" />

            {/* the tap */}
            <Line x1={757} y1={238} x2={757} y2={274} />
            <Box x={664} y={274} w={186} h={44} label="one tap at /approvals" sub="then it executes" strong />
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-faint">
        The dashed line is the only path back into the model. An A3 tool returns
        a string saying it was drafted, so the agent knows the outcome and keeps
        working, but the callable behind it was never invoked.
      </figcaption>
    </figure>
  );
}

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  strong = false,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  strong?: boolean;
  accent?: boolean;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={accent ? "color-mix(in srgb, var(--accent) var(--wash-strength), transparent)" : "var(--band)"}
        stroke={accent ? "var(--accent)" : "var(--rule-strong)"}
        strokeWidth={strong || accent ? 1.5 : 1}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 2 : h / 2 + 4)}
        textAnchor="middle"
        fontSize="11.5"
        fill="var(--ink)"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fontSize="10"
          fill="var(--ink-muted)"
        >
          {sub}
        </text>
      )}
    </>
  );
}

function Line({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="var(--ink-faint)"
      strokeWidth="1"
      markerEnd="url(#jarrow)"
    />
  );
}
