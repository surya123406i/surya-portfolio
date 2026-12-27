"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const [istTime, setIstTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.location.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-[#DADADA] bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-[#DADADA] pb-10 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/freelance"
                className="inline-flex items-center gap-1 rounded-full border border-[#111111] px-3.5 py-1 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <span>{PROFILE.brand}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <span className="text-sm font-semibold text-[#111111]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#595959]">
              {PROFILE.location.city}, {PROFILE.location.country} ·{" "}
              <span className="font-mono text-xs text-[#111111]">
                {istTime} {PROFILE.location.tzLabel}
              </span>
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#DADADA] bg-white px-4 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#595959] sm:flex-row sm:items-center">
          <p>
            Built with Next.js, TypeScript, Tailwind CSS &amp; Motion. Verified project facts;
            missing URLs and credentials are marked as placeholders.
          </p>
          <div className="flex flex-wrap gap-5 font-medium text-[#111111]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/freelance" className="hover:underline">
              Freelance
            </Link>
            <Link href="/projects" className="hover:underline">
              Projects
            </Link>
            <Link href="/skills" className="hover:underline">
              Skills
            </Link>
            <Link href="/labs" className="hover:underline">
              Labs
            </Link>
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
