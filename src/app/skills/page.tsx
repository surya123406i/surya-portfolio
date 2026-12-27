import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SkillsSection } from "@/components/SkillsSection";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Cybersecurity, AI/ML, Programming, Web Development, and Android Development capabilities used by Hikaru.",
};

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="border-b border-[#DADADA] bg-white pt-10 pb-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#595959] transition-colors hover:text-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {PROFILE.brand} Home</span>
            </Link>
            <h1 className="font-display mt-5 text-4xl font-extrabold text-[#111111] sm:text-5xl">
              Skills &amp; Focus Order
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#595959]">
              Cybersecurity first, followed by AI &amp; ML, Programming, Web Development, and
              Android Development.
            </p>
          </div>
        </div>
        <SkillsSection standalone />
      </main>
      <Footer />
    </>
  );
}
