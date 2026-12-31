import type { Metadata } from "next";
import { HiOutlineArrowRight } from "react-icons/hi";
import { GradientButton } from "@/components/button/GradientButton";
import AlignmentWidget from "./AlignmentWidget";

export const metadata: Metadata = {
  title: "PRIMETHIC — Alignment Intelligence | From Aspiration to Achievement",
  description:
    "PRIMETHIC builds Alignment Intelligence systems where coherence, coordination, and continuity hold under real-world change.",
};

const HomePage = () => {
  return (
    <main className="pe-site">
      {/* Hero */}
      <section id="home" className="pe-hero-home">
        <div className="pe-hero-grid">
          <div>
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">Aspire. Align. Achieve.</span>
            <h1>
              Alignment <span>Intelligence.</span>
            </h1>
            <p className="pe-hero-lead">
              We build systems where alignment holds under real-world
              conditions.
            </p>
            <p className="pe-hero-sub">
              As conditions change, understanding, intention and action can
              drift apart. Alignment helps keep them connected as people and
              systems move toward what they seek to achieve.
            </p>
            <div className="pe-cta-row">
              <GradientButton
                text="Explore the Framework"
                link="#framework"
                variant="primary"
                className="w-full"
              />
              <GradientButton
                text="View Solutions"
                link="#solutions"
                variant="outline"
                className="w-full"
              />
            </div>
            <p className="pe-hero-below">
              From aspiration to achievement, alignment helps preserve
              continuity through change.
            </p>
          </div>

          <div
            className="pe-hero-visual"
            aria-label="Journey from aspiration toward achievement"
          >
            <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">THE CONTINUITY CHALLENGE</span>
            <div className="pe-route-graphic">
              <div>Aspiration</div>
              <span aria-hidden="true">
                <HiOutlineArrowRight />
              </span>
              <div className="pe-route-mid">Alignment</div>
              <span aria-hidden="true">
                <HiOutlineArrowRight />
              </span>
              <div>Achievement</div>
            </div>
            <div>
              <strong>What carries intent across transitions?</strong>
              <p>
                Coherence within participants and coordination across boundaries
                help keep outcomes connected to intent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Alignment */}
      <section id="why-alignment" className="pe-section">
        <div className="pe-section-container">
          <div className="pe-section-heading">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">WHY ALIGNMENT</span>
            <h2>Alignment preserves continuity as conditions change.</h2>
          </div>

          <div className="pe-pillars-grid">
            <article className="pe-pillar-card">
              <div className="mb-md flex items-center gap-sm">
                <span className="inline-flex size-iconsize-md shrink-0 items-center justify-center rounded-xs bg-[#0668E1] text-lg font-bold text-white">
                  01
                </span>
                <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  CONTINUITY
                </span>
              </div>
              <h3>Connected Transitions</h3>
              <p>
                Keep intent and understanding connected across transitions and
                changing conditions.
              </p>
            </article>
            <article className="pe-pillar-card">
              <div className="mb-md flex items-center gap-sm">
                <span className="inline-flex size-iconsize-md shrink-0 items-center justify-center rounded-xs bg-[#0668E1] text-lg font-bold text-white">
                  02
                </span>
                <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  COHERENCE
                </span>
              </div>
              <h3>Alignment Within</h3>
              <p>
                Keep understanding, intention, and action aligned within each
                participant.
              </p>
            </article>
            <article className="pe-pillar-card">
              <div className="mb-md flex items-center gap-sm">
                <span className="inline-flex size-iconsize-md shrink-0 items-center justify-center rounded-xs bg-[#0668E1] text-lg font-bold text-white">
                  03
                </span>
                <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  COORDINATION
                </span>
              </div>
              <h3>Coordinated Action</h3>
              <p>
                Keep individuals, teams, and systems moving together around
                interdependent work.
              </p>
            </article>
          </div>

          <div className="pe-problem-columns">
            <div className="pe-problem-panel">
              <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">WHEN ALIGNMENT WEAKENS</span>
              <h3>Alignment can weaken even when capability remains.</h3>
              <div className="pe-problem-row">
                <span>01</span>
                <div>
                  <strong>Clarity fragments</strong>
                  <small>Context is lost across transitions.</small>
                </div>
              </div>
              <div className="pe-problem-row">
                <span>02</span>
                <div>
                  <strong>Decisions drift</strong>
                  <small>Choices detach from stated intent.</small>
                </div>
              </div>
              <div className="pe-problem-row">
                <span>03</span>
                <div>
                  <strong>Actions diverge</strong>
                  <small>Execution no longer matches direction.</small>
                </div>
              </div>
              <p className="font-medium">Alignment can weaken even when capability remains.</p>
            </div>

            <div className="pe-problem-panel is-active">
              <span className="text-lg font-bold uppercase tracking-widest text-white">CONTINUITY IN ACTION</span>
              <h3>Direction stays connected to intent.</h3>
              <div className="pe-problem-row">
                <span>01</span>
                <div>
                  <strong>Understanding carries forward</strong>
                  <small>Shifts update the shared picture.</small>
                </div>
              </div>
              <div className="pe-problem-row">
                <span>02</span>
                <div>
                  <strong>Decisions stay coherent</strong>
                  <small>Trade-offs reflect current constraints.</small>
                </div>
              </div>
              <div className="pe-problem-row">
                <span>03</span>
                <div>
                  <strong>Actions stay tied to intent</strong>
                  <small>
                    Teams can sustain, redirect, or pause cleanly.
                  </small>
                </div>
              </div>
              <p>Alignment preserves continuity through change.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Foundation */}
      <section className="pe-section pe-surface">
        <div className="pe-section-container">
          <div className="pe-section-heading">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">THE FOUNDATION</span>
            <h2>
              Begins Within. <span>Continues Across.</span>
            </h2>
            <p>
              Alignment begins with coherence within individuals, teams and
              organizations. It continues through coordination across their
              interactions. Alignment Intelligence helps recognize change,
              evaluate its implications and adapt the relationships that sustain
              continuity.
            </p>
          </div>
          <div className="pe-foundation-grid">
            <article className="pe-foundation-card">
              <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">01 · COHERENCE</span>
              <h3>Alignment Within</h3>
              <p>
                Builds coherence between understanding, intention, and action so
                direction remains consistent as conditions change.
              </p>
              <div className="pe-purpose">
                <span>Understanding</span>
                <HiOutlineArrowRight aria-hidden="true" className="shrink-0" />
                <span>Intention</span>
                <HiOutlineArrowRight aria-hidden="true" className="shrink-0" />
                <span>Action</span>
              </div>
              <p className="pe-cue">
                Drift cue: acting out of habit after priorities or constraints
                have changed.
              </p>
            </article>
            <article className="pe-foundation-card">
              <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">02 · COORDINATION</span>
              <h3>Alignment Across</h3>
              <p>
                Creates coordination through shared expectations, compatible
                priorities and connected actions across individuals, teams and
                systems.
              </p>
              <div className="pe-purpose">
                Expectations · Priorities · Actions
              </div>
              <p className="pe-cue">
                Possible drift: unclear expectations at transitions can cause
                rework or delays.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Framework */}
      <section id="framework" className="pe-section pe-widget-section">
        <div className="pe-widget-wrap">
          <div className="pe-widget-intro">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">THE FRAMEWORK · INTERACTIVE</span>
            <h2>
              Explore Alignment <span>at Every Scale.</span>
            </h2>
            <p>
              Explore how Alignment Intelligence supports both foundations as
              conditions change. Choose a perspective and a scale to see how
              coherence, coordination and continuity relate.
            </p>
          </div>

          <AlignmentWidget />
        </div>
      </section>

      {/* The Impact */}
      <section id="impact" className="pe-section pe-brand-band">
        <div className="pe-section-container">
          <div className="pe-section-heading">
            <span className="mb-md inline-block rounded-full bg-white/15 px-md py-sm text-lg font-bold uppercase tracking-widest text-white">THE IMPACT</span>
            <h2>
              Alignment That Holds <span>Through Change.</span>
            </h2>
            <p>
              Alignment helps people and systems maintain continuity, make clear
              decisions and keep outcomes connected to intent as conditions
              change.
            </p>
          </div>
          <div className="pe-benefit-grid">
            <article className="pe-benefit">
              <div className="pe-symbol" aria-hidden="true">
                <img
                  src="/home/icons/Experience.svg"
                  alt=""
                  className="size-full object-contain"
                />
              </div>
              <h3>Seamless Experiences</h3>
              <p>Transitions remain connected as conditions change.</p>
            </article>
            <article className="pe-benefit">
              <div className="pe-symbol" aria-hidden="true">
                <img
                  src="/home/icons/decision.svg"
                  alt=""
                  className="size-full object-contain"
                />
              </div>
              <h3>Clear Decisions</h3>
              <p>The path forward remains visible when conditions shift.</p>
            </article>
            <article className="pe-benefit">
              <div className="pe-symbol" aria-hidden="true">
                <img
                  src="/home/icons/Outcomes.svg"
                  alt=""
                  className="size-full object-contain"
                />
              </div>
              <h3>Reliable Outcomes</h3>
              <p>Outcomes remain connected to intent through change.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="pe-section">
        <div className="pe-section-container">
          <div className="pe-product-showcase">
            <div className="pe-product-mark">
              <span className="mb-md inline-block w-fit rounded-full bg-white/15 px-md py-sm text-lg font-bold uppercase tracking-widest text-white">
                PRIMETHIC · APPLIED SOLUTION
              </span>
              <div className="pe-product-logo">
                Connect <span>EC®</span>
              </div>
              <div>
                <p>The Hiring Alignment System™</p>
                <span className="mt-sm inline-block w-fit rounded-full bg-white/15 px-md py-sm text-lg font-bold uppercase tracking-widest text-white">
                  FIRST COMMERCIAL IMPLEMENTATION
                </span>
              </div>
            </div>
            <div className="pe-product-copy">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">SOLUTIONS</span>
              <h2>
                Alignment Intelligence.{" "}
                <span className="block">Applied to Hiring.</span>
              </h2>
              <p>
                Connect EC® applies Alignment Intelligence to hiring, helping
                employers, recruiters and candidates keep expectations,
                decisions and actions connected as hiring conditions change.
              </p>
              <div className="pe-product-points">
                <span>Employers</span>
                <span>Recruiters</span>
                <span>Candidates</span>
              </div>
              <GradientButton
                text="Visit Connect EC"
                link="https://connectec.app/"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="pe-section pe-vision">
        <div className="pe-section-container">
          <div className="pe-section-heading">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">OUR DIRECTION</span>
            <h2>
              Built Around <span>Alignment.</span>
            </h2>
            <p>
              Systems designed to preserve coherence, coordination, and
              continuity through change.
            </p>
          </div>
          <div className="pe-vision-grid">
            <article className="pe-vision-card">
              <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">VISION</span>
              <h3>A World Aligned Through Change.</h3>
              <p>
                A world where individuals, teams, and systems remain aligned
                through continuity, coherence, and coordination.
              </p>
            </article>
            <article id="mission" className="pe-vision-card">
              <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">MISSION</span>
              <h3>Bridge Aspiration and Achievement.</h3>
              <p>
                To bridge aspiration and achievement by building systems that
                preserve alignment through change.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
