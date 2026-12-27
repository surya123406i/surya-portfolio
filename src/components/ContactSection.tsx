"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Send, ArrowUpRight, AlertCircle } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  buildDirectEmailLinks,
  validateContactInput,
  type DirectEmailLinks,
} from "@/lib/gmail";
import { Magnetic } from "./Magnetic";
import { WordReveal, ClipReveal } from "./ScrollReveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Full-Stack / Web Project");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [emailLinks, setEmailLinks] = useState<DirectEmailLinks | null>(null);

  const handleCopyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    setEmailLinks(null);

    const validationError = validateContactInput({ name, email, message });
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      source: "portfolio-contact" as const,
    };

    const links = buildDirectEmailLinks({
      ...payload,
      sourceLabel: "Portfolio Contact",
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
    setMessage("");

    // Also deliver a server-side backup copy via /api/contact (non-blocking).
    void fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  };

  return (
    <section id="contact" className="bg-[#FAFAFA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct Contacts & Freelance CTA */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Contact
            </p>
            <WordReveal
              text="Open for engineering roles, collaborations & freelance builds."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
            <p className="mt-4 text-base text-[#595959]">
              Looking to collaborate on an AI system, security project, or custom web application?
              Send a message below or explore dedicated freelance scopes.
            </p>

            <div className="mt-8 space-y-3">
              <div className="mono-card flex items-center justify-between gap-3 p-4 transition-colors hover:border-[#111111]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#595959]">
                    Email
                  </p>
                  <p className="truncate text-sm font-semibold text-[#111111]">
                    {PROFILE.contacts.email.value}
                  </p>
                </div>
                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    onClick={() => handleCopyValue("email", PROFILE.contacts.email.value)}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-3.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>

              <div className="mono-card flex items-center justify-between gap-3 p-4 transition-colors hover:border-[#111111]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#595959]">
                    {PROFILE.contacts.phone.label}
                  </p>
                  <a
                    href={PROFILE.contacts.phone.href}
                    className="font-mono-tech block truncate text-sm font-semibold text-[#111111] hover:underline"
                  >
                    {PROFILE.contacts.phone.value}
                  </a>
                </div>
                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    onClick={() => handleCopyValue("phone", PROFILE.contacts.phone.value)}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#DADADA] bg-white px-3.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white active:scale-[0.97]"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>

              {PROFILE.contacts.github.visible && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopyValue("github", PROFILE.contacts.github.placeholderHandle)
                  }
                  className="mono-card group flex w-full items-center justify-between p-4 text-left transition-all hover:border-[#111111]"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#595959]">
                      {PROFILE.contacts.github.label}
                    </p>
                    <p className="text-sm font-medium text-[#111111]">
                      {PROFILE.contacts.github.placeholderHandle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DADADA] px-2.5 py-0.5 font-mono text-[11px] text-[#595959] group-hover:border-[#111111] group-hover:text-[#111111]">
                    <span>{copiedKey === "github" ? "Copied" : "Copy Handle"}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              )}

              {PROFILE.contacts.linkedin.visible && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopyValue("linkedin", PROFILE.contacts.linkedin.placeholderHandle)
                  }
                  className="mono-card group flex w-full items-center justify-between p-4 text-left transition-all hover:border-[#111111]"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#595959]">
                      {PROFILE.contacts.linkedin.label}
                    </p>
                    <p className="text-sm font-medium text-[#111111]">
                      {PROFILE.contacts.linkedin.placeholderHandle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DADADA] px-2.5 py-0.5 font-mono text-[11px] text-[#595959] group-hover:border-[#111111] group-hover:text-[#111111]">
                    <span>{copiedKey === "linkedin" ? "Copied" : "Copy Handle"}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            <div className="mt-6">
              <Magnetic>
                <Link href="/freelance" className="btn-mono-outline group">
                  <span>View Freelance Services &amp; Process</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <ClipReveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mono-card space-y-5 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DADADA] pb-4">
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  Send a direct message
                </h3>
                <span className="font-mono text-[11px] text-[#595959]">
                  Direct to inbox
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#111111]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] transition-colors placeholder:text-[#6E6E6E] focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#111111]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] transition-colors placeholder:text-[#6E6E6E] focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[#111111]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DADADA] bg-white px-3.5 text-sm text-[#111111] transition-colors focus:border-[#111111]"
                >
                  <option value="Full-Stack / Web Project">Full-Stack / Web Project</option>
                  <option value="AI / ML Engineering">AI / ML Engineering</option>
                  <option value="Security Research / Audit">Security Research / Audit</option>
                  <option value="Internship / Opportunity">Internship / Opportunity</option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#111111]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context, goals, or questions..."
                  className="mt-1.5 w-full rounded-xl border border-[#DADADA] bg-white p-3.5 text-sm text-[#111111] transition-colors placeholder:text-[#6E6E6E] focus:border-[#111111]"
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
                  <span>{status === "submitting" ? "Validating..." : "Send Message"}</span>
                </button>
              </Magnetic>
            </form>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
