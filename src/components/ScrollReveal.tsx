"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_STAGGER,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function WordReveal({
  text,
  as: Tag = "h2",
  className = "",
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const ctx = gsap.context(() => {
      gsap.from(words, {
        y: 22,
        opacity: 0,
        duration: MOTION_DURATIONS.medium,
        stagger: MOTION_STAGGER.words,
        ease: MOTION_EASE.gsapEditorial,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: SCROLL_TRIGGER_DEFAULTS.start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span data-word="" className="inline-block">
            {word}
          </span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

export function ClipReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.85, y: 14 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: MOTION_DURATIONS.medium,
          ease: MOTION_EASE.gsapEditorial,
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: SCROLL_TRIGGER_DEFAULTS.start,
            once: SCROLL_TRIGGER_DEFAULTS.once,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
