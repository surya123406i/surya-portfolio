import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FreelanceExperience } from "@/components/FreelanceExperience";
import { Magnetic } from "@/components/Magnetic";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Freelance Web, Full-Stack & AI Development",
  description:
    "Work with Hikaru (Surya Praveen Vadapalli) for website development, full-stack web apps, AI integration, and maintenance.",
};

export default function FreelancePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="border-b border-[#DADADA] bg-white pt-10 pb-20 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#595959] hover:text-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {PROFILE.brand} Portfolio</span>
            </Link>

            <div className="mt-8 max-w-4xl">
              <span className="inline-flex items-center rounded-full border border-[#111111] px-3.5 py-1 font-mono text-xs font-medium text-[#111111]">
                {PROFILE.brand} · Independent Software &amp; Web Studio
              </span>

              <h1 className="font-display mt-6 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
                Have an idea? Let&apos;s build something meaningful.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#595959] sm:text-lg">
                I design and develop modern digital experiences, web applications and technology
                solutions that help businesses move forward.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a href="#enquiry" className="btn-mono-primary group">
                    <span>Start a Project</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href="#services" className="btn-mono-outline group">
                    <span>Explore Services</span>
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        <FreelanceExperience />
      </main>
      <Footer />
    </>
  );
}
