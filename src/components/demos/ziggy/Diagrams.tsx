/**
 * Line drawings in rule/ink colours. Server components, no state.
 * Every part named here is an off-the-shelf product: no custom enclosure, no PCB.
 */

const ink = "var(--ink)";
const ink2 = "var(--ink-2)";
const rule = "var(--rule-strong)";
const accent = "var(--accent)";

function Num({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g>
      <rect x={x - 11} y={y - 9} width={22} height={18} fill={ink} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontFamily="var(--font-mono)" fill="var(--paper)">
        {n}
      </text>
    </g>
  );
}

const T = ({ x, y, children, size = 12, fill = ink2, anchor = "start", mono = true, weight = 400 }: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; mono?: boolean; weight?: number }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight} fontFamily={mono ? "var(--font-mono)" : "var(--font-sans)"}>
    {children}
  </text>
);

/** The matched set, drawn as a schematic. */
export function KitSchematic() {
  const sensors: { x: number; y: number; w: number; h: number; label: string; round?: boolean }[] = [
    { x: 600, y: 54, w: 34, h: 34, label: "Temp" },
    { x: 660, y: 50, w: 16, h: 42, label: "Door" },
    { x: 680, y: 50, w: 9, h: 42, label: "" },
    { x: 600, y: 140, w: 34, h: 34, label: "Motion", round: true },
    { x: 660, y: 140, w: 34, h: 34, label: "mmWave" },
    { x: 600, y: 232, w: 30, h: 30, label: "Bulb", round: true },
    { x: 646, y: 232, w: 30, h: 30, label: "", round: true },
    { x: 692, y: 232, w: 30, h: 30, label: "", round: true },
    { x: 610, y: 318, w: 40, h: 40, label: "Plug" },
  ];
  const mesh = (x: number, y: number) => `M546 205 C 575 205, ${x - 30} ${y}, ${x} ${y}`;
  return (
    <svg viewBox="0 0 760 420" role="img" aria-labelledby="kit-t" className="mx-auto block h-auto w-full max-w-[860px] min-w-[640px]">
      <title id="kit-t">
        The kit as a schematic: a mini PC with a Zigbee coordinator and an optional Thread radio on USB, a Wi-Fi IR blaster
        aimed at the home&apos;s existing air conditioner, and Zigbee sensors, bulbs and a plug joined to the coordinator.
      </title>
      {/* AC */}
      <rect x={28} y={36} width={190} height={46} fill="none" stroke={rule} strokeDasharray="4 4" />
      <T x={40} y={56} fill={ink}>
        Your existing AC
      </T>
      <T x={40} y={72} size={10.5}>
        and TV. Not part of the kit.
      </T>
      {/* IR beam */}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={118 + i * 8} y1={286} x2={96 + i * 22} y2={84} stroke={accent} strokeWidth={1.5} strokeDasharray="2 5" />
      ))}
      <T x={36} y={196} size={10.5} fill={ink}>
        infrared
      </T>
      {/* IR blaster */}
      <circle cx={130} cy={318} r={34} fill="var(--raised)" stroke={ink} strokeWidth={1.5} />
      <circle cx={130} cy={318} r={4} fill={ink} />
      <Num x={130} y={372} n="04" />
      <path d="M166 312 C 200 300, 220 270, 262 262" fill="none" stroke={ink2} strokeDasharray="5 4" />
      <T x={182} y={318} size={10.5}>
        Wi-Fi
      </T>
      {/* Brain */}
      <rect x={262} y={150} width={220} height={124} fill="var(--raised)" stroke={ink} strokeWidth={1.5} />
      <rect x={276} y={164} width={192} height={96} fill="none" stroke={rule} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={300 + i * 24} y1={244} x2={312 + i * 24} y2={244} stroke={rule} strokeWidth={2} />
      ))}
      <T x={290} y={190} fill={ink} size={13} weight={500}>
        Mini PC hub
      </T>
      <T x={290} y={208} size={10.5}>
        Beelink S12 Pro
      </T>
      <T x={290} y={224} size={10.5}>
        Ubuntu 24.04 · Docker
      </T>
      <Num x={372} y={296} n="01" />
      {/* USB radios */}
      <rect x={482} y={190} width={64} height={24} fill="var(--raised)" stroke={ink} strokeWidth={1.5} />
      <line x1={546} y1={196} x2={566} y2={150} stroke={ink} strokeWidth={1.5} />
      <Num x={514} y={174} n="02" />
      <rect x={482} y={232} width={64} height={24} fill="none" stroke={ink2} strokeDasharray="4 3" />
      <Num x={514} y={276} n="03" />
      <T x={514} y={300} size={10.5} anchor="middle">
        Thread, optional
      </T>
      {/* Zigbee mesh */}
      {sensors
        .filter((s) => s.label)
        .map((s) => (
          <path key={s.label} d={mesh(s.x, s.y + s.h / 2)} fill="none" stroke={accent} strokeWidth={1.25} opacity={0.9} />
        ))}
      <T x={476} y={140} size={10.5} fill={ink}>
        Zigbee
      </T>
      {sensors.map((s, i) =>
        s.round ? (
          <circle key={i} cx={s.x + s.w / 2} cy={s.y + s.h / 2} r={s.w / 2} fill="var(--raised)" stroke={ink} strokeWidth={1.25} />
        ) : (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} fill="var(--raised)" stroke={ink} strokeWidth={1.25} />
        ),
      )}
      {sensors
        .filter((s) => s.label)
        .map((s) => (
          <T key={s.label} x={s.x} y={s.y + s.h + 14} size={10}>
            {s.label}
          </T>
        ))}
      <Num x={742} y={112} n="05" />
      <Num x={742} y={300} n="06" />
    </svg>
  );
}

function Box({ x, y, w, h, title, lines, strong = false, dashed = false }: { x: number; y: number; w: number; h: number; title: string; lines?: string[]; strong?: boolean; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={strong ? "var(--raised)" : "none"} stroke={strong ? ink : rule} strokeWidth={strong ? 1.5 : 1} strokeDasharray={dashed ? "4 4" : undefined} />
      <T x={x + 12} y={y + 20} fill={ink} size={12} weight={500}>
        {title}
      </T>
      {lines?.map((l, i) => (
        <T key={l} x={x + 12} y={y + 38 + i * 15} size={10.5}>
          {l}
        </T>
      ))}
    </g>
  );
}

function Arrow({ d, label, lx, ly, accentLine = false, anchor = "start" }: { d: string; label?: string; lx?: number; ly?: number; accentLine?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <g>
      <path d={d} fill="none" stroke={accentLine ? accent : ink2} strokeWidth={accentLine ? 2 : 1.25} markerEnd={accentLine ? "url(#ah-a)" : "url(#ah)"} />
      {label && lx !== undefined && ly !== undefined && (
        <T x={lx} y={ly} size={10.5} fill={ink} anchor={anchor}>
          {label}
        </T>
      )}
    </g>
  );
}

/** Hub, relay, release tags and clients. */
export function Architecture() {
  return (
    <svg viewBox="0 0 1040 520" role="img" aria-labelledby="arch-t" className="block h-auto w-full min-w-[820px]">
      <title id="arch-t">
        Architecture: in the apartment, a mini-PC hub runs Ziggy, Home Assistant, Zigbee2MQTT and Mosquitto in Docker,
        with host timers for updates and guards. It pulls release tags from GitHub, posts health to a relay on Fly.io that
        also proxies the language model, and serves the app to phones and a wall tablet over the LAN or a per-home tunnel.
      </title>
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={ink2} />
        </marker>
        <marker id="ah-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={accent} />
        </marker>
      </defs>

      {/* Apartment */}
      <rect x={10} y={10} width={500} height={500} fill="none" stroke={ink} strokeWidth={1.5} />
      <T x={26} y={36} fill={ink} size={12} weight={500}>
        IN THE APARTMENT
      </T>
      <T x={26} y={52} size={10.5}>
        Keeps working when the internet doesn&apos;t
      </T>

      <rect x={30} y={70} width={460} height={290} fill="none" stroke={rule} />
      <T x={44} y={92} fill={ink} size={12} weight={500}>
        Hub · Beelink S12 Pro · Docker Compose
      </T>
      <Box x={44} y={106} w={210} h={84} title="ziggy" lines={["FastAPI :8001 + the React app", "agent, occupancy, devices", "53 routers · 165 services"]} strong />
      <Box x={266} y={106} w={210} h={84} title="homeassistant" lines={["the hidden engine", "native automations", "never shown to the family"]} />
      <Box x={44} y={200} w={210} h={56} title="zigbee2mqtt" lines={["Zigbee devices"]} />
      <Box x={266} y={200} w={210} h={56} title="mosquitto" lines={["MQTT bus"]} />
      <Box x={44} y={266} w={432} h={80} title="host systemd" lines={["OTA timer · disk guard · network guard", "Cloudflare tunnel · support SSH", "matter-server + OTBR on an optional profile"]} dashed />

      <Box x={30} y={378} w={142} h={56} title="Zigbee radio" lines={["sensors, bulbs, plug"]} />
      <Box x={189} y={378} w={142} h={56} title="Thread radio" lines={["Matter, optional"]} dashed />
      <Box x={348} y={378} w={142} h={56} title="IR blaster" lines={["AC and TV codes"]} />
      <T x={30} y={470} size={10.5}>
        Device control, automations, schedules and IR run locally.
      </T>
      <T x={30} y={486} size={10.5}>
        Only conversation needs the cloud model.
      </T>

      {/* Relay */}
      <Box x={640} y={150} w={390} h={130} title="Relay · Fly.io · FastAPI + SQLite" lines={["LLM proxy by purpose: chat, intent, design, vision, STT", "hubs never hold the model key", "provisioning · subscription gate", "fleet health judge · remediator · audit log"]} strong />

      {/* GitHub */}
      <Box x={640} y={20} w={390} h={86} title="GitHub · release-* tags" lines={["canary cohort follows main", "production follows the newest release tag", "72 release tags so far"]} />

      {/* Clients */}
      <Box x={640} y={360} w={390} h={86} title="Phones and the wall" lines={["iOS and Android (Capacitor), PWA, wall tablet", "one React app, Hebrew and English", "over the LAN or a per-home Cloudflare tunnel"]} />

      {/* Arrows */}
      <Arrow d="M640 64 C 580 64, 560 160, 492 172" label="pulled every 2 min" lx={575} ly={52} accentLine anchor="middle" />
      <Arrow d="M512 226 L 638 226" label="fleet health" lx={575} ly={218} anchor="middle" />
      <Arrow d="M638 258 L 512 258" label="model replies" lx={575} ly={276} anchor="middle" />
      <Arrow d="M640 400 C 580 400, 560 330, 512 322" label="app + control" lx={575} ly={428} anchor="middle" />
    </svg>
  );
}
