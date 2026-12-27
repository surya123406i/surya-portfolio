"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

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
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!finePointer) return;

    let active = false;
    let ringXTo: ((v: number) => void) | null = null;
    let ringYTo: ((v: number) => void) | null = null;
    let dotXTo: ((v: number) => void) | null = null;
    let dotYTo: ((v: number) => void) | null = null;

    const initQuickTo = () => {
      if (!ringRef.current || !dotRef.current || ringXTo) return;
      ringXTo = gsap.quickTo(ringRef.current, "x", {
        duration: 0.28,
        ease: "power3.out",
      });
      ringYTo = gsap.quickTo(ringRef.current, "y", {
        duration: 0.28,
        ease: "power3.out",
      });
      dotXTo = gsap.quickTo(dotRef.current, "x", {
        duration: 0.08,
        ease: "power2.out",
      });
      dotYTo = gsap.quickTo(dotRef.current, "y", {
        duration: 0.08,
        ease: "power2.out",
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!active) {
        active = true;
        setEnabled(true);
        requestAnimationFrame(() => {
          initQuickTo();
          ringXTo?.(e.clientX);
          ringYTo?.(e.clientY);
          dotXTo?.(e.clientX);
          dotYTo?.(e.clientY);
        });
      } else {
        initQuickTo();
        ringXTo?.(e.clientX);
        ringYTo?.(e.clientY);
        dotXTo?.(e.clientX);
        dotYTo?.(e.clientY);
      }

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest(
        'a, button, input, select, textarea, [role="tab"], [data-cursor="interactive"]'
      );
      setHovering(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      active = false;
      setEnabled(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ringRef}
        style={{
          marginLeft: -12,
          marginTop: -12,
          scale: pressed ? 0.85 : hovering ? 1.55 : 1,
        }}
        className={`fixed top-0 left-0 h-6 w-6 rounded-full border transition-[scale,border-color,background-color] duration-150 ${
          hovering
            ? "border-[#111111]/60 bg-[#111111]/5"
            : "border-[#111111]/25 bg-transparent"
        }`}
      />
      <div
        ref={dotRef}
        style={{
          marginLeft: -3,
          marginTop: -3,
          scale: hovering ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#111111] transition-[scale] duration-150"
      />
    </div>
  );
}
