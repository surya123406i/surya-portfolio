"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { Magnetic } from "./Magnetic";

const NAV_ITEMS = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/#process", label: "Process" },
  { href: "/freelance", label: "Freelance" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const isActiveRoute = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full bg-[var(--bg-primary)]/92 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        {/* LEFT: Hikaru brand capsule -> ALWAYS routes to /freelance */}
        <Magnetic strength={0.18}>
          <Link
            href="/freelance"
            title="Hikaru — Freelance Web & AI Services"
            className={`group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] px-5 text-sm font-bold tracking-tight transition-all duration-200 ${
              pathname === "/freelance"
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
            }`}
          >
            <span>{PROFILE.brand}</span>
            <span className="sr-only"> — Freelance Services</span>
          </Link>
        </Magnetic>

        {/* CENTER: Outlined pill navigation with animated active indicator & underline hover */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border-[1.5px] border-[#111111] bg-white px-2.5 py-1.5 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative rounded-full px-3.5 py-1 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-white"
                    : "font-medium text-[#595959] hover:text-[#111111] after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#111111] after:transition-transform after:duration-200 hover:after:scale-x-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: Email placeholder pill + solid Copy button */}
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white py-1 pr-1 pl-4 sm:flex"
            title={PROFILE.contacts.email.note}
          >
            <span className="text-xs font-medium text-[#111111]">
              {PROFILE.contacts.email.value}
            </span>
            <Magnetic strength={0.16}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-7 items-center gap-1 rounded-full bg-[#111111] px-3.5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>
                      Copied<span className="sr-only"> placeholder email address</span>
                    </span>
                  </>
                ) : (
                  <span>
                    Copy<span className="sr-only"> placeholder email address</span>
                  </span>
                )}
              </button>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mx-4 mb-3 rounded-2xl border-[1.5px] border-[#111111] bg-white p-4 shadow-[0_16px_40px_rgba(17,17,17,0.12)] md:hidden"
          >
            <nav aria-label="Mobile" className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#DADADA] px-3.5 text-sm font-medium text-[#111111] hover:border-[#111111]"
              >
                <span>Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#595959]" aria-hidden="true" />
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#DADADA] px-3.5 text-sm font-medium text-[#111111] hover:border-[#111111]"
              >
                <span>About</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#595959]" aria-hidden="true" />
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    handleNavClick(e, item.href);
                    setMobileOpen(false);
                  }}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#DADADA] px-3.5 text-sm font-medium text-[#111111] hover:border-[#111111]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#595959]" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="mt-3 flex items-center justify-between border-t border-[#DADADA] pt-3">
              <span className="truncate text-xs text-[#595959]">
                {PROFILE.contacts.email.value}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-[#111111] px-3 text-xs font-semibold text-white"
              >
                {copied ? "Copied" : "Copy Email"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
