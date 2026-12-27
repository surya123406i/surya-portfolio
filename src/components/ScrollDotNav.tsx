"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";

interface SectionItem {
  id: string;
  step: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: "top", step: "00", label: "Overview" },
  { id: "about", step: "01", label: "About" },
  { id: "process", step: "02", label: "Process" },
  { id: "projects", step: "03", label: "Projects" },
  { id: "skills", step: "04", label: "Skills" },
  { id: "contact", step: "05", label: "Contact" },
];

export function ScrollDotNav() {
  const [activeId, setActiveId] = useState<string>("top");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [pastTop, setPastTop] = useState<boolean>(false);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasInitializedRef = useRef<boolean>(false);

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
    let rafId = 0;

    const computeScrollState = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - winHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      setScrollProgress(progress);
      setPastTop(scrollY > 80);

      if (scrollY + winHeight >= docHeight - 24) {
        setActiveId(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const triggerY = winHeight * 0.38;
      let current = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeScrollState);

      if (!hasInitializedRef.current) {
        hasInitializedRef.current = true;
        if (window.scrollY <= 24) return;
      }

      if (window.scrollY > 24) {
        setIsScrolling(true);
        if (scrollIdleTimerRef.current) {
          clearTimeout(scrollIdleTimerRef.current);
        }
        scrollIdleTimerRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 1600);
      } else {
        setIsScrolling(false);
      }
    };

    computeScrollState();
    hasInitializedRef.current = true;

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", computeScrollState, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", computeScrollState);
    };
  }, []);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
  };

  const activeIndex = Math.max(
    0,
    SECTIONS.findIndex((s) => s.id === activeId)
  );
  const revealAll = isScrolling || isHovered || isFocused;

  return (
    <nav
      aria-label="Section progress"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      className="pointer-events-none fixed top-1/2 right-3.5 z-40 hidden -translate-y-1/2 flex-col items-end md:flex xl:right-6"
    >
      <div className="pointer-events-auto relative flex flex-col items-end gap-1 py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[22px] right-[11px] bottom-[22px] w-[1.5px] overflow-hidden rounded-full bg-[#DADADA]"
        >
          <div
            className="w-full rounded-full bg-[#111111] transition-[height] duration-150 ease-out"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>

        {SECTIONS.map((section, idx) => {
          const isActive = section.id === activeId;
          const isPassed = idx < activeIndex;
          const showLabel = revealAll || (pastTop && isActive);

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => handleNavigate(e, section.id)}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex h-7 items-center justify-end gap-2.5 focus-visible:outline-offset-2"
            >
              {!showLabel && (
                <span className="sr-only">
                  {section.step} {section.label}
                </span>
              )}

              <AnimatePresence>
                {showLabel && (
                  <motion.span
                    initial={{ opacity: 0, x: 10, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 8, scale: 0.96 }}
                    transition={{
                      duration: 0.2,
                      delay: revealAll ? idx * 0.02 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`items-center gap-1.5 rounded-full border px-3 py-1 leading-none whitespace-nowrap shadow-[0_4px_14px_rgba(17,17,17,0.06)] transition-colors ${
                      !revealAll && isActive ? "hidden xl:inline-flex" : "inline-flex"
                    } ${
                      isActive
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#DADADA] bg-white/95 text-[#595959] group-hover:border-[#111111] group-hover:text-[#111111]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "text-[#DADADA]" : "text-[#6E6E6E]"
                      }`}
                    >
                      {section.step}
                    </span>{" "}
                    <span className="font-sans text-xs font-medium">
                      {section.label}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>

              <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? "h-2.5 w-2.5 bg-[#111111] ring-4 ring-[#111111]/12"
                      : isPassed
                      ? "h-2 w-2 border border-[#111111] bg-[#111111]/65 group-hover:scale-125"
                      : "h-2 w-2 border border-[#BDBDBD] bg-white group-hover:scale-125 group-hover:border-[#111111]"
                  }`}
                />
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
