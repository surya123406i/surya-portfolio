"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MOTION_DURATIONS, MOTION_EASE, MOTION_SPRINGS } from "@/lib/motion";

interface ParticlePoint {
  x: number;
  y: number;
  r: number;
  a: number;
  e: number;
}

interface MorphParticle extends ParticlePoint {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  phase: number;
  delay: number;
}

const HERO_GREETINGS = [
  `Hi, I'm ${PROFILE.brand}`,
  "CMRIT ’28 · 8.24 CGPA",
  "Built SIH26146 & More",
  "Open for Freelance",
];

function HandWaveIcon({ active }: { active: boolean }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={active ? { rotate: [0, 16, -10, 12, 0] } : { rotate: 0 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      style={{ transformOrigin: "70% 80%" }}
      className="shrink-0 text-[#111111]"
    >
      <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </motion.svg>
  );
}

function CodeBracketsIcon() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-[#595959]"
    >
      <polyline points="7 3 2 8 7 13" />
      <polyline points="17 3 22 8 17 13" />
      <line x1="14" y1="2" x2="10" y2="14" />
    </svg>
  );
}

function sampleLetterTargets(
  count: number
): { tx: number; ty: number }[] {
  const off = document.createElement("canvas");
  const w = 620;
  const h = 180;
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  if (!octx) {
    return Array.from({ length: count }, (_, i) => ({
      tx: 0.12 + ((i % 45) / 45) * 0.76,
      ty: 0.40 + (Math.floor(i / 45) / (count / 45)) * 0.32,
    }));
  }

  octx.clearRect(0, 0, w, h);
  octx.fillStyle = "#000000";
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.font = "800 74px 'Plus Jakarta Sans', system-ui, sans-serif";
  octx.fillText("SURYA", w / 2, 48);
  octx.font = "800 58px 'Plus Jakarta Sans', system-ui, sans-serif";
  octx.fillText("VADAPALLI", w / 2, 122);

  const img = octx.getImageData(0, 0, w, h).data;
  const hits: { tx: number; ty: number }[] = [];

  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const a = img[(y * w + x) * 4 + 3];
      if (a > 115) {
        hits.push({
          tx: 0.05 + (x / w) * 0.90,
          ty: 0.33 + (y / h) * 0.40,
        });
      }
    }
  }

  if (hits.length === 0) {
    return Array.from({ length: count }, () => ({ tx: 0.5, ty: 0.58 }));
  }

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = hits.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [hits[i], hits[j]] = [hits[j], hits[i]];
  }

  const picked = Array.from({ length: count }, (_, i) => hits[i % hits.length]);
  picked.sort((a, b) => a.tx - b.tx);
  return picked;
}

function PortraitMorphCanvas({
  pointerRef,
  scrollRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    fetch("/portrait-particles.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { pts: ParticlePoint[] } | null) => {
        if (cancelled || !data?.pts?.length) return;

        const isMobile = window.innerWidth < 640;
        const sourcePts = isMobile
          ? data.pts.filter((_, idx) => idx % 3 === 0)
          : data.pts;

        // Sort portrait points left-to-right so particles stream downward into matching letter columns
        const sortedPts = [...sourcePts].sort((a, b) => a.x - b.x);
        const letterTargets = sampleLetterTargets(sortedPts.length);

        const pts: MorphParticle[] = sortedPts.map((p, idx) => {
          const seed = Math.sin(idx * 19.37) * 43758.5453;
          const rand = seed - Math.floor(seed);
          const scatterAngle = rand * Math.PI * 2;
          const scatterDist = 0.08 + rand * 0.14;
          return {
            ...p,
            sx: p.x + Math.cos(scatterAngle) * scatterDist,
            sy: p.y + Math.sin(scatterAngle) * scatterDist,
            tx: letterTargets[idx].tx,
            ty: letterTargets[idx].ty,
            phase: rand * Math.PI * 2,
            delay: (1 - p.y) * 0.16 + rand * 0.08,
          };
        });

        const resize = () => {
          const rect = canvas.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.max(1, Math.round(rect.width * dpr));
          canvas.height = Math.max(1, Math.round(rect.height * dpr));
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          return { w: rect.width, h: rect.height };
        };

        let dims = resize();
        const start = performance.now();

        const render = (now: number) => {
          const elapsed = (now - start) / 1000;
          const revealT = reducedMotion ? 1 : Math.min(1, elapsed / 0.9);
          const easeReveal = 1 - Math.pow(1 - revealT, 3);

          // Scroll progress: 0 -> 1 across Hero sticky runway
          // Morph phase runs from p = 0.08 -> 0.72
          const sp = reducedMotion ? 0 : scrollRef.current;
          const morphGlobal = Math.min(1, Math.max(0, (sp - 0.08) / 0.64));

          const { w, h } = dims;
          ctx.clearRect(0, 0, w, h);

          const mx = (pointerRef.current.x * 0.5 + 0.5) * w;
          const my = (pointerRef.current.y * 0.5 + 0.5) * h;
          const pointerActive =
            Math.abs(pointerRef.current.x) > 0.01 ||
            Math.abs(pointerRef.current.y) > 0.01;

          for (const p of pts) {
            // Local staggered morph progress (0 = portrait dot, 1 = HIKARU letter dot)
            const localM = Math.min(
              1,
              Math.max(0, (morphGlobal - p.delay * 0.45) / (1 - p.delay * 0.45))
            );
            const easeM =
              localM < 0.5
                ? 4 * localM * localM * localM
                : 1 - Math.pow(-2 * localM + 2, 3) / 2;

            // Portrait position (converged on load)
            const px0 = (p.sx + (p.x - p.sx) * easeReveal) * w;
            const py0 = (p.sy + (p.y - p.sy) * easeReveal) * h;

            // Target letter position (HIKARU in lower center)
            const tx0 = p.tx * w;
            const ty0 = p.ty * h;

            // Mid-flight downward cascade swirl
            const arcBell = Math.sin(easeM * Math.PI);
            const swirlX = Math.sin(p.phase + easeM * 4.5) * 18 * arcBell;
            const cascadeY = arcBell * 24;

            let x = px0 + (tx0 - px0) * easeM + swirlX;
            let y = py0 + (ty0 - py0) * easeM + cascadeY;

            // Subtle ambient shimmer & edge pointer deflection
            if (!reducedMotion && (p.e === 1 || easeM > 0.05)) {
              const shimmerAmp = easeM > 0.85 ? 0.6 : 1.8;
              y += Math.sin(elapsed * 1.4 + p.phase) * shimmerAmp;
              x += Math.cos(elapsed * 1.1 + p.phase) * (shimmerAmp * 0.7);

              if (pointerActive && (p.e === 1 || easeM > 0.2)) {
                const vx = x - mx;
                const vy = y - my;
                const dist = Math.hypot(vx, vy);
                if (dist > 1 && dist < 105) {
                  const push = (1 - dist / 105) * 11;
                  x += (vx / dist) * push;
                  y += (vy / dist) * push;
                }
              }
            }

            // Particle visibility:
            // On initial load, particles converge neatly into the crisp stippled portrait
            // and step back to transparent so portrait-hikaru.webp renders cleanly without patchy blocks.
            // On pointer hover near edges or scroll morph (p > 0.08), stippled particles activate and stream into SURYA VADAPALLI.
            const restBase = Math.max(0, 1 - easeReveal * 1.0);
            const hoverSpark =
              pointerActive && p.e === 1 && !reducedMotion
                ? Math.max(
                    0,
                    (1 - Math.hypot(x - mx, y - my) / 110) * 0.45
                  )
                : 0;

            const morphBoost = Math.sin(
              Math.min(1, morphGlobal * 1.2) * (Math.PI * 0.5)
            );
            const alpha = Math.min(0.94, restBase + hoverSpark + morphBoost * 0.92);
            if (alpha <= 0.03) continue;

            const radius = p.r * (0.55 + morphBoost * 0.38);
            ctx.fillStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }

          if (!reducedMotion) {
            rafId = requestAnimationFrame(render);
          }
        };

        const onResize = () => {
          dims = resize();
          if (reducedMotion) render(performance.now());
        };
        window.addEventListener("resize", onResize, { passive: true });
        rafId = requestAnimationFrame(render);

        return () => {
          window.removeEventListener("resize", onResize);
        };
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [pointerRef, scrollRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}

function AnimatedTypewriterMicro({
  phrases,
  delayMs = 400,
  intervalMs = 4400,
  reducedMotion,
  className = "",
  showCursor = true,
}: {
  phrases: string[];
  delayMs?: number;
  intervalMs?: number;
  reducedMotion: boolean;
  className?: string;
  showCursor?: boolean;
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(() =>
    reducedMotion ? phrases[0].length : 0
  );

  useEffect(() => {
    if (reducedMotion) return;

    const currentPhrase = phrases[phraseIdx];
    let charTimer: ReturnType<typeof setTimeout>;

    const startTimeout = setTimeout(() => {
      let step = 0;
      const tick = () => {
        step += 1;
        setCharCount(step);
        if (step < currentPhrase.length) {
          charTimer = setTimeout(tick, 38);
        }
      };
      tick();
    }, phraseIdx === 0 ? delayMs : 60);

    const cycleTimeout =
      phrases.length > 1
        ? setTimeout(() => {
            setCharCount(0);
            setPhraseIdx((prev) => (prev + 1) % phrases.length);
          }, intervalMs)
        : undefined;

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(charTimer);
      if (cycleTimeout) clearTimeout(cycleTimeout);
    };
  }, [phraseIdx, phrases, delayMs, intervalMs, reducedMotion]);

  const activeText = reducedMotion
    ? phrases[0]
    : phrases[phraseIdx].slice(0, charCount);

  return (
    <span className={`inline-flex items-center whitespace-pre ${className}`}>
      <span>{activeText}</span>
      {showCursor && !reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[11px] w-[5px] animate-pulse bg-[#595959]"
        />
      )}
    </span>
  );
}

const LEFT_TERM_PHRASES = ["> ./build", "> ./test --strict", "> ./secure"];
const LEFT_SUDO_PHRASES = ["$ sudo hack", "$ audit --edge", "$ verify --local"];
const LEFT_FN_PHRASES = [
  "def build():\n    return impact",
  "def secure():\n    return verified",
];
const RIGHT_AIML_PHRASES = ["AI/ML", "Ollama · RAG", "scikit-learn"];
const RIGHT_SEC_PHRASES = ["Cybersecurity", "Arch · AppSec", "Zero Cloud"];
const RIGHT_FS_PHRASES = ["Full-Stack", "Next.js · Node", "DuckDB · API"];
const RIGHT_DEPLOY_PHRASES = ["> deploy", "> release verified", "> status 200"];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01#/_<>";

function AnimatedScrambleMicro({
  phrases,
  delayMs = 500,
  intervalMs = 5200,
  reducedMotion,
  className = "",
}: {
  phrases: string[];
  delayMs?: number;
  intervalMs?: number;
  reducedMotion: boolean;
  className?: string;
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [display, setDisplay] = useState(phrases[0]);

  useEffect(() => {
    if (reducedMotion) return;

    const target = phrases[phraseIdx];
    let frameTimer: ReturnType<typeof setInterval>;

    const startTimeout = setTimeout(() => {
      let iteration = 0;
      frameTimer = setInterval(() => {
        setDisplay(
          target
            .split("")
            .map((char, idx) => {
              if (char === " " || char === "/" || char === "·") return char;
              if (idx < iteration) return target[idx];
              return SCRAMBLE_CHARS[
                (idx + Math.floor(iteration * 3)) % SCRAMBLE_CHARS.length
              ];
            })
            .join("")
        );
        iteration += 0.45;
        if (iteration >= target.length) {
          clearInterval(frameTimer);
          setDisplay(target);
        }
      }, 32);
    }, phraseIdx === 0 ? delayMs : 50);

    const cycleTimeout =
      phrases.length > 1
        ? setTimeout(() => {
            setPhraseIdx((prev) => (prev + 1) % phrases.length);
          }, intervalMs)
        : undefined;

    return () => {
      clearTimeout(startTimeout);
      clearInterval(frameTimer);
      if (cycleTimeout) clearTimeout(cycleTimeout);
    };
  }, [phraseIdx, phrases, delayMs, intervalMs, reducedMotion]);

  return <span className={className}>{reducedMotion ? phrases[0] : display}</span>;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  // Direct DOM refs for 60fps zero-re-render scroll scrubbing
  const headlineRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);
  const leftLabelsRef = useRef<HTMLDivElement>(null);
  const rightLabelsRef = useRef<HTMLDivElement>(null);
  const letterWordmarkRef = useRef<HTMLDivElement>(null);

  const [greetingIdx, setGreetingIdx] = useState(0);
  const [waveTick, setWaveTick] = useState(false);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const applyScrollTransforms = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = p;

      // 1. Portrait photo moves down and disappears as it converts into letters (p: 0.08 -> 0.52)
      if (portraitImgRef.current) {
        const photoFade = Math.max(0, 1 - Math.max(0, p - 0.06) * 2.35);
        const dropY = p * 125;
        const shrink = 1 - p * 0.14;
        const px = pointerRef.current.x * 7;
        const py = pointerRef.current.y * 5;
        portraitImgRef.current.style.opacity = photoFade.toFixed(3);
        portraitImgRef.current.style.transform = `translate3d(${px}px, ${py + dropY}px, 0) scale(${shrink})`;
      }

      // 2. Headline stays high-contrast & gently shifts upward as letters emerge
      if (headlineRef.current) {
        const headY = -p * 14;
        headlineRef.current.style.transform = `translate3d(0, ${headY}px, 0)`;
      }

      // 3. Circular halo drifts slightly and softens as letters form
      if (ringRef.current) {
        const ringOpacity = Math.max(0.18, 1 - p * 0.9);
        const rx = -pointerRef.current.x * 5;
        const ry = -pointerRef.current.y * 4 + p * 36;
        ringRef.current.style.opacity = ringOpacity.toFixed(3);
        ringRef.current.style.transform = `translate3d(calc(-50% + ${rx}px), ${ry}px, 0)`;
      }

      // 4. Side annotations fade cleanly out of the way during metamorphosis
      const labelFade = Math.max(0, 1 - p * 2.8);
      const lx = pointerRef.current.x * 11;
      const ly = pointerRef.current.y * 8;
      if (leftLabelsRef.current) {
        leftLabelsRef.current.style.opacity = labelFade.toFixed(3);
        leftLabelsRef.current.style.visibility = labelFade <= 0.02 ? "hidden" : "visible";
        leftLabelsRef.current.style.transform = `translate3d(${lx - p * 20}px, ${ly}px, 0)`;
      }
      if (rightLabelsRef.current) {
        rightLabelsRef.current.style.opacity = labelFade.toFixed(3);
        rightLabelsRef.current.style.visibility = labelFade <= 0.02 ? "hidden" : "visible";
        rightLabelsRef.current.style.transform = `translate3d(${lx + p * 20}px, ${ly}px, 0)`;
      }

      // 5. Subtitle cue reveals cleanly beneath the stippled particle "HIKARU" letters
      if (letterWordmarkRef.current) {
        const wordOpacity = Math.min(1, Math.max(0, (p - 0.62) / 0.25));
        const wordY = (1 - wordOpacity) * 14;
        letterWordmarkRef.current.style.opacity = wordOpacity.toFixed(3);
        letterWordmarkRef.current.style.visibility = wordOpacity <= 0.02 ? "hidden" : "visible";
        letterWordmarkRef.current.style.transform = `translate3d(0, ${wordY}px, 0)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(applyScrollTransforms);
    };

    applyScrollTransforms();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };

    const p = scrollProgressRef.current;
    if (portraitImgRef.current) {
      const dropY = p * 125;
      const shrink = 1 - p * 0.14;
      portraitImgRef.current.style.transform = `translate3d(${pointerRef.current.x * 7}px, ${
        pointerRef.current.y * 5 + dropY
      }px, 0) scale(${shrink})`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(calc(-50% + ${
        -pointerRef.current.x * 5
      }px), ${-pointerRef.current.y * 4 + p * 36}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const handleGreetingClick = () => {
    setGreetingIdx((prev) => (prev + 1) % HERO_GREETINGS.length);
    setWaveTick(true);
    setTimeout(() => setWaveTick(false), 700);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative border-b border-[#DADADA] bg-white ${
        reducedMotion ? "py-12" : "min-h-[190vh] sm:min-h-[210vh]"
      }`}
    >
      {/* Sticky Viewport Stage for Scroll-Driven Portrait -> Letters Metamorphosis */}
      <div
        className={`${
          reducedMotion
            ? ""
            : "sticky top-[72px] flex min-h-[calc(100dvh-72px)] flex-col justify-center overflow-hidden"
        } pt-4 pb-10 sm:pt-6 sm:pb-14`}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          {/* Headline & Subtitle */}
          <div ref={headlineRef} className="mx-auto max-w-4xl text-center">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl lg:text-[62px] lg:leading-[1.06]">
              <span className="block">
                {PROFILE.headlineLine1.split(" ").map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block overflow-hidden align-bottom"
                  >
                    <motion.span
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: MOTION_DURATIONS.medium,
                        delay: 0.06 + idx * 0.04,
                        ease: MOTION_EASE.editorial,
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                    {"\u00A0"}
                  </span>
                ))}
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: MOTION_DURATIONS.medium,
                      delay: 0.24,
                      ease: MOTION_EASE.editorial,
                    }}
                    className="inline-block font-bold italic text-[#777777]"
                  >
                    {PROFILE.headlineAccent}
                  </motion.span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: MOTION_DURATIONS.medium,
                    delay: 0.3,
                    ease: MOTION_EASE.editorial,
                  }}
                  className="inline-block"
                >
                  {PROFILE.headlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATIONS.medium,
                delay: 0.36,
                ease: MOTION_EASE.editorial,
              }}
              className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#595959] sm:text-base lg:text-lg"
            >
              {PROFILE.subtitle}
            </motion.p>
          </div>

          {/* Monochrome Portrait & Particle-to-Letters Morph Stage */}
          <div className="relative mx-auto mt-6 flex max-w-[960px] flex-col items-center sm:mt-8">
            {/* Circular Spotlight Ring */}
            <div
              ref={ringRef}
              aria-hidden="true"
              style={{ transform: "translate3d(-50%, 0, 0)" }}
              className="pointer-events-none absolute top-2 left-1/2 z-0 h-[300px] w-[300px] sm:top-4 sm:h-[430px] sm:w-[430px] lg:h-[480px] lg:w-[480px]"
            >
              <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(17,17,17,0.04)_0%,rgba(17,17,17,0.015)_52%,transparent_72%)]" />
              <svg
                viewBox="0 0 500 500"
                fill="none"
                className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,#000_58%,transparent_96%)]"
              >
                <motion.circle
                  cx="250"
                  cy="250"
                  r="248"
                  stroke="#D4D4D4"
                  strokeWidth="1.25"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.25, ease: MOTION_EASE.editorial }}
                />
              </svg>
            </div>

            {/* LEFT FLOATING ANNOTATIONS (Animated Micro Texts + Handwritten Name) */}
            <div
              ref={leftLabelsRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-[33%] md:block"
            >
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.35 }}
                className="animate-float-slow font-mono-tech absolute top-[11%] left-[12%] text-xs text-[#595959]"
              >
                <AnimatedTypewriterMicro
                  phrases={LEFT_TERM_PHRASES}
                  delayMs={450}
                  intervalMs={4200}
                  reducedMotion={reducedMotion}
                />
              </motion.div>

              <div className="absolute top-[33%] left-[14%] flex flex-col items-start">
                <motion.span
                  initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                  animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.55, ease: MOTION_EASE.editorial }}
                  className="font-hand -rotate-12 text-2xl font-semibold text-[#111111] lg:text-[28px]"
                >
                  {PROFILE.shortName}
                </motion.span>
                <svg
                  width="82"
                  height="36"
                  viewBox="0 0 82 36"
                  fill="none"
                  className="mt-0.5 ml-10 text-[#111111]"
                >
                  <motion.path
                    d="M4 4C16 24 44 28 76 22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.75, ease: MOTION_EASE.editorial }}
                  />
                  <motion.path
                    d="M68 17L77 22L70 28"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.25, delay: 1.05 }}
                  />
                </svg>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="animate-float-slow-delayed font-mono-tech absolute top-[57%] left-[5%] text-xs text-[#595959]"
              >
                <AnimatedScrambleMicro
                  phrases={LEFT_SUDO_PHRASES}
                  delayMs={650}
                  intervalMs={5000}
                  reducedMotion={reducedMotion}
                />
              </motion.div>

              <motion.pre
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.6 }}
                className="animate-float-slow font-mono-tech absolute top-[72%] left-[10%] text-xs leading-relaxed text-[#595959]"
              >
                <AnimatedTypewriterMicro
                  phrases={LEFT_FN_PHRASES}
                  delayMs={850}
                  intervalMs={5600}
                  reducedMotion={reducedMotion}
                  showCursor={false}
                />
              </motion.pre>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.72 }}
                className="animate-float-slow-delayed absolute bottom-[6%] left-[14%]"
              >
                <CodeBracketsIcon />
              </motion.div>
            </div>

            {/* RIGHT FLOATING ANNOTATIONS (Animated Micro Texts + Tilted Hero Pill) */}
            <div
              ref={rightLabelsRef}
              className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-[33%] md:block"
            >
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.42 }}
                className="animate-float-slow font-mono-tech absolute top-[11%] right-[16%] text-xs text-[#595959]"
              >
                <AnimatedScrambleMicro
                  phrases={RIGHT_AIML_PHRASES}
                  delayMs={520}
                  intervalMs={4700}
                  reducedMotion={reducedMotion}
                />
              </motion.div>

              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.54 }}
                className="animate-float-slow-delayed font-mono-tech absolute top-[31%] right-[7%] text-xs text-[#595959]"
              >
                <AnimatedScrambleMicro
                  phrases={RIGHT_SEC_PHRASES}
                  delayMs={720}
                  intervalMs={5300}
                  reducedMotion={reducedMotion}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.55, y: 10, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: -3 }}
                transition={{
                  ...MOTION_SPRINGS.bubble,
                  delay: 0.85,
                }}
                className="pointer-events-auto absolute top-[45%] right-[14%] lg:right-[18%]"
              >
                <button
                  type="button"
                  onClick={handleGreetingClick}
                  title="Click to cycle status"
                  className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full rounded-bl-sm border-[1.5px] border-[#111111] bg-white px-4 py-1.5 text-sm font-semibold text-[#111111] shadow-[0_3px_0_#111111] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={greetingIdx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.18 }}
                    >
                      {HERO_GREETINGS[greetingIdx]}
                    </motion.span>
                  </AnimatePresence>
                  <HandWaveIcon active={waveTick} />
                </button>
              </motion.div>

              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.64 }}
                className="animate-float-slow font-mono-tech absolute top-[66%] right-[14%] text-xs text-[#595959]"
              >
                <AnimatedScrambleMicro
                  phrases={RIGHT_FS_PHRASES}
                  delayMs={900}
                  intervalMs={5900}
                  reducedMotion={reducedMotion}
                />
              </motion.div>

              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.74 }}
                className="animate-float-slow-delayed font-mono-tech absolute bottom-[10%] right-[16%] text-xs text-[#595959]"
              >
                <AnimatedTypewriterMicro
                  phrases={RIGHT_DEPLOY_PHRASES}
                  delayMs={1050}
                  intervalMs={4900}
                  reducedMotion={reducedMotion}
                />
              </motion.div>
            </div>

            {/* Center Portrait + Scroll Morph Particle Canvas + Emerging Letter Wordmark */}
            <div className="relative z-10 mx-auto w-[310px] sm:w-[420px] lg:w-[460px]">
              <motion.div
                ref={portraitImgRef}
                initial={{ opacity: 0.25, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: MOTION_EASE.editorial }}
              >
                <Image
                  src="/hikaru-portrait.png"
                  alt="Monochrome halftone portrait of Surya Praveen Vadapalli (Hikaru)"
                  width={1041}
                  height={1198}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 310px, (max-width: 1024px) 420px, 460px"
                  className="h-auto w-full select-none object-contain"
                />
              </motion.div>

              {/* Canvas Stipple Particle Metamorphosis: Portrait -> "HIKARU" */}
              <PortraitMorphCanvas
                pointerRef={pointerRef}
                scrollRef={scrollProgressRef}
                reducedMotion={reducedMotion}
              />

              {/* Supporting Subtitle Beneath Stippled Particle "SURYA VADAPALLI" Letters */}
              <div
                ref={letterWordmarkRef}
                aria-hidden="true"
                style={{ opacity: 0, visibility: "hidden" }}
                className="pointer-events-none absolute inset-x-0 bottom-[13%] z-30 flex flex-col items-center text-center"
              >
                <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#111111] uppercase sm:text-xs">
                  Hikaru · Build · Break · Analyze · Secure · Ship
                </span>
              </div>
            </div>

            {/* Compact Mobile Annotations (< md) */}
            <div className="mt-4 flex flex-col items-center gap-3 md:hidden">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <span className="font-hand -rotate-6 text-xl font-semibold text-[#111111]">
                  {PROFILE.shortName}
                </span>
                <button
                  type="button"
                  onClick={handleGreetingClick}
                  className="inline-flex items-center gap-1.5 rounded-full rounded-bl-sm border-[1.5px] border-[#111111] bg-white px-3.5 py-1 text-xs font-semibold text-[#111111] shadow-[0_2px_0_#111111]"
                >
                  <span>{HERO_GREETINGS[greetingIdx]}</span>
                  <HandWaveIcon active={waveTick} />
                </button>
              </div>
              <div className="font-mono-tech flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-[#595959]">
                <span>&gt; ./build</span>
                <span>$ sudo hack</span>
                <span>AI/ML</span>
                <span>Cybersecurity</span>
                <span>Full-Stack</span>
                <span>&gt; deploy</span>
              </div>
            </div>

            {/* Subtle Scroll Cue */}
            {!reducedMotion && (
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-[#595959]">
                <span>Scroll to dissolve portrait</span>
                <ArrowDown className="h-3 w-3 animate-bounce" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
