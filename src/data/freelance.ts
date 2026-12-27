export interface FreelanceService {
  id: string;
  number: string;
  title: string;
  readiness: "Available Now" | "Scoped by Requirement";
  summary: string;
  deliverables: string[];
}

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    readiness: "Available Now",
    summary:
      "Clean, responsive websites built for founders, small businesses, students, and independent creators.",
    deliverables: [
      "Personal portfolios and editorial showcase sites",
      "Small business and service websites with clear hierarchy",
      "Focused landing pages with fast load times",
      "Clean, maintainable source code handoff",
    ],
  },
  {
    id: "frontend-development",
    number: "02",
    title: "Frontend Development",
    readiness: "Available Now",
    summary:
      "Modern, accessible React and Next.js user interfaces crafted for clarity across desktop and mobile viewports.",
    deliverables: [
      "React and Next.js App Router component implementation",
      "Mobile-first responsive CSS & Tailwind layouts",
      "Keyboard-accessible navigation and interactive states",
      "UI polish, typography alignment, and spacing fixes",
    ],
  },
  {
    id: "basic-backend-integration",
    number: "03",
    title: "Basic Backend Integration",
    readiness: "Available Now",
    summary:
      "Straightforward REST endpoints, validated forms, and database connections for practical web workflows.",
    deliverables: [
      "Node.js & Express.js API routes and middleware",
      "MongoDB data modeling with schema validation",
      "Validated contact, intake, and enquiry endpoints",
      "Structured error states and environment configuration",
    ],
  },
  {
    id: "website-maintenance",
    number: "04",
    title: "Website Maintenance",
    readiness: "Available Now",
    summary:
      "Reliable support to fix layout regressions, clean up broken forms, and keep existing websites dependable.",
    deliverables: [
      "Responsive layout bug fixes and console error resolution",
      "Content, section, and route updates on existing sites",
      "Asset optimization and basic page-speed improvements",
      "Dependency cleanup and build error troubleshooting",
    ],
  },
  {
    id: "basic-seo",
    number: "05",
    title: "Basic SEO Optimization",
    readiness: "Available Now",
    summary:
      "Essential on-page technical SEO setup so search engines index pages cleanly and previews render accurately.",
    deliverables: [
      "Semantic heading hierarchy (single H1, structured landmarks)",
      "Page titles, meta descriptions, and OpenGraph cards",
      "Clean URL slugs, sitemap.xml, and robots configuration",
      "Descriptive alt text and crawlable navigation links",
    ],
  },
  {
    id: "website-security-basics",
    number: "06",
    title: "Website Security Basics",
    readiness: "Scoped by Requirement",
    summary:
      "Foundational web security hygiene—input validation, safe credential handling, and basic hardening for web builds.",
    deliverables: [
      "Strict request payload validation (Zod / schema checks)",
      "Safe environment variable separation and config review",
      "Basic auth/route protection and upload validation checks",
      "Practical security checklist review (not enterprise pentesting)",
    ],
  },
];

export const FREELANCE_PROCESS = [
  {
    step: "01",
    title: "Understand",
    detail:
      "Clarify your exact goal, audience, constraints, and what matters most in version one.",
  },
  {
    step: "02",
    title: "Plan",
    detail:
      "Define pages, clean data shapes, milestones, and honest deliverables before building.",
  },
  {
    step: "03",
    title: "Build",
    detail:
      "Implement responsive frontend views and straightforward backend endpoints cleanly.",
  },
  {
    step: "04",
    title: "Test",
    detail:
      "Check desktop and mobile viewports, form validation, accessibility, and build output.",
  },
  {
    step: "05",
    title: "Debug & Improve",
    detail:
      "Resolve layout edge cases, sharpen performance, and verify security hygiene.",
  },
  {
    step: "06",
    title: "Deliver & Document",
    detail:
      "Hand over source code, setup steps, and deployment documentation clearly.",
  },
];

export const PROJECT_TYPES = [
  "Website Development",
  "Frontend Development",
  "Basic Backend Integration",
  "Website Maintenance",
  "Basic SEO Optimization",
  "Website Security Basics",
] as const;

export const BUDGET_RANGES = [
  "Starter Scope (Static / Portfolio)",
  "Standard Scope (Multi-Page Website)",
  "Web App Scope (Frontend + Basic Backend)",
  "Maintenance / Bug-Fix Scope",
  "Discuss Scope & Estimate First",
] as const;
