"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HiOutlineArrowRight } from "react-icons/hi";
import {
  DRIFT,
  EXAMPLES,
  PERSPECTIVE_ORDER,
  QUESTIONS,
  RESPONSES,
  RULES,
  SCALE_ORDER,
  SCALES,
  type PerspectiveKey,
  type ScaleKey,
} from "@/data/alignmentFramework";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ScaleVisualConfig = {
  id: ScaleKey;
  subtitle: string;
  iconSrc: string;
  iconAlt: string;
  vertexPosition: string;
  spokeX1: number;
  spokeY1: number;
  activeRingBg: string;
};

const SCALE_VISUALS: Record<ScaleKey, ScaleVisualConfig> = {
  individual: {
    id: "individual",
    subtitle: "Personal scale",
    iconSrc: "/home/icons/within-individuals-icon.svg",
    iconAlt: "Individual",
    vertexPosition: "left-[50%] top-[14.8%]",
    spokeX1: 300,
    spokeY1: 62,
    activeRingBg:
      "bg-[linear-gradient(180deg,#006AE9_0%,#AAD1FA_100%)] shadow-[0px_0px_30px_5px_#0668E11A]",
  },
  team: {
    id: "team",
    subtitle: "Group scale",
    iconSrc: "/home/icons/between-teams-icon.svg",
    iconAlt: "Team",
    vertexPosition: "left-[17%] top-[83.8%]",
    spokeX1: 102,
    spokeY1: 352,
    activeRingBg:
      "bg-[linear-gradient(62.69deg,#006AE9_12.52%,#A5CDF9_86.66%)] shadow-[0px_0px_30px_5px_#0668E11A]",
  },
  organization: {
    id: "organization",
    subtitle: "System scale",
    iconSrc: "/home/icons/across-system-icon.svg",
    iconAlt: "Organization",
    vertexPosition: "left-[83%] top-[83.8%]",
    spokeX1: 498,
    spokeY1: 352,
    activeRingBg:
      "bg-[linear-gradient(297.31deg,#006AE9_12.52%,#A5CDF9_86.66%)] shadow-[0px_0px_30px_5px_#0668E11A]",
  },
};

const MODE_LABELS: Record<PerspectiveKey, string> = {
  within: "Alignment Within",
  across: "Alignment Across",
  intelligence: "Alignment Intelligence",
};

const MODE_HINTS: Record<PerspectiveKey, string> = {
  within:
    "Select Individual, Team, or Organization in the triangle to inspect internal coherence.",
  across:
    "The triangle connects Individual, Team, and Organization around shared expectations, priorities, and actions.",
  intelligence:
    "Click Individual, Team, or Organization in the triangle to explore how change and drift are adapted at each scale.",
};

export default function AlignmentWidget() {
  const [scale, setScale] = useState<ScaleKey>("individual");
  const [mode, setMode] = useState<PerspectiveKey>("within");
  const [elementIndex, setElementIndex] = useState<number>(0);

  const rule = RULES[mode];
  const stepsLength = rule.elements.length;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setElementIndex((prev) => (prev + 1) % stepsLength);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [mode, scale, elementIndex, stepsLength]);

  const handleSelectMode = (nextMode: PerspectiveKey) => {
    setMode(nextMode);
    setElementIndex(0);
  };

  const handleSelectScale = (nextScale: ScaleKey) => {
    setScale(nextScale);
    setElementIndex(0);
  };

  const showFlowEdges = mode === "across" || mode === "intelligence";
  const example = EXAMPLES[scale][mode];
  const [selectedElementName] = rule.elements[elementIndex];
  const activeScaleVisual = SCALE_VISUALS[scale];

  const inspectorTitle =
    mode === "across"
      ? "All Three Scales"
      : `${SCALES[scale].label} Focus`;
  const inspectorSummary =
    mode === "across"
      ? "Individual, Team & Organization in sync."
      : SCALES[scale].desc;

  return (
    <section className="pe-widget" aria-label="Interactive alignment triangle">
      <div className="pe-alignment-layout">
        {/* Left Stage: Exact ContinuityTriadSection.tsx Triangle Layout */}
        <div
          className="pe-alignment-stage relative min-w-0 overflow-hidden"
          aria-live="polite"
        >
          <div className="relative z-10">
            {/* Segmented Mode Toggle */}
            <div className="mb-2 flex justify-center">
              <div
                role="tablist"
                aria-label="Triangle Lens Mode"
                className="inline-flex flex-wrap justify-center gap-1 rounded-sm bg-[#F9F9F9] p-xs border border-[#DEEDFF]"
              >
                {PERSPECTIVE_ORDER.map((key) => {
                  const isActive = mode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectMode(key)}
                      className={`cursor-pointer rounded-xs px-2.5 py-1.5 text-sm font-bold transition-all duration-200 sm:px-[clamp(10px,1.5vw,16px)] sm:py-1.5 sm:text-xl ${
                        isActive
                          ? "bg-[#0668E1] text-white shadow-web-mini"
                          : "text-[#525252] hover:text-[#0668E1]"
                      }`}
                    >
                      {MODE_LABELS[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Drift Signal Pill (Intelligence Mode) */}
            <div className="mb-1 flex min-h-[26px] justify-center">
              <div
                className={`inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1] transition-all duration-300 sm:text-lg ${
                  mode === "intelligence"
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <span>Drift Signal Monitoring · Active Adaptation</span>
              </div>
            </div>

            {/* SVG + Actor Vertices Triangle Canvas */}
            <div className="relative mx-auto my-[clamp(4px,calc(10/1920*100vw),10px)] aspect-[600/470] w-full max-w-[560px] sm:aspect-[600/420]">
              <svg
                viewBox="0 0 600 420"
                aria-hidden="true"
                className="absolute inset-0 size-full overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="peTriadBaseGrad"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0074FF" />
                    <stop offset="100%" stopColor="#000689" />
                  </linearGradient>
                </defs>

                {/* Outer Triad Connecting Individual, Team, Organization */}
                <path
                  d="M300 62 L102 352 L498 352 Z"
                  fill="none"
                  stroke={
                    mode === "within" ? "#DEEDFF" : "url(#peTriadBaseGrad)"
                  }
                  strokeWidth={3}
                  opacity={1}
                  strokeDasharray="10 8"
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    showFlowEdges ? "animate-triad-flow" : ""
                  }`}
                />

                {/* Spokes */}
                {SCALE_ORDER.map((scaleKey) => {
                  const visual = SCALE_VISUALS[scaleKey];
                  const isSelected = scaleKey === scale;
                  const isSpokeActive =
                    (mode === "within" || mode === "intelligence") &&
                    isSelected;

                  return (
                    <line
                      key={scaleKey}
                      x1={visual.spokeX1}
                      y1={visual.spokeY1}
                      x2={300}
                      y2={240}
                      stroke={isSpokeActive ? "#0668E1" : "#B2D0F6"}
                      strokeWidth={2}
                      strokeDasharray="4 5"
                      opacity={1}
                      className="transition-colors duration-300 ease-out"
                    />
                  );
                })}
              </svg>

              {/* Interactive Scale Vertex Chips */}
              {SCALE_ORDER.map((scaleKey) => {
                const visual = SCALE_VISUALS[scaleKey];
                const isSelected = scaleKey === scale;
                const isHighlighted =
                  (mode === "within" || mode === "intelligence") && isSelected;
                const isAcross = mode === "across";
                const isBrandActive = isHighlighted || isAcross;
                const showOuterActive =
                  (mode === "within" || mode === "intelligence") && isSelected;

                return (
                  <div
                    key={scaleKey}
                    className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 p-[8px] ${visual.vertexPosition}`}
                  >
                    {(showOuterActive || mode === "intelligence") && (
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 size-full overflow-visible"
                      >
                        <rect
                          x={1}
                          y={1}
                          rx={12}
                          ry={12}
                          fill="none"
                          stroke={showOuterActive ? "#0668E1" : "#B2D0F6"}
                          strokeWidth={showOuterActive ? 2 : 1.5}
                          strokeDasharray="10 8"
                          style={{
                            width: "calc(100% - 2px)",
                            height: "calc(100% - 2px)",
                          }}
                          className={`transition-colors duration-300 ${
                            showOuterActive ? "animate-triad-flow" : ""
                          }`}
                        />
                      </svg>
                    )}

                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectScale(scaleKey)}
                      className={`relative z-10 flex w-[clamp(96px,26vw,122px)] cursor-pointer items-center gap-1.5 rounded-sm border px-2 py-1.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[clamp(168px,15.5vw,210px)] sm:gap-2.5 sm:px-3 sm:py-2 ${
                        isBrandActive
                          ? "border-[#0668E1] bg-[linear-gradient(180deg,#0074FF_0%,#000689_100%)] text-white shadow-[0_0_16px_rgba(0,75,166,0.3),0_10px_24px_rgba(0,58,133,0.24)]"
                          : "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini hover:border-[#0668E1]"
                      }`}
                    >
                      <span
                        className={`flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-sm border p-0.5 transition-colors sm:size-9 sm:p-1.5 ${
                          isBrandActive
                            ? "border-white/80 bg-white"
                            : "border-[#DEEDFF] bg-[#F2F8FF]"
                        }`}
                      >
                        <img
                          src={visual.iconSrc}
                          alt={visual.iconAlt}
                          className="size-full object-contain"
                        />
                      </span>
                      <span className="min-w-0">
                        <strong
                          className={`block truncate text-sm font-bold leading-tight sm:text-lg ${
                            isBrandActive ? "text-white" : "text-[#1B1C17]"
                          }`}
                        >
                          {SCALES[scaleKey].label}
                        </strong>
                        <small
                          className={`hidden whitespace-nowrap text-lg font-medium sm:block ${
                            isBrandActive ? "text-[#DEEDFF]" : "text-[#525252]"
                          }`}
                        >
                          {visual.subtitle}
                        </small>
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Center Hub */}
              <div
                className={`absolute left-1/2 top-[57%] z-10 size-[clamp(88px,22vw,108px)] -translate-x-1/2 -translate-y-1/2 rounded-full p-[1.5px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:size-[clamp(96px,13.5vw,144px)] ${
                  mode === "across"
                    ? "bg-[#B2D0F6] shadow-none"
                    : activeScaleVisual.activeRingBg
                }`}
              >
                <div className="flex size-full flex-col items-center justify-center rounded-full bg-[#FFFFFF] p-1 text-center sm:p-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mode}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1B1C17] sm:text-sm">
                        {rule.label}
                      </span>
                      <strong className="mt-0.5 text-sm font-extrabold leading-tight text-[#0668E1] sm:text-xl">
                        {rule.outcome}
                      </strong>
                      <em className="mt-0.5 text-xs font-medium not-italic leading-tight text-[#525252] sm:text-xs">
                        {rule.subtitle}
                      </em>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Inspector Card Directly Below Triangle */}
            <div className="rounded-md border border-[#DEEDFF] bg-[#FFFFFF] p-[clamp(14px,1.8vw,20px)] shadow-web-mini transition-all duration-300">
              <div className="mb-3 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
                <div className="text-lg font-extrabold tracking-wide text-[#0668E1]">
                  {inspectorTitle}
                </div>
                <span className="text-lg font-medium text-[#727272] sm:min-h-[1.4em] sm:text-right">
                  {inspectorSummary}
                </span>
              </div>

              <div
                role="group"
                aria-label="Alignment progression steps"
                className="mb-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
              >
                {rule.elements.map(([name], index) => {
                  const isActiveStep = elementIndex === index;
                  return (
                    <button
                      key={`${mode}-${name}`}
                      type="button"
                      aria-pressed={isActiveStep}
                      onClick={() => setElementIndex(index)}
                      className={`box-border flex h-10 cursor-pointer items-center justify-center rounded-sm px-3.5 py-2 text-center transition-colors duration-200 ${
                        isActiveStep
                          ? "border border-[#0668E1] bg-[#0668E11A] text-[#0668E1]"
                          : "border border-[#DEEDFF] bg-[#FFFFFF] text-[#1B1C17] hover:border-[#B2D0F6]"
                      }`}
                    >
                      <strong
                        className={`whitespace-nowrap text-lg font-bold leading-none ${
                          isActiveStep ? "text-[#0668E1]" : "text-[#1B1C17]"
                        }`}
                      >
                        {name}
                      </strong>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[4.2em] text-xl font-medium leading-relaxed text-[#303030] sm:min-h-[3.2em]">
                <strong className="text-[#1B1C17]">
                  {selectedElementName}:
                </strong>{" "}
                {QUESTIONS[scale][mode][elementIndex]}
              </div>
            </div>

            <p className="mt-2.5 min-h-[1.4em] text-lg font-medium text-[#727272]">
              {MODE_HINTS[mode]}
            </p>
          </div>
        </div>

        {/* Right Panel: Exact PRIMETHIC 27 Dec 2026.html Detail Panel */}
        <div
          className="pe-alignment-panel"
          aria-live="polite"
          aria-atomic="true"
        >
          <div
            className="text-lg font-bold uppercase tracking-widest text-[#0668E1]"
            id="alignment-context"
          >
            {`${SCALES[scale].label.toUpperCase()} · ${rule.label}`}
          </div>
          <h3 id="alignment-title">{rule.title}</h3>
          <p id="alignment-summary">{rule.summary}</p>

          <div id="alignment-elements" className="pe-alignment-elements">
            {rule.elements.map(([name, desc], index) => (
              <div
                key={`${mode}-${name}`}
                className={`pe-alignment-element${index === elementIndex ? " is-highlighted" : ""}`}
              >
                <b>{name}</b>
                <small>{desc}</small>
              </div>
            ))}
          </div>

          <div className="pe-alignment-example">
            <span className="pe-label-normal">Possible Drift</span>
            <p id="drift-cue">{DRIFT[scale][mode][elementIndex]}</p>
          </div>

          <div className="pe-recovery-box">
            <span className="pe-label-normal">Possible Response</span>
            <p id="alignment-recovery">
              {RESPONSES[scale][mode][elementIndex]}
            </p>
          </div>

          <div className="pe-alignment-example">
            <span className="pe-label-normal">Illustrative Situation</span>
            <p id="alignment-example">{example.change}</p>
          </div>
        </div>
      </div>

      <div className="pe-principle">
        <strong>
          <span>Within</span>
          <HiOutlineArrowRight aria-hidden="true" className="shrink-0" />
          <span>Coherence</span>
          <span aria-hidden="true">·</span>
          <span>Across</span>
          <HiOutlineArrowRight aria-hidden="true" className="shrink-0" />
          <span>Coordination</span>
          <span aria-hidden="true">·</span>
          <span>Intelligence</span>
          <HiOutlineArrowRight aria-hidden="true" className="shrink-0" />
          <span>Continuity</span>
        </strong>
        <span>
          The same relationships can be explored at individual, team and
          organizational scales.
        </span>
      </div>
    </section>
  );
}
