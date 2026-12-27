"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  Code2,
  GitBranch,
  Lightbulb,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
} from "lucide-react";
import { MOTION_EASE, SCROLL_TRIGGER_DEFAULTS } from "@/lib/motion";
import { WordReveal } from "./ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

interface WorkflowStep {
  index: string;
  label: string;
  note: string;
  icon: typeof Lightbulb;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    index: "01",
    label: "IDEA",
    note: "Frame the real problem, constraints, and what a useful outcome looks like.",
    icon: Lightbulb,
  },
  {
    index: "02",
    label: "RESEARCH",
    note: "Map existing tools, data flows, failure modes, and security risks early.",
    icon: Search,
  },
  {
    index: "03",
    label: "PLANNING",
    note: "Break architecture into explicit schemas, interfaces, and milestone slices.",
    icon: GitBranch,
  },
  {
    index: "04",
    label: "DESIGN",
    note: "Draft restrained, readable layouts and clear user paths before coding.",
    icon: PenTool,
  },
  {
    index: "05",
    label: "DEVELOPMENT",
    note: "Build clean, typed modules with deterministic behavior and minimal bloat.",
    icon: Code2,
  },
  {
    index: "06",
    label: "SECURITY TESTING",
    note: "Probe auth boundaries, malformed inputs, and edge cases before release.",
    icon: ShieldCheck,
  },
  {
    index: "07",
    label: "DEPLOYMENT",
    note: "Verify builds, monitor behavior, and ship reliable software ready to iterate.",
    icon: Rocket,
  },
];

function HorizontalConnector({ active, delay = 0 }: { active: boolean; delay?: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-px w-8 shrink-0 items-center lg:flex"
    >
      <span
        data-process-line=""
        className="block h-px w-full origin-left bg-[#DADADA]"
      />
      <motion.span
        className="absolute inset-0 h-px origin-left bg-[#111111]"
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
      />
      <motion.span
        className="absolute left-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#111111]"
        initial={false}
        animate={
          active
            ? { x: [0, 28], opacity: [0, 1, 0] }
            : { x: 0, opacity: 0 }
        }
        transition={
          active
            ? { duration: 1.15, delay, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2 }
        }
      />
      <span
        className={`absolute right-0 h-1.5 w-1.5 translate-x-[1px] rotate-45 border-t border-r transition-colors duration-300 ${
          active ? "border-[#111111]" : "border-[#BDBDBD]"
        }`}
      />
    </div>
  );
}

function FlowBox({
  step,
  idx,
  isActive,
  isCompleted,
  onSelect,
  onHoverStart,
}: {
  step: WorkflowStep;
  idx: number;
  isActive: boolean;
  isCompleted: boolean;
  onSelect: () => void;
  onHoverStart: () => void;
}) {
  const Icon = step.icon;

  return (
    <motion.button
      type="button"
      data-process-box=""
      aria-pressed={isActive}
      onClick={onSelect}
      onMouseEnter={onHoverStart}
      onFocus={onSelect}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: MOTION_EASE.editorial }}
      className={`group relative flex min-h-[104px] w-full flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-colors duration-300 ${
        isActive
          ? "border-[#111111] bg-[#111111] text-white shadow-[0_10px_28px_rgba(17,17,17,0.14)]"
          : isCompleted
          ? "border-[#111111]/45 bg-white text-[#111111] hover:border-[#111111]"
          : "border-[#DADADA] bg-[#FAFAFA] text-[#111111] hover:border-[#111111] hover:bg-white"
      }`}
    >
      {/* Top active progress glint */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-[#111111] transition-transform duration-300 ${
          isActive || isCompleted ? "scale-x-100" : "scale-x-0"
        }`}
      />

      <div className="flex items-center justify-between gap-2">
        <span
          className={`font-mono-tech text-[11px] font-medium transition-colors ${
            isActive ? "text-[#BDBDBD]" : "text-[#595959]"
          }`}
        >
          {step.index}
        </span>

        <span
          className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-all duration-300 ${
            isActive
              ? "border-white/25 bg-white/10 text-white"
              : "border-[#DADADA] bg-white text-[#111111] group-hover:border-[#111111]"
          }`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider sm:text-[12.5px]">
          {step.label}
        </span>

        {/* Live pulsing dot on the active node */}
        {isActive && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.45, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-white"
          />
        )}
      </div>

      <span className="sr-only">
        Step {idx + 1} of {WORKFLOW_STEPS.length}
      </span>
    </motion.button>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  // Subtle entrance choreography
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-process-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: el,
            start: SCROLL_TRIGGER_DEFAULTS.start,
            once: SCROLL_TRIGGER_DEFAULTS.once,
          },
        }
      );

      gsap.from("[data-process-box]", {
        y: 20,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-process-chart]",
          start: SCROLL_TRIGGER_DEFAULTS.start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      });

      gsap.from("[data-process-line]", {
        scaleX: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-process-chart]",
          start: SCROLL_TRIGGER_DEFAULTS.start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Gentle auto-stepping highlight so the flowchart pulses to life
  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [reducedMotion, isPaused]);

  const row1 = WORKFLOW_STEPS.slice(0, 4);
  const row2 = WORKFLOW_STEPS.slice(4);
  const activeStep = WORKFLOW_STEPS[activeIdx];

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="border-b border-[#DADADA] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top meta bar */}
        <div className="flex items-center gap-4">
          <span className="font-mono-tech shrink-0 text-xs font-medium text-[#595959]">
            02
          </span>
          <div
            data-process-rule=""
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-[#DADADA]"
          />
          <span className="font-mono-tech shrink-0 text-[11px] text-[#595959]">
            {WORKFLOW_STEPS.length} stages
          </span>
        </div>

        {/* Heading row */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <WordReveal
              id="process-heading"
              text="Process"
              as="h2"
              className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl"
            />
            <p className="mt-2 text-sm text-[#595959]">
              How every system moves from first spark to hardened release.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[#595959]">
            Active: <span className="font-semibold text-[#111111]">{activeStep.index}</span> / 0
            {WORKFLOW_STEPS.length}
          </span>
        </div>

        {/* Flowchart Canvas */}
        <div data-process-chart="" className="mt-10">
          {/* Desktop 2-Row Connected Flowchart */}
          <div className="hidden lg:block">
            {/* Row 1: 01 -> 02 -> 03 -> 04 (equal-width grid boxes) */}
            <div
              role="list"
              aria-label="Process stages 1 to 4"
              className="grid grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)] items-center"
            >
              {row1.map((step, i) => (
                <Fragment key={step.index}>
                  <div role="listitem">
                    <FlowBox
                      step={step}
                      idx={i}
                      isActive={activeIdx === i}
                      isCompleted={i < activeIdx}
                      onSelect={() => setActiveIdx(i)}
                      onHoverStart={() => setActiveIdx(i)}
                    />
                  </div>
                  {i < row1.length - 1 && (
                    <HorizontalConnector active={activeIdx >= i} delay={i * 0.15} />
                  )}
                </Fragment>
              ))}
            </div>

            {/* Clean Architectural Turn Connector (center of Box 04 -> center of Box 05) */}
            <div aria-hidden="true" className="relative h-14 w-full">
              <svg
                viewBox="0 0 1000 56"
                preserveAspectRatio="none"
                fill="none"
                className="h-full w-full"
              >
                <path
                  d="M886 0 V20 Q886 28 878 28 H165 Q157 28 157 36 V54"
                  stroke="#DADADA"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d="M886 0 V20 Q886 28 878 28 H165 Q157 28 157 36 V54"
                  stroke="#111111"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  initial={false}
                  animate={{ pathLength: activeIdx >= 3 ? 1 : 0 }}
                  transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
                />
              </svg>
              {/* Crisp downward arrowhead centered above box 05 */}
              <span
                className={`absolute bottom-[1px] left-[15.7%] h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b transition-colors duration-300 ${
                  activeIdx >= 4 ? "border-[#111111]" : "border-[#BDBDBD]"
                }`}
              />
            </div>

            {/* Row 2: 05 -> 06 -> 07 (equal-width grid boxes) */}
            <div
              role="list"
              aria-label="Process stages 5 to 7"
              className="grid grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)] items-center"
            >
              {row2.map((step, i) => {
                const realIdx = i + 4;
                return (
                  <Fragment key={step.index}>
                    <div role="listitem">
                      <FlowBox
                        step={step}
                        idx={realIdx}
                        isActive={activeIdx === realIdx}
                        isCompleted={realIdx < activeIdx}
                        onSelect={() => setActiveIdx(realIdx)}
                        onHoverStart={() => setActiveIdx(realIdx)}
                      />
                    </div>
                    {i < row2.length - 1 && (
                      <HorizontalConnector
                        active={activeIdx >= realIdx}
                        delay={i * 0.15}
                      />
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Vertical Connected Flowchart */}
          <ol className="flex flex-col lg:hidden">
            {WORKFLOW_STEPS.map((step, idx) => (
              <li key={step.index} className="flex flex-col items-stretch">
                <FlowBox
                  step={step}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isCompleted={idx < activeIdx}
                  onSelect={() => setActiveIdx(idx)}
                  onHoverStart={() => setActiveIdx(idx)}
                />
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="relative ml-7 flex h-6 items-center"
                  >
                    <span className="h-full w-px bg-[#DADADA]" />
                    <motion.span
                      className="absolute inset-y-0 left-0 w-px origin-top bg-[#111111]"
                      initial={false}
                      animate={{ scaleY: activeIdx >= idx ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-1.5 w-1.5 -translate-x-1/2 rotate-45 border-r border-b transition-colors ${
                        activeIdx > idx ? "border-[#111111]" : "border-[#BDBDBD]"
                      }`}
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>

          {/* Interactive Active Stage Readout */}
          <div className="mt-7 overflow-hidden rounded-xl border border-[#DADADA] bg-[#FAFAFA] px-5 py-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStep.index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: MOTION_EASE.editorial }}
                className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech rounded-full bg-[#111111] px-2.5 py-0.5 text-[11px] font-medium text-white">
                    {activeStep.index} · {activeStep.label}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#595959] sm:text-right sm:text-[13px]">
                  {activeStep.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
