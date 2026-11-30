import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen, Shot } from "@/components/media/Media";
import { Loop } from "@/components/media/Loop";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { bySlug } from "@/lib/work";
import { Playground } from "@/components/demos/define/Playground";

const p = bySlug("define");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const VERSIONS = [
  ["v3", "Real-time 3D", "The plan rebuilt as geometry. The default when WebGL is there."],
  ["v2", "The puzzle", "One master render, cut into pieces. The fallback without WebGL."],
  ["v1", "Matched renders", "The nearest of 59 pre-rendered homes. The last resort."],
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
            <Caption>The home assembles as you answer. 3× speed.</Caption>
          </figure>
        }
      />

      {/* 1. Problem */}
      <Chapter
        title="A buying guide that feels like your home, and refuses to upsell."
        aside={
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
            <figure>
              <Phone k="define/screens/en-mobile-07-hub-top" alt="Define Your Home on a phone: the 3D home on top, room chips and plain questions below" />
              <Caption className="text-center">Mark rooms, answer plainly.</Caption>
            </figure>
            <figure className="mt-14">
              <Phone k="define/screens/en-mobile-06-result-bottom" alt="The result on a phone: a one-time total and a button to reserve a kit" />
              <Caption className="text-center">One kit, one price.</Caption>
            </figure>
          </div>
        }
      >
        <p>
          People shopping for a smart home don&apos;t know which hardware they need. Buying guides are sales funnels, and
          configurators feel like tax forms.
        </p>
        <p>
          Here you mark your rooms and answer plain questions while the home builds itself in 3D. Out comes a specific kit and
          price, with a reason for every pack and a plain note on what Ziggy can&apos;t do yet.
        </p>
      </Chapter>

      {/* 2. Walk */}
      <section aria-labelledby="walk-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="walk-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Then you walk through it, and it wakes up.
            </h2>
            <p className="max-w-[52ch] text-ink-2 lg:col-span-6 lg:col-start-7">
              An eye-level tour goes door to door, never through a wall. As you enter a room, Ziggy&apos;s events fire: the
              kitchen lights come on, the bedroom AC starts.
            </p>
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
            <Caption>The guided tour at real speed.</Caption>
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

      {/* 3. One ground truth, three versions */}
      <Chapter
        title="Three versions in eight days. Each one became a fallback."
        aside={
          <div className="grid grid-cols-2 gap-px border border-rule bg-rule">
            <figure className="bg-plate p-3 sm:p-5">
              <Shot k="define/source-art/master-render-1536x2048" alt="The AI-generated top-down master render of the apartment" sizes="(min-width:1024px) 26vw, 50vw" fit="contain" />
              <Caption>Master render. AI-generated.</Caption>
            </figure>
            <figure className="bg-plate p-3 sm:p-5">
              <div className="overflow-hidden">
                <Shot k="define/source-art/piece-living-alpha" alt="One hand-cut alpha piece of the master render: the living room" sizes="(min-width:1024px) 40vw, 80vw" fit="contain" className="origin-[51%_59%] scale-[1.9]" />
              </div>
              <Caption>One hand-cut piece.</Caption>
            </figure>
          </div>
        }
      >
        <p>
          Everything derives from one top-down render: the 2D pieces, and the 3D walls, doors, tour path and collision. So the
          two stages always agree, and the page never breaks.
        </p>
        <ol className="not-prose mt-6 border-t border-ink">
          {VERSIONS.map(([v, k, d]) => (
            <li key={v} className="grid grid-cols-[2.75rem_1fr] gap-2 border-b border-rule py-3">
              <span className="t-spec text-ink-2">{v}</span>
              <p>
                <span className="font-[560]">{k}.</span> <span className="text-ink-2">{d}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-ink-2">
          The renders and furniture are AI-generated. I built the pipeline that made them usable.
        </p>
      </Chapter>

      <DemoStage title="Run the engine." intro={<>The real recommendation engine, in your browser. Tap rooms; the kit and price follow.</>}>
        <Playground />
        <p className="t-spec mt-4 text-ink-3">
          Live at{" "}
          <a href="https://ziggy-home.com/define" className="link" rel="noopener">
            ziggy-home.com/define
          </a>
          .
        </p>
      </DemoStage>

      <Proof p={p} note="A pre-launch lead tool for Ziggy, my own product. 67 tests across engine, plan, homes and puzzle." />
    </CaseRoot>
  );
}
