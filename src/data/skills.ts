export type SkillTier = "comfortable" | "practical" | "learning";

export const SKILL_TIER_LABELS: Record<SkillTier, string> = {
  comfortable: "Comfortable",
  practical: "Practical",
  learning: "Learning",
};

export interface SkillItem {
  name: string;
  tier: SkillTier;
  summary: string;
  projectSlug?: string;
}

export interface SkillCategory {
  id: "cybersecurity" | "ai-ml" | "programming" | "web" | "android";
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cybersecurity",
    index: "01",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    tagline:
      "Hardening Linux environments, correlating network signals, and testing security boundaries before release.",
    items: [
      {
        name: "Linux",
        tier: "comfortable",
        summary: "Arch Linux + Hyprland daily driver, systemd, shell scripting & process debugging.",
        projectSlug: "iris",
      },
      {
        name: "Networking",
        tier: "practical",
        summary: "IP/ASN metadata, traffic bursts & cross-layer correlation in SIH26146.",
        projectSlug: "bitcoin-intelligence",
      },
      {
        name: "Ethical Hacking",
        tier: "learning",
        summary: "Threat modeling, boundary probing & attack-surface checks on self-built apps.",
        projectSlug: "bitcoin-intelligence",
      },
      {
        name: "Security Testing",
        tier: "learning",
        summary: "Auth/RBAC checks, malformed input fuzzing & path-traversal validation.",
        projectSlug: "xerox-platform",
      },
    ],
  },
  {
    id: "ai-ml",
    index: "02",
    title: "AI / ML",
    shortTitle: "AI / ML",
    tagline:
      "Building practical anomaly detection pipelines, vector retrieval gates, and local-first model workflows.",
    items: [
      {
        name: "Python ML Pipelines",
        tier: "practical",
        summary: "Feature extraction & scoring workflows with scikit-learn and DuckDB.",
        projectSlug: "bitcoin-intelligence",
      },
      {
        name: "Anomaly Detection",
        tier: "practical",
        summary: "Isolation Forest & DBSCAN over 19 scaled network and ledger features.",
        projectSlug: "bitcoin-intelligence",
      },
      {
        name: "Local LLMs & RAG",
        tier: "learning",
        summary: "Offline Ollama routing & ChromaDB cosine-gated dual-tier memory in IRIS.",
        projectSlug: "iris",
      },
    ],
  },
  {
    id: "programming",
    index: "03",
    title: "Programming",
    shortTitle: "Programming",
    tagline:
      "Core languages used across systems fundamentals, backend APIs, tooling, and AI pipelines.",
    items: [
      {
        name: "Python",
        tier: "comfortable",
        summary: "Primary language for IRIS voice/memory modules and FastAPI analytics.",
        projectSlug: "iris",
      },
      {
        name: "JavaScript",
        tier: "comfortable",
        summary: "Interactive client apps, async APIs & Node.js/Express backends.",
        projectSlug: "xerox-platform",
      },
      {
        name: "C",
        tier: "comfortable",
        summary: "Pointers, memory layout & procedural low-level systems foundations.",
      },
      {
        name: "Java",
        tier: "practical",
        summary: "OOP design, data structures & Android activity coursework.",
      },
    ],
  },
  {
    id: "web",
    index: "04",
    title: "Web Development",
    shortTitle: "Web Dev",
    tagline:
      "Accessible, responsive full-stack interfaces backed by structured REST APIs and document stores.",
    items: [
      {
        name: "React",
        tier: "comfortable",
        summary: "Modular interactive UIs and the SIH26146 investigation dashboard.",
        projectSlug: "bitcoin-intelligence",
      },
      {
        name: "Next.js",
        tier: "comfortable",
        summary: "App Router architecture, dynamic case-study routes & Zod API handlers.",
        projectSlug: "xerox-platform",
      },
      {
        name: "Node.js & Express",
        tier: "practical",
        summary: "REST controllers, JWT sessions, file uploads & role-based middleware.",
        projectSlug: "xerox-platform",
      },
      {
        name: "MongoDB",
        tier: "practical",
        summary: "Mongoose schemas & order-tracking collections for Maa Tarini Print.",
        projectSlug: "xerox-platform",
      },
      {
        name: "HTML & CSS",
        tier: "comfortable",
        summary: "Semantic landmarks, accessible forms, Grid/Flexbox & Tailwind tokens.",
      },
    ],
  },
  {
    id: "android",
    index: "05",
    title: "Android Development",
    shortTitle: "Android Dev",
    tagline:
      "Exploring native Android architecture, manifest configuration, and emulator debugging workflows.",
    items: [
      {
        name: "Android Studio",
        tier: "practical",
        summary: "Gradle builds, AndroidManifest setup, Java activities & emulator testing.",
      },
    ],
  },
];
