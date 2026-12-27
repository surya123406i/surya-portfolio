"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layout,
  Shield,
  Smartphone,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILL_TIER_LABELS,
  type SkillCategory,
  type SkillTier,
} from "@/data/skills";
import { MOTION_EASE, SCROLL_TRIGGER_DEFAULTS } from "@/lib/motion";
import { WordReveal } from "./ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS: Record<SkillCategory["id"], typeof Shield> = {
  cybersecurity: Shield,
  "ai-ml": Cpu,
  programming: Code2,
  web: Layout,
  android: Smartphone,
};

const TIER_DOTS: Record<SkillTier, number> = {
  comfortable: 3,
  practical: 2,
  learning: 1,
};

/**
 * Custom animated monochrome schematics — one distinct visual signature per domain.
 * GPU-composited transforms, opacity, and SVG pathLength only.
 */
function DomainSchematic({ id }: { id: SkillCategory["id"] }) {
  if (id === "cybersecurity") {
    return (
      <svg
        viewBox="0 0 220 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full max-w-[240px]"
      >
        {/* Radar concentric rings */}
        {[72, 50, 28].map((r, i) => (
          <motion.circle
            key={r}
            cx="110"
            cy="90"
            r={r}
            stroke={i === 1 ? "#BDBDBD" : "#DADADA"}
            strokeWidth="1"
            strokeDasharray={i === 0 ? "4 5" : undefined}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: MOTION_EASE.editorial }}
            style={{ transformOrigin: "110px 90px" }}
          />
        ))}
        {/* Rotating sweep arm */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "110px 90px" }}
        >
          <line x1="110" y1="90" x2="110" y2="18" stroke="#111111" strokeWidth="1.25" />
          <circle cx="110" cy="18" r="2.5" fill="#111111" />
        </motion.g>
        {/* Crosshair ticks */}
        <line x1="30" y1="90" x2="190" y2="90" stroke="#E5E5E5" strokeWidth="1" />
        <line x1="110" y1="10" x2="110" y2="170" stroke="#E5E5E5" strokeWidth="1" />
        {/* Shield emblem center */}
        <motion.path
          d="M110 66L129 73V88C129 101 120.5 110.5 110 115C99.5 110.5 91 101 91 88V73L110 66Z"
          stroke="#111111"
          strokeWidth="1.5"
          fill="#FFFFFF"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.65, ease: MOTION_EASE.editorial }}
        />
        <motion.circle
          cx="110"
          cy="89"
          r="3"
          fill="#111111"
          animate={{ scale: [1, 1.45, 1], opacity: [1, 0.45, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "110px 89px" }}
        />
        {/* Detected perimeter nodes */}
        {[
          { x: 152, y: 64, d: 0.2 },
          { x: 64, y: 112, d: 0.9 },
          { x: 140, y: 126, d: 1.5 },
        ].map((n) => (
          <motion.circle
            key={`${n.x}-${n.y}`}
            cx={n.x}
            cy={n.y}
            r="3"
            fill="#111111"
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.25, 0.9] }}
            transition={{ duration: 2.8, delay: n.d, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          />
        ))}
      </svg>
    );
  }

  if (id === "ai-ml") {
    const layers = [
      [{ x: 42, y: 52 }, { x: 42, y: 90 }, { x: 42, y: 128 }],
      [{ x: 110, y: 36 }, { x: 110, y: 72 }, { x: 110, y: 108 }, { x: 110, y: 144 }],
      [{ x: 178, y: 68 }, { x: 178, y: 112 }],
    ];
    const edges: { x1: number; y1: number; x2: number; y2: number; key: string; idx: number }[] = [];
    let idx = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      for (const a of layers[l]) {
        for (const b of layers[l + 1]) {
          edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, key: `${l}-${a.y}-${b.y}`, idx: idx++ });
        }
      }
    }
    return (
      <svg
        viewBox="0 0 220 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full max-w-[240px]"
      >
        {edges.map((e) => (
          <motion.line
            key={e.key}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke={e.idx % 3 === 0 ? "#111111" : "#D4D4D4"}
            strokeWidth={e.idx % 3 === 0 ? "1.1" : "0.9"}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: e.idx % 3 === 0 ? 0.65 : 0.7 }}
            transition={{ duration: 0.5, delay: e.idx * 0.02, ease: MOTION_EASE.editorial }}
          />
        ))}
        {/* Pulsing active paths */}
        <motion.circle
          r="3"
          fill="#111111"
          animate={{ cx: [42, 110, 178], cy: [52, 72, 68], opacity: [0, 1, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          r="2.5"
          fill="#111111"
          animate={{ cx: [42, 110, 178], cy: [128, 108, 112], opacity: [0, 1, 0] }}
          transition={{ duration: 2.6, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Nodes */}
        {layers.flat().map((node, i) => (
          <motion.circle
            key={`${node.x}-${node.y}`}
            cx={node.x}
            cy={node.y}
            r="5.5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.05 + i * 0.04, ease: MOTION_EASE.editorial }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        ))}
      </svg>
    );
  }

  if (id === "programming") {
    return (
      <svg
        viewBox="0 0 220 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full max-w-[240px]"
      >
        {/* Minimal frame */}
        <motion.rect
          x="28"
          y="30"
          width="164"
          height="120"
          rx="12"
          stroke="#DADADA"
          strokeWidth="1.2"
          fill="#FFFFFF"
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: MOTION_EASE.editorial }}
          style={{ transformOrigin: "110px 90px" }}
        />
        <circle cx="46" cy="46" r="2.5" fill="#111111" />
        <circle cx="56" cy="46" r="2.5" fill="#BDBDBD" />
        <circle cx="66" cy="46" r="2.5" fill="#DADADA" />
        <line x1="28" y1="60" x2="192" y2="60" stroke="#EFEFEF" strokeWidth="1" />
        {/* Code token bars */}
        {[
          { x: 46, y: 78, w: 38, dark: true },
          { x: 90, y: 78, w: 54, dark: false },
          { x: 58, y: 95, w: 72, dark: false },
          { x: 58, y: 112, w: 46, dark: true },
          { x: 110, y: 112, w: 34, dark: false },
          { x: 46, y: 129, w: 26, dark: false },
        ].map((line, i) => (
          <motion.rect
            key={`${line.y}-${line.x}`}
            x={line.x}
            y={line.y}
            width={line.w}
            height="6"
            rx="3"
            fill={line.dark ? "#111111" : "#D4D4D4"}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.38, delay: 0.12 + i * 0.06, ease: MOTION_EASE.editorial }}
            style={{ transformOrigin: `${line.x}px ${line.y + 3}px` }}
          />
        ))}
        {/* Blinking terminal cursor */}
        <motion.rect
          x="78"
          y="128"
          width="5"
          height="9"
          rx="1"
          fill="#111111"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.51, 1] }}
        />
      </svg>
    );
  }

  if (id === "web") {
    return (
      <svg
        viewBox="0 0 220 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full max-w-[240px]"
      >
        {/* Back layer */}
        <motion.rect
          x="44"
          y="24"
          width="148"
          height="104"
          rx="10"
          stroke="#DADADA"
          strokeWidth="1.2"
          fill="#FAFAFA"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: [0, -3, 0], opacity: 1 }}
          transition={{
            opacity: { duration: 0.4 },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        {/* Front viewport layer */}
        <motion.rect
          x="28"
          y="44"
          width="156"
          height="110"
          rx="10"
          stroke="#111111"
          strokeWidth="1.4"
          fill="#FFFFFF"
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: [0, 3, 0], opacity: 1 }}
          transition={{
            opacity: { duration: 0.45 },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        {/* Header strip */}
        <line x1="28" y1="64" x2="184" y2="64" stroke="#E5E5E5" strokeWidth="1" />
        <rect x="40" y="52" width="28" height="4" rx="2" fill="#111111" />
        <rect x="136" y="52" width="14" height="4" rx="2" fill="#BDBDBD" />
        <rect x="156" y="52" width="16" height="4" rx="2" fill="#111111" />
        {/* Modular wireframe grid */}
        <motion.rect
          x="42"
          y="78"
          width="74"
          height="28"
          rx="5"
          fill="#F4F4F4"
          stroke="#DADADA"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          style={{ transformOrigin: "79px 92px" }}
        />
        <motion.rect
          x="124"
          y="78"
          width="46"
          height="62"
          rx="5"
          fill="#111111"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          style={{ transformOrigin: "147px 109px" }}
        />
        <motion.rect
          x="42"
          y="114"
          width="34"
          height="26"
          rx="5"
          stroke="#111111"
          strokeWidth="1.2"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          style={{ transformOrigin: "59px 127px" }}
        />
        <motion.rect
          x="82"
          y="114"
          width="34"
          height="26"
          rx="5"
          fill="#E5E5E5"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.34 }}
          style={{ transformOrigin: "99px 127px" }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      aria-hidden="true"
      className="h-full w-full max-w-[240px]"
    >
      {/* Orbit signal ring */}
      <motion.circle
        cx="110"
        cy="90"
        r="64"
        stroke="#E5E5E5"
        strokeWidth="1"
        strokeDasharray="3 5"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "110px 90px" }}
      />
      {/* Device shell */}
      <motion.rect
        x="74"
        y="22"
        width="72"
        height="136"
        rx="14"
        stroke="#111111"
        strokeWidth="1.6"
        fill="#FFFFFF"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        style={{ transformOrigin: "110px 90px" }}
      />
      {/* Speaker notch */}
      <rect x="98" y="31" width="24" height="3" rx="1.5" fill="#111111" />
      {/* Active UI cards inside device */}
      <motion.rect
        x="84"
        y="46"
        width="52"
        height="26"
        rx="5"
        fill="#111111"
        initial={{ y: 6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.14 }}
      />
      <motion.rect
        x="84"
        y="80"
        width="52"
        height="14"
        rx="4"
        fill="#EFEFEF"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.22 }}
        style={{ transformOrigin: "84px 87px" }}
      />
      <motion.rect
        x="84"
        y="100"
        width="38"
        height="14"
        rx="4"
        fill="#DADADA"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.28 }}
        style={{ transformOrigin: "84px 107px" }}
      />
      {/* Pulse dot */}
      <motion.circle
        cx="110"
        cy="132"
        r="5"
        stroke="#111111"
        strokeWidth="1.2"
        animate={{ scale: [1, 1.35, 1], opacity: [1, 0.35, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 132px" }}
      />
      {/* Home bar */}
      <rect x="96" y="148" width="28" height="2.5" rx="1.25" fill="#111111" />
    </svg>
  );
}

export function SkillsSection({ standalone = false }: { standalone?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeCategory = SKILL_CATEGORIES[activeIndex];
  const total = SKILL_CATEGORIES.length;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skills-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: el,
            start: SCROLL_TRIGGER_DEFAULTS.start,
            once: SCROLL_TRIGGER_DEFAULTS.once,
          },
        }
      );

      gsap.from("[data-skills-enter]", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: SCROLL_TRIGGER_DEFAULTS.start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const selectIndex = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex((nextIdx + total) % total);
  };

  const handleStep = (delta: number) => {
    setDirection(delta > 0 ? 1 : -1);
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(total - 1);
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="border-b border-[#DADADA] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top meta hairline */}
        <div className="flex items-center gap-4">
          <span className="font-mono-tech shrink-0 text-xs font-medium text-[#595959]">
            04
          </span>
          <div
            data-skills-rule=""
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-[#DADADA]"
          />
          <span className="font-mono-tech shrink-0 text-xs font-medium text-[#111111]">
            {activeCategory.index} / 0{total}
          </span>
        </div>

        {/* Clean Heading Row */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <WordReveal
              id="skills-heading"
              text="Skills"
              as="h2"
              className="font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl"
            />
            <p className="mt-2.5 max-w-xl text-sm text-[#595959] sm:text-base">
              Five focused domains — ordered by what I build and break first.
            </p>
          </div>

          <div
            data-skills-enter=""
            className="flex items-center gap-2 text-[11px] text-[#595959]"
          >
            <span className="font-mono-tech">Depth:</span>
            {(["comfortable", "practical", "learning"] as const).map((tier) => (
              <span key={tier} className="inline-flex items-center gap-1 whitespace-nowrap">
                <span className="inline-flex gap-0.5" aria-hidden="true">
                  {[1, 2, 3].map((dot) => (
                    <span
                      key={dot}
                      className={`h-1.5 w-1.5 rounded-full ${
                        dot <= TIER_DOTS[tier] ? "bg-[#111111]" : "bg-[#DADADA]"
                      }`}
                    />
                  ))}
                </span>
                <span>{SKILL_TIER_LABELS[tier]}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Unique Ordered 5-Tab Rail */}
        <div
          data-skills-enter=""
          role="tablist"
          aria-label="Skill domains"
          onKeyDown={handleTabKeyDown}
          className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-[#DADADA] bg-[#FAFAFA] p-1.5 sm:inline-flex sm:flex-nowrap sm:rounded-full"
        >
          {SKILL_CATEGORIES.map((cat, idx) => {
            const active = idx === activeIndex;
            const Icon = CATEGORY_ICONS[cat.id];
            return (
              <button
                key={cat.id}
                id={`skill-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`skill-panel-${cat.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectIndex(idx)}
                className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#595959] hover:text-[#111111]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span
                  className={`font-mono-tech relative z-10 text-[10px] ${
                    active ? "text-[#BDBDBD]" : "text-[#6E6E6E]"
                  }`}
                >
                  {cat.index}
                </span>
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{cat.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Signature Monochrome Dossier Stage */}
        <div
          data-skills-enter=""
          className="mt-6 overflow-hidden rounded-2xl border border-[#DADADA] bg-white shadow-[0_1px_0_rgba(17,17,17,0.03)]"
        >
          <div className="grid lg:min-h-[468px] lg:grid-cols-12">
            {/* Left Stage: Kinetic Index + Animated Domain Schematic + Controls */}
            <div className="relative flex flex-col justify-between border-b border-[#DADADA] bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="flex items-start justify-between">
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeCategory.index}
                      initial={{ y: direction > 0 ? 28 : -28, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: direction > 0 ? -28 : 28, opacity: 0 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                      className="font-display block text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl"
                    >
                      {activeCategory.index}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="font-mono-tech rounded-full border border-[#DADADA] bg-white px-2.5 py-1 text-[11px] text-[#595959]">
                  {activeCategory.items.length}{" "}
                  {activeCategory.items.length === 1 ? "tool" : "skills"}
                </span>
              </div>

              {/* Domain Geometric Vector Signature */}
              <div className="my-6 flex h-[170px] items-center justify-center sm:h-[190px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <DomainSchematic id={activeCategory.id} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Prev / Next Domain Switcher */}
              <div className="flex items-center justify-between gap-4 border-t border-[#DADADA] pt-4">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DADADA] bg-white px-3.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Prev<span className="sr-only"> skill domain</span>
                  </span>
                </button>

                <span className="font-mono-tech text-[11px] text-[#595959]">
                  {SKILL_CATEGORIES[(activeIndex + 1) % total].shortTitle} next
                </span>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#111111] bg-[#111111] px-3.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  <span>
                    Next<span className="sr-only"> skill domain</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Panel: Focused Skill List */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCategory.id}
                  id={`skill-panel-${activeCategory.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${activeCategory.id}`}
                  initial={{ opacity: 0, x: direction > 0 ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -14 : 14 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE.editorial }}
                >
                  <div className="pb-5">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#595959]">
                      {activeCategory.tagline}
                    </p>
                  </div>

                  {/* Animated divider */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.32, ease: MOTION_EASE.editorial }}
                    className="h-px origin-left bg-[#111111]"
                  />

                  <ul className="divide-y divide-[#DADADA]">
                    {activeCategory.items.map((item, i) => {
                      const dots = TIER_DOTS[item.tier];
                      return (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.24,
                            delay: 0.03 + i * 0.03,
                            ease: MOTION_EASE.editorial,
                          }}
                          className="group py-4 transition-colors hover:bg-[#FAFAFA]"
                        >
                          <div className="flex items-start justify-between gap-4 rounded-lg px-2 py-0.5 transition-transform duration-200 group-hover:translate-x-1">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[15px] font-semibold text-[#111111] sm:text-base">
                                  {item.name}
                                </span>
                                {item.projectSlug && (
                                  <Link
                                    href={`/projects/${item.projectSlug}`}
                                    className="inline-flex items-center gap-0.5 rounded-full border border-[#DADADA] bg-white px-2 py-0.5 font-mono-tech text-[10px] text-[#595959] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                                  >
                                    <span>Work</span>
                                    <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                                  </Link>
                                )}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#595959] sm:text-[13px]">
                                {item.summary}
                              </p>
                            </div>

                            <div className="flex shrink-0 flex-col items-end gap-1 pt-1">
                              <div
                                className="flex items-center gap-1"
                                role="img"
                                aria-label={`Experience level: ${SKILL_TIER_LABELS[item.tier]}`}
                              >
                                {[1, 2, 3].map((dot) => (
                                  <span
                                    key={dot}
                                    className={`h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-110 ${
                                      dot <= dots ? "bg-[#111111]" : "bg-[#E0E0E0]"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="font-mono-tech text-[10px] text-[#595959]">
                                {SKILL_TIER_LABELS[item.tier]}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Domain Progress Hairline (GPU scaleX) */}
          <div className="h-[2px] w-full bg-[#EFEFEF]" aria-hidden="true">
            <motion.div
              className="h-full w-full origin-left bg-[#111111]"
              animate={{ scaleX: (activeIndex + 1) / total }}
              transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
            />
          </div>
        </div>

        {!standalone && (
          <div className="mt-9 flex justify-center">
            <Link href="/skills" className="btn-mono-outline group">
              <span>Explore Skills Page</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
