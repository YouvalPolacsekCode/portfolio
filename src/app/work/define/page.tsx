import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen, Shot } from "@/components/media/Media";
import { Loop } from "@/components/media/Loop";
import { Wrap, Caption, SpecGrid } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { bySlug } from "@/lib/work";
import { Playground } from "@/components/demos/define/Playground";

const p = bySlug("define");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const EVOLUTION = [
  {
    v: "v1",
    date: "30 Aug 2026",
    k: "define/evolution/v1-isometric-blocks-he",
    alt: "Version 1: rooms as floating isometric tiles, matched to a library of AI renders, Hebrew interface",
    title: "Matched renders",
    body: "Isometric floating tiles. Each home was matched to the nearest of 59 pre-rendered compositions. Pretty, but only as varied as the library.",
  },
  {
    v: "v2",
    date: "31 Aug - 2 Sep",
    k: "define/evolution/v2-puzzle-full-he",
    alt: "Version 2: one top-down master render of an apartment with rooms revealed as cut-out pieces, Hebrew interface",
    title: "The puzzle",
    body: "One master render, cut by hand into polygon pieces. Adding a room reveals its piece, so any combination of rooms looks right.",
  },
  {
    v: "v3",
    date: "4 - 7 Sep",
    k: "define/screens/en-desktop-10-hub-full",
    alt: "Version 3: the apartment assembled in real-time 3D with furniture, eleven rooms and a balcony",
    title: "Real-time 3D",
    body: "The plan rebuilt as geometry from the same cut lines. Rooms materialise in place, then you walk through them at eye level.",
  },
];

const TIERS = [
  ["WebGL available", "The real-time 3D home and the walk-through."],
  ["No WebGL", "The 2D puzzle: one master render, rooms revealed as alpha-cut pieces."],
  ["Before pieces existed", "A library of 59 renders, matched to the nearest composition."],
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <Screen
              video="define/video/define-assemble"
              poster="/media/define/video/define-assemble-poster.webp"
              alt="Six rooms added and configured one by one while the apartment assembles in 3D, at three times speed"
              ratio="1280/800"
            />
            <Caption>Six rooms added and configured while the home assembles. Recorded at 3× speed.</Caption>
          </figure>
        }
      />

      {/* 1. Problem */}
      <Chapter
        title="A buying guide that feels like your home, and refuses to upsell."
        aside={
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
            <figure>
              <Phone k="define/screens/en-mobile-08-config-top" alt="Define Your Home on a phone: room questions in a bottom sheet over the 3D room" />
              <Caption className="text-center">Plain questions per room.</Caption>
            </figure>
            <figure className="mt-14">
              <Phone k="define/screens/he-mobile-07-hub-top" alt="The Hebrew interface on a phone: the 3D home on top, research chips below, mirrored right to left" />
              <Caption className="text-center">The same flow in Hebrew, mirrored.</Caption>
            </figure>
          </div>
        }
      >
        <p>
          People shopping for a smart home don&apos;t know which hardware they need. Buying guides are sales funnels, and
          configurators feel like tax forms.
        </p>
        <p>
          Ziggy sells one Starter kit and whole add-on packs. Define Your Home maps &quot;my three-room rental, the lights get left
          on&quot; to a specific kit and price without showing a protocol or a part number. You mark your rooms, answer plain
          questions (should this room feel you, what lighting is here, is there an AC), and the home builds itself in 3D as you
          go.
        </p>
        <p>
          The recommendation has to be defensible. It never invents a product, it says why each pack is there, and it says
          plainly what Ziggy can&apos;t do yet.
        </p>
      </Chapter>

      {/* 2. Evolution */}
      <section aria-labelledby="evo-h" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="evo-h" className="t-h2 max-w-[20ch] lg:col-span-6">
              Three architectures in eight days, one engine underneath.
            </h2>
            <p className="max-w-[56ch] text-ink-2 lg:col-span-5 lg:col-start-8">
              The rendering was thrown away twice. The recommendation engine and its tests stayed the same through all three,
              which is what made it safe to throw the rest away.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-3">
            {EVOLUTION.map((e, i) => (
              <Reveal as="li" key={e.v} delay={i * 0.04} className="flex flex-col bg-paper">
                <div className="overflow-hidden border-b border-rule">
                  <Shot
                    k={e.k}
                    alt={e.alt}
                    sizes="(min-width:768px) 32vw, 100vw"
                    className="aspect-[4/3]"
                    position={e.v === "v1" ? "45% 55%" : e.v === "v2" ? "30% 50%" : "70% 55%"}
                  />
                </div>
                <div className="p-5 md:p-6">
                  <p className="t-spec text-ink-2">
                    <span className="me-2 inline-block bg-accent px-1.5 text-on-signal">{e.v}</span>
                    {e.date}
                  </p>
                  <h3 className="t-h3 mt-3">{e.title}</h3>
                  <p className="mt-2 text-ink-2">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Caption>Real captures from each version. The prices in the v2 capture predate the current catalogue.</Caption>
        </Wrap>
      </section>

      {/* 3. The 3D stage */}
      <section aria-labelledby="walk-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="walk-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Then you walk through it, and it wakes up.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                At the end you go inside at eye level, in evening light. A guided tour moves door to door and never through a
                wall; free roam has collision against walls and furniture. As you enter a room, Ziggy&apos;s events fire as
                toasts: the kitchen lights come on because someone came in, the bedroom AC starts.
              </p>
              <p>
                One canvas, one camera that only tweens between named framings. An image-based studio environment, one warm
                key light with soft shadows, a cool fill, ambient occlusion, bloom and sun patches under the windows. Oak grain,
                plaster, cloth and tile grout are generated procedurally.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-12" delay={0.05}>
            <figure className="frame overflow-hidden">
              <div className="relative aspect-[1108/800] sm:aspect-[16/9]">
                <Loop
                  src="define/video/define-walk"
                  poster="/media/define/video/define-walk-poster.webp"
                  label="An eye-level guided walk from the kitchen through the corridor into the bedroom, with Ziggy event toasts"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </figure>
            <Caption>The guided tour at real speed: kitchen, corridor, bedroom.</Caption>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <figure>
              <div className="frame overflow-hidden">
                <Shot k="define/screens/en-desktop-21-walk-tour-b" alt="Eye-level bedroom with the AC breathing cold-air particles and two Ziggy toasts" sizes="(min-width:768px) 45vw, 100vw" className="aspect-[16/10]" position="72% 50%" />
              </div>
              <Caption>The bedroom AC starts as you walk in.</Caption>
            </figure>
            <figure>
              <div className="frame overflow-hidden">
                <Shot k="define/screens/en-desktop-22-walk-night" alt="The living room in night mode at dusk" sizes="(min-width:768px) 45vw, 100vw" className="aspect-[16/10]" position="72% 50%" />
              </div>
              <Caption>Night mode turns off what isn&apos;t needed.</Caption>
            </figure>
          </div>
        </Wrap>
      </section>

      {/* 4. Same pixels + honest provenance */}
      <Chapter
        title="The same pixels in 2D and 3D, and where the art came from."
        aside={
          <div>
            <div className="grid grid-cols-2 gap-px border border-rule bg-rule">
              <figure className="bg-plate p-3 sm:p-5">
                <Shot k="define/source-art/master-render-1536x2048" alt="The AI-generated top-down master render of the apartment" sizes="(min-width:1024px) 26vw, 50vw" fit="contain" />
                <Caption>Master render. AI-generated.</Caption>
              </figure>
              <figure className="bg-plate p-3 sm:p-5">
                <div className="overflow-hidden">
                  <Shot k="define/source-art/piece-living-alpha" alt="One hand-cut alpha piece of the master render: the living room" sizes="(min-width:1024px) 40vw, 80vw" fit="contain" className="origin-[51%_59%] scale-[1.9]" />
                </div>
                <Caption>One hand-cut piece: the living room.</Caption>
              </figure>
            </div>
            <SpecGrid
              className="mt-8 lg:grid-cols-2"
              rows={[
                ["Calibration", "Living room 415 px ≈ 4.5 m, so 1 px ≈ 1.085 cm"],
                ["Walls", "Each room owns half of a shared wall, so any subset assembles with no cracks"],
                ["Furniture", "45 Draco-compressed models, 7.2 MB"],
                ["Devices", "7 models: AC, plug, lamp, washer, boiler, heater, fan"],
              ]}
            />
          </div>
        }
      >
        <p>
          The plan has one ground truth: a 1536×2048 top-down render of the apartment. The 2D puzzle cuts it into pieces. The
          3D stage derives its walls, doorways, windows, walkable areas, the tour path and collision from the same cut lines,
          in a plan module with no three.js in it. So the two stages always agree.
        </p>
        <p>
          <strong>To be plain about provenance:</strong> the master render and the room art were AI-generated, and so were the
          furniture meshes. What I built is the pipeline that made them usable: Blender batch scripts that re-ground and
          re-orient each model, cap textures at 512 to 1024 px, and compress with Draco and JPEG. The Draco decoder is
          self-hosted.
        </p>
      </Chapter>

      {/* 5. Never breaks */}
      <section aria-labelledby="tier-h" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="tier-h" className="t-h2 max-w-[18ch]">
              Three ways to render, so the page never breaks.
            </h2>
            <ol className="mt-8 border-t border-ink">
              {TIERS.map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-rule py-4">
                  <span className="t-spec text-ink-2">0{i + 1}</span>
                  <div>
                    <p className="font-[560]">{k}</p>
                    <p className="mt-1 text-ink-2">{v}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[48ch] text-ink-2">
              State is saved in the browser, so a refresh or a return visit resumes where you were. Hebrew is the default, and
              the whole layout mirrors.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.05}>
            <Screen k="define/screens/he-desktop-04-hub" alt="The Hebrew interface on desktop: a six-room home in 3D with the panel mirrored to the right" sizes="(min-width:1024px) 54vw, 100vw" />
            <Caption>The Hebrew hub, right to left.</Caption>
          </Reveal>
        </Wrap>
      </section>

      <DemoStage
        title="Run the engine."
        intro={
          <>
            This is the real recommendation engine, ported to run in your browser with the catalogue&apos;s published prices.
            Add rooms and change answers: the packs, their reasons, the honest limitations and the total recompute on every
            tap, and the ledger shows the arithmetic behind each decision.
          </>
        }
      >
        <Playground />
        <p className="t-spec mt-4 max-w-[90ch] text-ink-3">
          The port matches the original on 5,000 random homes. The live configurator, with the 3D home, is at{" "}
          <a href="https://ziggy-home.com/define" className="link" rel="noopener">
            ziggy-home.com/define
          </a>
          .
        </p>
      </DemoStage>

      <Proof
        p={p}
        note="Live at ziggy-home.com/define as a pre-launch lead tool for Ziggy, my own product: commerce is switched off, and visitors can reserve a kit or have their setup emailed. 67 tests: engine 15, plan 30, homes 16, puzzle 6. Eight days from the first version to the third, 30 August to 7 September 2026."
      />
    </CaseRoot>
  );
}
