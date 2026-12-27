export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | "AI/ML"
    | "Cybersecurity"
    | "Development"
    | "Linux"
    | "Programming"
    | "Project Development";
  publishedNote: string;
  readTime: string;
  summary: string;
  tags: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      label: string;
      code: string;
    };
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "local-first-voice-memory-iris",
    title: "Designing Selective Vector Memory for a Local-First AI Assistant",
    category: "AI/ML",
    publishedNote: "Engineering Note · Grounded in IRIS",
    readTime: "4 min read",
    summary:
      "How separating declarative facts from transient questions keeps ChromaDB retrieval clean, fast, and predictable in an offline voice pipeline.",
    tags: ["Python", "ChromaDB", "Ollama", "Whisper"],
    sections: [
      {
        heading: "Why Naive RAG Pollutes Personal Memory",
        paragraphs: [
          "When building IRIS as an offline voice assistant on Arch Linux, storing every conversation turn inside a vector database quickly degrades recall. Questions like 'what did I say earlier?' share high lexical overlap with actual facts and push real preferences down the ranking.",
          "Instead of embedding raw chat transcripts blindly, IRIS splits incoming utterances through a lightweight memory gate before calling Sentence-Transformers.",
        ],
      },
      {
        heading: "Categorized Namespaces & Cosine Thresholds",
        paragraphs: [
          "Statements matching identity, operating system, project, preference, or goal patterns are normalized and tagged with explicit metadata namespaces. At query time, only memories whose cosine distance stays under a strict threshold (< 0.8) are injected into the bounded 20-turn Ollama context window.",
        ],
        codeSnippet: {
          label: "memory_gate.py (conceptual gate)",
          code: `def should_persist(utterance: str) -> bool:
    cleaned = utterance.strip().lower()
    if not cleaned or cleaned.endswith("?"):
        return False
    return any(k in cleaned for k in ("i am", "i use", "i built", "prefer", "project"))`,
        },
      },
      {
        heading: "Takeaway",
        paragraphs: [
          "Small deterministic gates around vector stores often outperform larger models by keeping the context window focused, auditable, and low-latency on local consumer hardware.",
        ],
      },
    ],
  },
  {
    slug: "deterministic-evidence-before-llm-forensics",
    title: "Deterministic Evidence Before LLM Summaries in Offline Security Forensics",
    category: "Cybersecurity",
    publishedNote: "Engineering Note · Grounded in SIH26146",
    readTime: "5 min read",
    summary:
      "Lessons from building an air-gapped Bitcoin and network investigation pipeline where mathematical baseline deviations come before natural-language synthesis.",
    tags: ["Cybersecurity", "DuckDB", "Isolation Forest", "NetworkX"],
    sections: [
      {
        heading: "The Air-Gapped Investigation Constraint",
        paragraphs: [
          "In security forensics, investigators rarely have clean labeled fraud datasets, and air-gapped environments prohibit external API calls. Our SIH26146 architecture ingests CSV, JSON, and XML feeds into a 14-table DuckDB schema and correlates IP/port bursts with transaction hashes and wallet clusters.",
        ],
      },
      {
        heading: "Never Let a Language Model Invent a Risk Score",
        paragraphs: [
          "Isolation Forest and DBSCAN compute anomaly scores and entity clusters across 19 behavioral features. Crucially, exact population-median deviations—such as burst ratios, distinct peer counts, and off-hours concentration—are calculated deterministically first.",
          "Only after these verifiable numbers are attached to an evidence dossier does a local Ollama instance summarize the findings, with a deterministic template fallback when the LLM runtime is offline.",
        ],
      },
    ],
  },
  {
    slug: "arch-hyprland-engineering-workflow",
    title: "Why Running Arch Linux & Hyprland Sharpens Software Architecture",
    category: "Linux",
    publishedNote: "Engineering Note · Systems Workflow",
    readTime: "3 min read",
    summary:
      "Working inside a keyboard-driven tiling compositor encourages clean process boundaries, explicit configs, and reproducible automation.",
    tags: ["Linux", "Arch", "Hyprland", "Automation"],
    sections: [
      {
        heading: "Composability Over Monolithic Guesses",
        paragraphs: [
          "Maintaining an Arch Linux + Hyprland workstation teaches you to value small tools with clear contracts: systemd services for background daemons, predictable IPC sockets, and plain-text configuration you can version and audit.",
          "That same mindset translates directly into web and backend projects—keeping validation schemas explicit, separating storage from delivery routes, and testing interfaces from the keyboard first.",
        ],
      },
    ],
  },
  {
    slug: "monochrome-editorial-ui-discipline",
    title: "Restraint in Developer UI: Designing High-Contrast Monochrome Interfaces",
    category: "Development",
    publishedNote: "Engineering Note · UI & Accessibility",
    readTime: "4 min read",
    summary:
      "Removing decorative color shifts attention onto typography, spacing, contrast ratios, and clear interactive feedback.",
    tags: ["Next.js", "Tailwind CSS", "Accessibility", "Design"],
    sections: [
      {
        heading: "Typography and Space as Structure",
        paragraphs: [
          "When you commit to pure white, crisp black, and restrained grey ink, you cannot rely on bright gradients to separate sections. Hierarchy has to come from scale, weight, whitespace, and hairline borders.",
          "Even in strict monochrome, accessibility still requires discipline: subtle muted grey text must remain legible (>= 4.5:1 for small copy), focus outlines must stay crisp, and reduced-motion preferences must be honored throughout.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
