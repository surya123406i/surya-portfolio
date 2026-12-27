"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { MOTION_EASE, SCROLL_TRIGGER_DEFAULTS } from "@/lib/motion";
import { PROFILE } from "@/data/profile";
import { WordReveal } from "./ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_TEXT =
  "I'm Surya Praveen, a Computer Science student specializing in AI & ML, with interests in cybersecurity, penetration testing, and full-stack development. I enjoy building practical software, identifying security vulnerabilities, and exploring emerging technologies.";

const FOCUS_TRACKS = [
  "Cybersecurity",
  "AI / ML",
  "Programming",
  "Web Dev",
  "Android Dev",
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Hairline rule draw
      gsap.fromTo(
        "[data-about-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: section,
            start: SCROLL_TRIGGER_DEFAULTS.start,
            once: SCROLL_TRIGGER_DEFAULTS.once,
          },
        }
      );

      // Scroll-scrubbed ink darkening for the statement paragraph (WCAG AA compliant at every frame)
      const words = textEl.querySelectorAll<HTMLElement>("[data-illuminate]");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { color: "#707070" },
          {
            color: "#111111",
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: textEl,
              start: "top 86%",
              end: "bottom 58%",
              scrub: 0.6,
            },
          }
        );
      }

      // Metadata strip stagger reveal
      gsap.from("[data-about-meta]", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-about-meta-wrap]",
          start: "top 90%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const words = ABOUT_TEXT.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-b border-[#DADADA] bg-[#FAFAFA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top meta bar with animated hairline */}
        <div className="flex items-center gap-4">
          <span className="font-mono-tech shrink-0 text-xs font-medium text-[#595959]">
            01
          </span>
          <div
            data-about-rule=""
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-[#DADADA]"
          />
          <span className="font-mono-tech shrink-0 text-[11px] text-[#595959]">
            {PROFILE.location.city}, {PROFILE.location.country}
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Strong Editorial Heading */}
          <div className="lg:col-span-4">
            <WordReveal
              id="about-heading"
              text="About"
              as="h2"
              className="font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl"
            />
            <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-[#595959]">
              B.Tech CSE (AI &amp; ML) undergraduate building, breaking, and securing practical
              systems.
            </p>
          </div>

          {/* Right column: Illuminated statement + minimal verified snapshot */}
          <div className="lg:col-span-8">
            <p
              ref={textRef}
              className="text-xl leading-relaxed font-medium tracking-[-0.015em] text-[#111111] sm:text-2xl sm:leading-[1.52]"
            >
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} data-illuminate="">
                  {word}
                  {idx < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            {/* Minimal verified identity strip + interactive focus pills */}
            <div data-about-meta-wrap="">
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#DADADA] pt-7 sm:grid-cols-3">
                <div data-about-meta="">
                  <p className="font-mono-tech text-[11px] text-[#595959]">
                    Institution
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#111111]">
                    CMRIT, Hyderabad
                  </p>
                </div>
                <div data-about-meta="">
                  <p className="font-mono-tech text-[11px] text-[#595959]">
                    Standing
                  </p>
                  <p className="font-mono-tech mt-1 text-sm font-semibold text-[#111111]">
                    {PROFILE.education.cgpa} CGPA · &apos;28
                  </p>
                </div>
                <div data-about-meta="" className="col-span-2 sm:col-span-1">
                  <p className="font-mono-tech text-[11px] text-[#595959]">
                    Focus Order
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#111111]">
                    Security → AI → Systems
                  </p>
                </div>
              </div>

              {/* Subtle interactive focus pills */}
              <div
                className="mt-6 flex flex-wrap gap-2"
                aria-label="Core areas of interest"
              >
                {FOCUS_TRACKS.map((track, idx) => (
                  <motion.a
                    key={track}
                    href="#skills"
                    data-about-meta=""
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease: MOTION_EASE.editorial }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DADADA] bg-white px-3 py-1 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <span className="font-mono-tech text-[10px] opacity-60">
                      0{idx + 1}
                    </span>
                    <span>{track}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
