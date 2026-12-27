"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Zap, RotateCw } from "lucide-react";
import type { SystemPhase } from "./SystemCore3D";
import { WordReveal } from "./ScrollReveal";

const SystemCore3D = dynamic(
  () => import("./SystemCore3D").then((m) => m.SystemCore3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#595959]">
        Loading 3D lattice...
      </div>
    ),
  }
);

interface SystemStage {
  id: SystemPhase;
  step: string;
  title: string;
  principle: string;
  description: string;
  telemetry: string;
  projects: { title: string; slug: string; role: string }[];
  actionHref: string;
  actionLabel: string;
}

const SYSTEM_STAGES: SystemStage[] = [
  {
    id: "build",
    step: "01",
    title: "BUILD",
    principle: "First-Principles Architecture",
    description:
      "Design clean typed boundaries, local-first pipelines, and modular services from scratch without black-box bloat.",
    telemetry: "Modules: Python · FastAPI · Next.js · DuckDB",
    projects: [
      { title: "IRIS", slug: "iris", role: "Offline Voice & Vector AI" },
      { title: "LocalConnect", slug: "localconnect", role: "Modular Service Platform" },
    ],
    actionHref: "#process",
    actionLabel: "Inspect Build Stage",
  },
  {
    id: "break",
    step: "02",
    title: "BREAK",
    principle: "Adversarial Probing & Stress",
    description:
      "Inject malformed inputs, burst anomalies, and offline edge failures to uncover hidden assumptions before users do.",
    telemetry: "Probes: Schema Fuzz · Burst Injection · Offline Fallbacks",
    projects: [
      {
        title: "Bitcoin Monitoring & Investigation Platform",
        slug: "bitcoin-intelligence",
        role: "Air-Gap Stress Testing",
      },
      { title: "LocalConnect", slug: "localconnect", role: "Shared Zod Edge Contracts" },
    ],
    actionHref: "#labs",
    actionLabel: "Open Anomaly Lab",
  },
  {
    id: "analyze",
    step: "03",
    title: "ANALYZE",
    principle: "Deterministic Evidence",
    description:
      "Measure baseline deviations, cosine similarity thresholds, and graph clusters mathematically before invoking an LLM.",
    telemetry: "Engines: DuckDB (14 tables) · NetworkX · Isolation Forest · ChromaDB",
    projects: [
      {
        title: "Bitcoin Monitoring & Investigation Platform",
        slug: "bitcoin-intelligence",
        role: "19 Behavioral Features",
      },
      { title: "IRIS", slug: "iris", role: "Cosine Distance Gate (< 0.8)" },
    ],
    actionHref: "#labs",
    actionLabel: "Explore Signal Analyzer",
  },
  {
    id: "secure",
    step: "04",
    title: "SECURE",
    principle: "Hardened Seams & Privacy",
    description:
      "Enforce local execution, RBAC permission checks, private file streaming, and strict schema validation at every boundary.",
    telemetry: "Guards: RBAC · Private Storage · Zero-Cloud Air-Gap",
    projects: [
      {
        title: "Maa Tarini Print Platform",
        slug: "xerox-platform",
        role: "Token-Scoped File Vault",
      },
      { title: "IRIS", slug: "iris", role: "Local Workstation Privacy" },
    ],
    actionHref: "#skills",
    actionLabel: "Review Security Stack",
  },
  {
    id: "ship",
    step: "05",
    title: "SHIP",
    principle: "Verified Production Delivery",
    description:
      "Validate accessibility, responsive viewports, static generation, and clean handoffs so software ships reliably.",
    telemetry: "Checks: tsc · eslint · Playwright · axe-core (0 violations)",
    projects: [
      { title: "LocalConnect", slug: "localconnect", role: "Typed API Contracts" },
      { title: "Bitcoin Investigation Platform", slug: "bitcoin-intelligence", role: "Air-Gapped Prototype" },
    ],
    actionHref: "/freelance",
    actionLabel: "Start a Project",
  },
];

export function SystemInMotion() {
  const [activePhase, setActivePhase] = useState<SystemPhase>("build");
  const [holding, setHolding] = useState(false);
  const [stressProgress, setStressProgress] = useState(0);
  const [stressCompleted, setStressCompleted] = useState(false);
  const [show3D, setShow3D] = useState(false);

  const holdRafRef = useRef<number>(0);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  // Enable restrained 3D canvas only on non-mobile viewports & when reduced motion is off
  useEffect(() => {
    const checkViewport = () => {
      setShow3D(window.innerWidth >= 768 && !reducedMotion);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, [reducedMotion]);

  const startHold = () => {
    if (holding) return;
    setHolding(true);
    setStressCompleted(false);
    const start = performance.now();
    const duration = reducedMotion ? 150 : 750;

    const step = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setStressProgress(pct);

      if (pct < 33) setActivePhase("break");
      else if (pct < 66) setActivePhase("analyze");
      else if (pct < 92) setActivePhase("secure");

      if (pct >= 100) {
        setHolding(false);
        setStressCompleted(true);
        setActivePhase("ship");
        return;
      }
      holdRafRef.current = requestAnimationFrame(step);
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  const cancelHold = () => {
    cancelAnimationFrame(holdRafRef.current);
    setHolding(false);
    setStressProgress((prev) => (prev >= 100 ? 100 : 0));
  };

  const runSingleSweep = () => {
    setStressCompleted(false);
    const seq: SystemPhase[] = ["build", "break", "analyze", "secure", "ship"];
    seq.forEach((p, idx) => {
      setTimeout(() => {
        setActivePhase(p);
        setStressProgress(((idx + 1) / seq.length) * 100);
        if (idx === seq.length - 1) setStressCompleted(true);
      }, idx * (reducedMotion ? 40 : 220));
    });
  };

  const activeStage =
    SYSTEM_STAGES.find((s) => s.id === activePhase) ?? SYSTEM_STAGES[0];
  const activeIdx = SYSTEM_STAGES.findIndex((s) => s.id === activePhase);

  return (
    <section
      id="system-in-motion"
      className="border-b border-[#DADADA] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Signature Experience · The System In Motion
            </p>
            <WordReveal
              text="Build. Break. Analyze. Secure. Ship."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#595959]">
              Inspect each stage of the Hikaru engineering loop—or press and hold the diagnostic
              trigger to stress-test the system end to end.
            </p>
          </div>

          {/* Press-and-Hold Tactile Stress Test + Accessible Click Sweep */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onClick={() => {
                if (!stressCompleted && stressProgress === 0) runSingleSweep();
              }}
              className="relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full border-[1.5px] border-[#111111] bg-white px-5 text-xs font-semibold text-[#111111] select-none transition-colors hover:bg-[#FAFAFA]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-[#111111]/12 transition-[width] duration-75"
                style={{ width: `${stressProgress}%` }}
              />
              <Zap className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">
                {holding
                  ? "Running Stress Sweep..."
                  : stressCompleted
                  ? "Cycle Verified · Hold Again"
                  : "Hold to Stress-Test Loop"}
              </span>
            </button>

            <button
              type="button"
              onClick={runSingleSweep}
              aria-label="Run step-by-step system cycle"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DADADA] bg-white text-[#111111] transition-colors hover:border-[#111111]"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 5-Stage Loop Selector */}
        <div
          role="tablist"
          aria-label="The System In Motion stages"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {SYSTEM_STAGES.map((stage, idx) => {
            const active = stage.id === activePhase;
            const passed = idx < activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActivePhase(stage.id);
                  setStressProgress(((idx + 1) / SYSTEM_STAGES.length) * 100);
                }}
                className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[#111111] bg-[#111111] text-white"
                    : passed
                    ? "border-[#111111]/50 bg-[#FAFAFA] text-[#111111]"
                    : "border-[#DADADA] bg-white text-[#111111] hover:border-[#111111]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    active ? "text-[#DADADA]" : "text-[#595959]"
                  }`}
                >
                  {stage.step}
                </span>
                <span className="font-display mt-2 text-base font-bold tracking-tight">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Inspector + Custom 3D Wireframe Core */}
        <div className="mono-card mt-6 grid overflow-hidden lg:grid-cols-12">
          {/* Left: 3D Monochrome Lattice (Desktop/Tablet) + Loop SVG Indicator */}
          <div className="relative flex min-h-[260px] flex-col justify-between border-b border-[#DADADA] bg-[#FAFAFA] p-5 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#595959]">
              <span>System Core Topology</span>
              <span>State: {activeStage.title}</span>
            </div>

            <div className="relative h-[210px] w-full">
              {show3D ? (
                <SystemCore3D phase={activePhase} stressActive={holding} />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <svg viewBox="0 0 200 200" className="h-40 w-40 text-[#111111]" aria-hidden="true">
                    <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="4 4" />
                    <polygon points="100,36 156,100 100,164 44,100" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="100" cy="100" r={activePhase === "secure" ? "24" : "32"} fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </div>
              )}
            </div>

            <div className="font-mono text-[11px] text-[#595959]">
              {activeStage.telemetry}
            </div>
          </div>

          {/* Right: Stage Explanation & Connected Real Projects */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#595959]">
                    {activeStage.step} · {activeStage.principle}
                  </span>
                  <Link
                    href={activeStage.actionHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline"
                  >
                    <span>{activeStage.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-[#111111]">
                  {activeStage.title} — {activeStage.principle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#595959]">
                  {activeStage.description}
                </p>

                <div className="mt-6 border-t border-[#DADADA] pt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#595959]">
                    Connected Hikaru Systems
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {activeStage.projects.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/projects/${proj.slug}`}
                        className="group flex items-center justify-between rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-3.5 transition-colors hover:border-[#111111] hover:bg-white"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#111111]">
                            {proj.title}
                          </div>
                          <div className="font-mono text-[11px] text-[#595959]">
                            {proj.role}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#595959] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
