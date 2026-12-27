"use client";

import { useState } from "react";
import { CheckCircle2, Clock, ArrowRight, ArrowUpRight, Check, Copy, Send, AlertCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  BUDGET_RANGES,
  FREELANCE_PROCESS,
  FREELANCE_SERVICES,
  PROJECT_TYPES,
} from "@/data/freelance";
import { PROFILE } from "@/data/profile";
import {
  buildDirectEmailLinks,
  validateContactInput,
  type DirectEmailLinks,
} from "@/lib/gmail";
import { Magnetic } from "./Magnetic";
import { WordReveal } from "./ScrollReveal";

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  "website-development": "Website Development",
  "frontend-development": "Frontend Development",
  "basic-backend-integration": "Basic Backend Integration",
  "website-maintenance": "Website Maintenance",
  "basic-seo": "Basic SEO Optimization",
  "website-security-basics": "Website Security Basics",
};

export function FreelanceExperience() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    FREELANCE_SERVICES[0].id
  );
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Enquiry Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[1]);
  const [description, setDescription] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [emailLinks, setEmailLinks] = useState<DirectEmailLinks | null>(null);

  const activeService =
    FREELANCE_SERVICES.find((s) => s.id === selectedServiceId) ??
    FREELANCE_SERVICES[0];

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
    if (SERVICE_TO_PROJECT_TYPE[id]) {
      setProjectType(SERVICE_TO_PROJECT_TYPE[id]);
    }
  };

  const handleScopeToForm = (id: string) => {
    handleSelectService(id);
    const el = document.getElementById("enquiry");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    setEmailLinks(null);

    const validationError = validateContactInput({
      name,
      email,
      message: description,
    });
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      topic: projectType,
      budget,
      message: description.trim(),
      source: "freelance-enquiry" as const,
    };

    const links = buildDirectEmailLinks({
      ...payload,
      sourceLabel: "Freelance Enquiry",
    });

    // Open Gmail compose synchronously inside the click gesture so popup blockers allow it.
    window.open(links.gmailUrl, "_blank", "noopener,noreferrer");

    setStatus("success");
    setEmailLinks(links);
    setFeedback(
      `Opening Gmail compose to ${PROFILE.contacts.email.value} — click Send there to finish.`
    );
    setName("");
    setEmail("");
    setDescription("");

    // Also deliver a server-side backup copy via /api/contact (non-blocking).
    void fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  };

  return (
    <>
      {/* Interactive Services Section */}
      <section
        id="services"
        className="border-b border-[#DADADA] bg-[#FAFAFA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Services
            </p>
            <WordReveal
              text="Clear scope, practical engineering, honest readiness."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#595959]">
              Select any service below to inspect deliverables and pre-fill your project enquiry.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FREELANCE_SERVICES.map((service) => {
              const ready = service.readiness === "Available Now";
              const isSelected = service.id === selectedServiceId;
              return (
                <motion.article
                  key={service.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleSelectService(service.id)}
                  className={`mono-card flex cursor-pointer flex-col justify-between p-6 transition-all ${
                    isSelected
                      ? "border-[#111111] ring-1 ring-[#111111]"
                      : "hover:border-[#111111]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#595959]">
                        {service.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          ready
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-[#DADADA] bg-[#FAFAFA] text-[#595959]"
                        }`}
                      >
                        {ready ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Clock className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{service.readiness}</span>
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-xl font-bold text-[#111111]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#595959]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DADADA] pt-4">
                    <ul className="space-y-2 text-xs text-[#111111]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]"
                            aria-hidden="true"
                          />
                          <span className="text-[#595959]">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleScopeToForm(service.id);
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:underline"
                    >
                      <span>Select for Project Enquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Project Process Timeline */}
      <section className="border-b border-[#DADADA] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Project Process
            </p>
            <WordReveal
              text="Six structured stages from first conversation to delivery."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FREELANCE_PROCESS.map((stage, idx) => {
              const active = idx === activeStepIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  onMouseEnter={() => setActiveStepIdx(idx)}
                  className={`mono-card p-6 text-left transition-all ${
                    active
                      ? "border-[#111111] bg-[#FAFAFA]"
                      : "hover:border-[#111111]"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[#595959]">
                    {stage.step}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-[#111111]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#595959]">
                    {stage.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Enquiry Form */}
      <section
        id="enquiry"
        className="border-b border-[#DADADA] bg-[#FAFAFA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#595959]">
                  Project Enquiry · Selected: {activeService.title}
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold text-[#111111]">
                  Tell me about what you want to build.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#595959]">
                  Share your project goals, timeline, and approximate budget. Every enquiry
                  receives an honest technical scope assessment and milestone breakdown.
                </p>
              </div>

              <div className="mono-card p-5">
                <p className="font-mono text-[11px] text-[#595959]">
                  Direct Contact
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  {PROFILE.contacts.email.value}
                </p>
                <a
                  href={PROFILE.contacts.phone.href}
                  className="font-mono-tech mt-1 block text-sm font-medium text-[#111111] hover:underline"
                >
                  {PROFILE.contacts.phone.value}
                </a>
                <p className="mt-1 text-xs text-[#595959]">
                  {PROFILE.contacts.email.note}
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-[#111111] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied Address</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mono-card space-y-5 p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="freelance-name"
                      className="block text-xs font-semibold text-[#111111]"
                    >
                      Client Name
                    </label>
                    <input
                      id="freelance-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#6E6E6E] focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="freelance-email"
                      className="block text-xs font-semibold text-[#111111]"
                    >
                      Email Address
                    </label>
                    <input
                      id="freelance-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#6E6E6E] focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="freelance-type"
                      className="block text-xs font-semibold text-[#111111]"
                    >
                      Project Type
                    </label>
                    <select
                      id="freelance-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] focus:border-[#111111]"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="freelance-budget"
                      className="block text-xs font-semibold text-[#111111]"
                    >
                      Budget Range
                    </label>
                    <select
                      id="freelance-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] focus:border-[#111111]"
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="freelance-description"
                    className="block text-xs font-semibold text-[#111111]"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="freelance-description"
                    name="description"
                    rows={5}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Outline what you are building, target users, required integrations, and desired timeline..."
                    className="mt-1.5 w-full rounded-xl border border-[#DADADA] bg-white p-3.5 text-sm text-[#111111] placeholder:text-[#6E6E6E] focus:border-[#111111]"
                  />
                </div>

                <AnimatePresence>
                  {status !== "idle" && feedback && (
                    <motion.div
                      initial={{ opacity: 1, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2.5 rounded-xl border border-[#111111] bg-[#FAFAFA] p-3.5 text-xs text-[#111111]"
                    >
                      {status === "success" ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <div className="space-y-2.5">
                        <span>{feedback}</span>
                        {status === "success" && emailLinks && (
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={emailLinks.gmailUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 font-medium text-white transition-opacity hover:opacity-85"
                            >
                              <span>Open in Gmail</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                            <a
                              href={emailLinks.mailtoUrl}
                              className="inline-flex items-center gap-1 rounded-full border border-[#DADADA] bg-white px-3 py-1 font-medium text-[#111111] transition-colors hover:border-[#111111]"
                            >
                              <span>Default Mail App</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-mono-primary w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === "submitting"
                        ? "Validating Enquiry..."
                        : "Submit Project Enquiry"}
                    </span>
                  </button>
                </Magnetic>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <WordReveal
            text="Let's turn your idea into reality."
            as="h2"
            className="font-display text-3xl font-extrabold text-[#111111] sm:text-5xl"
          />
          <p className="mx-auto mt-4 max-w-xl text-base text-[#595959]">
            Whether you need a crisp landing page, a full-stack application, or an applied AI
            workflow, let&apos;s scope it cleanly.
          </p>
          <div className="mt-8 flex justify-center">
            <Magnetic>
              <a href="#enquiry" className="btn-mono-primary group">
                <span>Start a Conversation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
