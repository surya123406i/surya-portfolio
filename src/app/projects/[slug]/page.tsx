import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderGit2,
  Image as ImageIcon,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ClipReveal } from "@/components/ScrollReveal";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — Execution Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;
  const isCompleted = project.status === "Completed";

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white pt-10 pb-20 sm:pt-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/projects"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#595959] hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="mt-6 border-b border-[#DADADA] pb-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#595959]">
                {project.category} · {project.year}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] ${
                  isCompleted
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#DADADA] bg-[#FAFAFA] text-[#111111]"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Clock className="h-3 w-3" aria-hidden="true" />
                )}
                <span>Status: {project.status}</span>
              </span>
            </div>

            <h1 className="font-display mt-4 text-4xl font-extrabold text-[#111111] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-[#595959]">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#595959]">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#DADADA] bg-[#FAFAFA] px-3 py-1 font-mono text-xs text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>

          {/* 01 Problem & 02 Research */}
          <section className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                01 · Problem
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.problem}
              </p>
            </div>

            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                02 · Research
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.research}
              </p>
            </div>
          </section>

          {/* 03 Requirements & 04 Planning */}
          <section className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                03 · Requirements
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#111111]">
                {project.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                04 · Planning
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.planning}
              </p>
            </div>
          </section>

          {/* 05 Architecture Schematic & Summary */}
          <section className="mt-8 space-y-6">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                05 · System Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.architectureSummary}
              </p>
            </div>

            <ClipReveal>
              <ArchitectureDiagram
                nodes={project.architectureNodes}
                title={project.title}
              />
            </ClipReveal>
          </section>

          {/* 06 Technology Decisions & Trade-offs */}
          <section className="mt-8 mono-card p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
              06 · Technology Decisions &amp; Trade-offs
            </h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {project.technicalDecisions.map((dec) => (
                <div
                  key={dec.title}
                  className="rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-4"
                >
                  <h3 className="text-sm font-bold text-[#111111]">
                    {dec.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#111111]">
                    {dec.detail}
                  </p>
                  <p className="mt-2 border-t border-[#DADADA] pt-2 font-mono text-[11px] leading-relaxed text-[#595959]">
                    Trade-off: {dec.tradeoff}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 07 Implementation & 08 Challenges */}
          <section className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                07 · Implementation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.implementation}
              </p>
            </div>

            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                08 · Challenges Encountered
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.challenges}
              </p>
            </div>
          </section>

          {/* 09 Debugging & 10 Testing */}
          <section className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                09 · Debugging Strategy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.debugging}
              </p>
            </div>

            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                10 · Testing &amp; Validation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.testing}
              </p>
            </div>
          </section>

          {/* 11 Outcome & 12 Future Improvements */}
          <section className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                11 · Actual Outcome
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.outcome}
              </p>
            </div>

            <div className="mono-card p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#595959]">
                12 · Future Improvements
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.futureImprovements}
              </p>
            </div>
          </section>

          {/* Verification, Screenshots & Repo Transparency */}
          <section className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="mono-card flex flex-col justify-between bg-[#FAFAFA] p-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111]">
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Visual Captures &amp; Verification</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#595959]">
                  {project.screenshotNote}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#595959]">
                {project.verificationNote}
              </p>
            </div>

            <div className="mono-card flex flex-col justify-between bg-[#FAFAFA] p-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111]">
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>Repository &amp; Live Demo</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#595959]">
                  {project.links.placeholderReason}
                </p>
              </div>
              {(project.links.github || project.links.live) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#111111] bg-white px-3 py-1 font-mono text-[11px] text-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      GitHub
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#111111] bg-white px-3 py-1 font-mono text-[11px] text-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#DADADA] pt-8"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{prevProject.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:underline"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
