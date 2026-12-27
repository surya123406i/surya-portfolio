"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SCROLL_TRIGGER_DEFAULTS } from "@/lib/motion";
import { WordReveal } from "./ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

interface PortfolioProject {
  number: string;
  title: string;
  description: string;
  caseStudyHref?: string;
}

const SELECTED_PROJECTS: readonly PortfolioProject[] = [
  {
    number: "01",
    title: "JanaSankalp",
    description:
      "A civic-tech platform designed to support civic engagement and community issue reporting.",
  },
  {
    number: "02",
    title: "Bitcoin Transaction Monitoring System",
    description:
      "A cybersecurity investigation platform that monitors Bitcoin transactions and network activity to identify suspicious behavior and anomalies.",
    caseStudyHref: "/projects/bitcoin-intelligence",
  },
  {
    number: "03",
    title: "AI-Powered BTC/USDT Trading System",
    description:
      "An AI-powered cryptocurrency trading analysis system designed to analyze market conditions and generate trading predictions.",
  },
  {
    number: "04",
    title: "Maa Tarini Xerox & Stationery",
    description:
      "A Xerox and stationery web application that allows customers to upload documents, place printing orders and track their requests.",
    caseStudyHref: "/projects/xerox-platform",
  },
];

export function ProjectsSection({
  showAllByDefault = false,
}: {
  showAllByDefault?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-project-row]", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-project-list]",
          start: SCROLL_TRIGGER_DEFAULTS.start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Projects"
      className="border-b border-[#DADADA] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {!showAllByDefault && (
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <WordReveal
              text="Projects"
              as="h2"
              className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl"
            />
            <span className="font-mono-tech text-xs text-[#595959]">
              04 selected
            </span>
          </div>
        )}

        <div
          data-project-list=""
          className="divide-y divide-[#DADADA] border-t border-b border-[#DADADA]"
        >
          {SELECTED_PROJECTS.map((project) => (
            <article
              key={project.number}
              data-project-row=""
              className="group relative grid gap-3 py-7 transition-colors duration-200 hover:bg-white sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:px-3"
            >
              <div className="flex items-baseline gap-4 transition-transform duration-200 group-hover:translate-x-1 sm:col-span-5">
                <span className="font-mono-tech text-xs text-[#595959] transition-colors group-hover:text-[#111111]">
                  {project.number}
                </span>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {project.title}
                </h3>
              </div>

              <div className="sm:col-span-7">
                <p className="text-sm leading-relaxed text-[#595959] sm:text-[15px]">
                  {project.description}
                </p>
                {project.caseStudyHref && (
                  <Link
                    href={project.caseStudyHref}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#111111] underline decoration-[#DADADA] underline-offset-4 transition-colors hover:decoration-[#111111]"
                  >
                    <span>Case study</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
