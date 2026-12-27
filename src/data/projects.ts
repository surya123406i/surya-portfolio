export type ProjectStatus = "Completed" | "In Progress" | "Experimental";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "input" | "core" | "storage" | "output";
}

export interface TechnicalDecision {
  title: string;
  detail: string;
  tradeoff: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: "AI/ML" | "Cybersecurity" | "Full-Stack" | "Linux & Systems";
  status: ProjectStatus;
  verification: "verified-local" | "placeholder";
  verificationNote: string;
  year: string;
  summary: string;
  stack: string[];
  highlights: string[];
  problem: string;
  research: string;
  requirements: string[];
  planning: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  technicalDecisions: TechnicalDecision[];
  implementation: string;
  challenges: string;
  debugging: string;
  testing: string;
  outcome: string;
  futureImprovements: string;
  screenshotNote: string;
  links: {
    github: string | null;
    live: string | null;
    placeholderReason: string;
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "iris",
    title: "IRIS",
    subtitle: "Offline Voice & Semantic Memory AI Assistant on Arch Linux",
    category: "AI/ML",
    status: "In Progress",
    verification: "verified-local",
    verificationNote:
      "Verified directly from local Python workspace (main.py, brain/brain.py, memory/long_term.py) alongside active modular JARVIS refactor (pyproject.toml, aiosqlite, pytest).",
    year: "2025 – 2026",
    summary:
      "A local-first voice assistant engineered for Arch Linux using offline speech recognition, local Ollama inference, and selective ChromaDB vector memory—eliminating cloud dependency and noisy RAG storage.",
    stack: [
      "Python",
      "Faster-Whisper",
      "Ollama",
      "ChromaDB",
      "Sentence-Transformers",
      "Piper TTS",
      "Arch Linux",
    ],
    highlights: [
      "Dual-tier memory split between bounded 20-turn JSON short-term history and persistent semantic ChromaDB storage",
      "Deterministic storage/retrieval gate filters out transient questions so vector collections hold verified personal/system facts",
      "Ongoing modular JARVIS refactor separating Pydantic configuration, async SQLite persistence, and structured telemetry",
    ],
    problem:
      "Desktop voice assistants either stream private workstation commands to external servers or dump raw dialogue into vector databases, causing irrelevant questions to pollute semantic retrieval on repeated queries.",
    research:
      "Audited offline speech-to-text latency on CPU/local hardware, evaluated Sentence-Transformers embedding speed (`all-MiniLM-L6-v2`), and mapped Arch Linux / Hyprland session context boundaries.",
    requirements: [
      "100% offline audio capture, transcription, inference, and voice synthesis.",
      "Explicit memory isolation between operating-system context, projects, preferences, identity, and goals.",
      "Deterministic gate so conversational questions never trigger noisy vector writes.",
      "Bounded conversation history window to avoid token drift in smaller local Ollama models.",
    ],
    planning:
      "Designed a four-stage loop (Audio In -> Memory Gate -> Context Assembly -> Inference/TTS) and later planned a package-structured modular evolution (`jarvis-assistant`) with `pyproject.toml`, typed schemas, and testable async tools.",
    architectureSummary:
      "Microphone audio enters VoiceInput (SoundDevice + Faster-Whisper), routes through SpeechBrain & MemoryGate filters into ChromaDB namespaces and Ollama inference, and exits through offline Piper TTS synthesis.",
    architectureNodes: [
      { id: "audio", label: "Faster-Whisper", sublabel: "Offline STT", layer: "input" },
      { id: "gate", label: "Memory Gate", sublabel: "Store / Retrieve Check", layer: "core" },
      { id: "chroma", label: "ChromaDB", sublabel: "5 Namespaces (Dist < 0.8)", layer: "storage" },
      { id: "ollama", label: "Ollama + Piper", sublabel: "Local LLM & TTS", layer: "output" },
    ],
    technicalDecisions: [
      {
        title: "Namespace-Segmented Vector Store vs Flat RAG",
        detail:
          "Partitioned ChromaDB records into explicit `identity`, `os`, `preference`, `project`, and `goal` metadata domains filtered by cosine distance (< 0.8).",
        tradeoff:
          "Requires lightweight classifier/rule maintenance in `should_store_memory`, trading unconstrained free-text capture for predictable high-precision recall.",
      },
      {
        title: "Modular JARVIS Refactor with Async SQLite",
        detail:
          "Started restructuring flat script modules into `jarvis-assistant` (`pyproject.toml`, `pydantic`, `structlog`, `aiosqlite`) for deterministic configuration and unit-testable components.",
        tradeoff:
          "Higher initial scaffolding complexity than monolithic `main.py`, necessary to scale OS tool execution cleanly.",
      },
    ],
    implementation:
      "Implemented `VoiceInput`, `Brain`, and `LongTermMemory` Python modules integrating local Ollama APIs, JSON turn buffers (`max_history = 20`), `all-MiniLM-L6-v2` embeddings, and Hyprland OS utility integration in the follow-up JARVIS refactor.",
    challenges:
      "Unfiltered vector ingestion caused questions like 'what OS do I use?' to outrank declarative facts during cosine similarity lookup, degrading local model answers.",
    debugging:
      "Traced retrieval rankings against stored metadata strings and added `should_store_memory` / `should_retrieve_memory` predicates plus a strict distance threshold (`< 0.8`) before context injection.",
    testing:
      "Tested STT wake/utterance routing and namespace retrieval rules across desktop test sessions; added `pytest` scaffolding in the active modular `JARVIS` codebase.",
    outcome:
      "Delivered a functional local voice loop (`Iris`) running offline on Arch Linux while actively refactoring its subsystems into the modular `JARVIS` architecture (`In Progress`).",
    futureImprovements:
      "Complete `pytest` coverage across async OS tool handlers, unify `Iris` and `JARVIS` entrypoints, and benchmark quantized local vision-language models.",
    screenshotNote:
      "[Placeholder — Add Arch Linux terminal session screenshot and system workflow capture]",
    links: {
      github: null,
      live: null,
      placeholderReason:
        "Developed across local workstation backups; public GitHub mirror not yet published.",
    },
  },
  {
    slug: "bitcoin-intelligence",
    title: "Bitcoin Monitoring & Investigation Platform (SIH26146)",
    subtitle: "Offline Cross-Layer Blockchain & Network Forensics Prototype",
    category: "Cybersecurity",
    status: "Completed",
    verification: "verified-local",
    verificationNote:
      "Verified directly from SIH_MAIN repository (FastAPI, 14-table DuckDB schema, IsolationForest + DBSCAN 19-feature pipeline, AlertService, React App.jsx).",
    year: "2026",
    summary:
      "An air-gapped investigative workstation pairing UTXO transaction graphs and IP/ASN metadata inside DuckDB with unsupervised anomaly scoring, rule-backed evidence generation, and local LLM investigation briefs.",
    stack: [
      "Python",
      "FastAPI",
      "DuckDB",
      "NetworkX",
      "scikit-learn",
      "Ollama",
      "React",
    ],
    highlights: [
      "14-table DuckDB analytical schema linking addresses, transaction edges, IP telemetry, and behavioral feature vectors",
      "19 extracted features fed into Isolation Forest + DBSCAN + common-input clustering without labeled fraud datasets",
      "Mathematical `EvidenceEngine` & `AlertService` quantify deviation ratios before local `nemotron-3.5-lightning` explanation",
    ],
    problem:
      "Investigators analyzing suspicious Bitcoin flows often jump between disconnected block explorers and network logs without offline deployment guarantees or quantitative anomaly evidence.",
    research:
      "Studied NTRO SIH26146 constraints, compared earlier SQLite/draft iterations (`mark4`) against analytical query requirements, and surveyed graph heuristics + unsupervised anomaly algorithms suitable for unlabeled telemetry.",
    requirements: [
      "Zero outbound network calls during investigation (air-gap safe local datasets + local Ollama reasoning).",
      "Cross-layer correlation between UTXO transaction structure and IP/country/ASN metadata.",
      "Transparent, deterministic evidence citations alongside any AI summary so analysts can audit alerts.",
      "Deterministic synthetic dataset seeding for reproducible hackathon evaluation.",
    ],
    planning:
      "Chose DuckDB over SQLite for fast columnar OLAP aggregation across 14 relational tables, decoupled feature extraction from ML scoring, and designed a unified FastAPI -> React single-file workstation.",
    architectureSummary:
      "Ingested ledger and IP datasets populate DuckDB; `FeatureExtractor` computes 19 metrics per entity for Isolation Forest & DBSCAN; `EvidenceEngine` calculates population baselines and `AlertService` assigns 0–100 risk scores and confidence before Ollama renders investigation narratives.",
    architectureNodes: [
      { id: "ingest", label: "DuckDB (14 Tables)", sublabel: "UTXO + IP/ASN Schema", layer: "storage" },
      { id: "ml", label: "Isolation Forest", sublabel: "19 Features + DBSCAN", layer: "core" },
      { id: "evidence", label: "Evidence Engine", sublabel: "Baselines & Confidence", layer: "core" },
      { id: "ui", label: "React Dashboard", sublabel: "Graph + Ollama Brief", layer: "output" },
    ],
    technicalDecisions: [
      {
        title: "DuckDB + Unsupervised ML vs Supervised Classifiers",
        detail:
          "Used RobustScaler + Isolation Forest + DBSCAN + common-input heuristics on 19 behavioral features in `backend/app/ml/isolation_forest.py`.",
        tradeoff:
          "Eliminates dependence on scarce labeled illicit wallet datasets, while requiring investigator threshold tuning (`min_risk_score = 40.0`) to control lead volume.",
      },
      {
        title: "Deterministic `EvidenceEngine` Ahead of Local LLM",
        detail:
          "Separated mathematical deviation ratios (`alerts.py` + `evidence.py`) from Ollama natural-language synthesis, preventing hallucinated numbers in incident reports.",
        tradeoff:
          "More rigid schema plumbing in DuckDB tables, but every alert confidence score (45.0–99.2%) traces directly to transaction depth and signal convergence.",
      },
    ],
    implementation:
      "Built FastAPI REST routes (`backend/app/api/endpoints.py`), 19-feature extractor, scikit-learn anomaly & clustering pipeline, weighted confidence calculator (`alerts.py`), and a 2,151-line interactive React analyst UI (`frontend/src/App.jsx`).",
    challenges:
      "An earlier SQLite draft (`mark4`) lacked analytical speed and cohesive cross-layer correlation when combining burst frequency, ASN spread, and graph centrality.",
    debugging:
      "Replaced `NaN`/`Inf` feature artifacts cleanly with `0.0` before RobustScaler normalization and verified empty-feature guards in `run_pipeline()` so partial seed runs fail safely.",
    testing:
      "Validated seeded offline ledger scenarios through `/api/*` endpoints and checked risk-score distribution normalization (`0.0`–`100.0`) and confidence bounds across severity tiers (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).",
    outcome:
      "Completed working offline SIH26146 prototype (`SIH_MAIN`); no fabricated live production deployments or user counts claimed.",
    futureImprovements:
      "Expand toward continuous log ingestion, real-time SIEM/Splunk-style alert replay simulation (earlier conceptual 'Mark 5' direction—not implemented in current local repo), and automated multi-file frontend splitting.",
    screenshotNote:
      "[Placeholder — Capture SIH_MAIN React dashboard and DuckDB alert graph view]",
    links: {
      github: null,
      live: null,
      placeholderReason:
        "Built for SIH26146 offline evaluation; public repository link pending sanitization and publication.",
    },
  },
  {
    slug: "localconnect",
    title: "LocalConnect",
    subtitle: "Hyperlocal Services & Neighborhood Marketplace Monorepo",
    category: "Full-Stack",
    status: "In Progress",
    verification: "verified-local",
    verificationNote:
      "Verified directly from /home/hikaru/localconnect monorepo (`apps/web`, `apps/api`, `packages/shared`, `CHANGELOG.md`, `start.sh`).",
    year: "2026",
    summary:
      "A modular TypeScript monorepo connecting local service providers and community discovery with shared validation schemas between a React/Vite frontend and Hono edge APIs.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Hono",
      "Zod",
    ],
    highlights: [
      "Workspace separation across `apps/web`, `apps/api`, and `packages/shared` for unified client-server contract validation",
      "Strict input and payload verification with shared Zod contracts to prevent request drift",
      "Tracked architecture docs, lint configuration, and `CHANGELOG.md` iterations across development phases",
    ],
    problem:
      "Hyperlocal discovery prototypes commonly duplicate TypeScript interfaces and form validators across frontend and backend folders, leading to subtle API contract mismatches during rapid iteration.",
    research:
      "Reviewed lightweight edge-first TypeScript runtimes (Hono) and monorepo workspace sharing patterns so frontend components and API handlers validate identical schemas.",
    requirements: [
      "Single source of truth for validation schemas across client and server.",
      "Clean directory isolation between presentation UI (`apps/web`), backend routes (`apps/api`), and shared types.",
      "Local developer startup script (`start.sh`) and reproducible lint/type checks.",
    ],
    planning:
      "Structured npm workspaces with `tsconfig.base.json` inheritance, centralizing DTO definitions and Zod schemas in `packages/shared` before wiring UI flows.",
    architectureSummary:
      "`apps/web` (React + Vite) communicates over typed JSON endpoints to `apps/api` (Hono), while both import canonical TypeScript types and Zod validators from `packages/shared`.",
    architectureNodes: [
      { id: "web", label: "React + Vite", sublabel: "apps/web Client", layer: "input" },
      { id: "shared", label: "Shared Zod", sublabel: "packages/shared Types", layer: "core" },
      { id: "api", label: "Hono API", sublabel: "apps/api Edge Routes", layer: "core" },
      { id: "docs", label: "Docs & Changelog", sublabel: "Workspace Tooling", layer: "output" },
    ],
    technicalDecisions: [
      {
        title: "Shared Contract Package in a Lightweight Monorepo",
        detail:
          "Centralized payload schemas and domain types inside `packages/shared` rather than duplicating TypeScript interfaces per workspace.",
        tradeoff:
          "Requires workspace build path resolution across `tsconfig`, eliminating validation drift between UI forms and backend handlers.",
      },
      {
        title: "Hono Edge Router over Heavy Server Scaffolding",
        detail:
          "Adopted Hono for concise middleware chaining and typed request handling in `apps/api`.",
        tradeoff:
          "Smaller built-in batteries than monolithic frameworks, intentionally preserving low overhead and clear route ownership.",
      },
    ],
    implementation:
      "Configured monorepo packages, ESLint rules (`eslint.config.mjs`), shared TypeScript config, startup automation (`start.sh`), and iterative feature changelog tracking.",
    challenges:
      "Aligning shared module resolution and ESLint workspace rules cleanly across web and API targets during concurrent edits.",
    debugging:
      "Resolved workspace cross-import config differences in `tsconfig.base.json` and `eslint.config.mjs` after incremental dependency updates.",
    testing:
      "Validated repository linting, TypeScript workspace compilation, and local startup orchestration (`start.sh`).",
    outcome:
      "Structured monorepo foundation and iterative docs verified locally (`In Progress` toward full production deployment).",
    futureImprovements:
      "Expand automated end-to-end integration tests across `apps/api` routes and finalize deployment environment templates.",
    screenshotNote:
      "[Placeholder — Add verified LocalConnect workspace interface screenshots]",
    links: {
      github: null,
      live: null,
      placeholderReason:
        "Active local monorepo under development; remote URL will be linked after feature freeze.",
    },
  },
  {
    slug: "xerox-platform",
    title: "Maa Tarini Print Platform",
    subtitle: "Full-Stack Print Workflow & Authenticated Document Management Web App",
    category: "Full-Stack",
    status: "Completed",
    verification: "verified-local",
    verificationNote:
      "Verified directly from /home/hikaru/xerox_shop (`client/`, `server/`, `docker-compose.yml`, `README.md`).",
    year: "2026",
    summary:
      "A Next.js and Express/MongoDB print-shop management system automating digital job submission, pricing estimation, role-based staff tracking, and private file streaming.",
    stack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "JWT / RBAC",
      "Docker",
    ],
    highlights: [
      "Strict extension/size allowlist storing uploaded customer documents outside public static folders",
      "Customer self-service calculator paired with staff status queue, priority controls, and authenticated file access",
      "Containerized `docker-compose.yml` multi-service setup for repeatable local deployment",
    ],
    problem:
      "Walk-in print shops typically coordinate PDFs over ad-hoc messaging apps, creating unorganized file folders, manual price miscalculations, and unprotected customer documents.",
    research:
      "Evaluated document privacy risks of storing uploads inside web-accessible `public/` paths vs token-gated Express file streaming.",
    requirements: [
      "Authenticated JWT + RBAC separation between customers and print-shop operators.",
      "Controlled file upload directory outside public HTTP paths with extension/MIME validation.",
      "Deterministic print pricing calculator (pages, copies, color/BW, duplex, binding).",
      "Dockerized multi-container orchestration for client UI and backend API.",
    ],
    planning:
      "Split client UI (`Next.js`) and API server (`Express.js` + `MongoDB`) with `docker-compose.yml`, mapping order lifecycle state transitions cleanly (`pending` -> `printing` -> `ready` -> `completed`).",
    architectureSummary:
      "Next.js client submits authenticated form data and PDF/image jobs to Express middleware; Multer writes files to a private `/uploads` directory referenced by MongoDB records and streamed back only to verified JWT roles.",
    architectureNodes: [
      { id: "client", label: "Next.js Client", sublabel: "Job Form & Calculator", layer: "input" },
      { id: "express", label: "Express + JWT", sublabel: "RBAC Middleware", layer: "core" },
      { id: "mongo", label: "MongoDB", sublabel: "Order & Status Schema", layer: "storage" },
      { id: "uploads", label: "Private Uploads", sublabel: "Gated File Stream", layer: "output" },
    ],
    technicalDecisions: [
      {
        title: "Non-Public File Vault with Token-Checked Streaming",
        detail:
          "Saved uploaded customer print documents outside public routes and gated file downloads behind Express JWT + ownership/staff checks.",
        tradeoff:
          "Adds backend streaming logic compared to plain static hosting, preventing direct URL guessing of sensitive documents.",
      },
      {
        title: "Separate Next.js Frontend and Express API Containers",
        detail:
          "Isolated frontend rendering (`Dockerfile.client`) and Express upload/database API (`Dockerfile.server`) via `docker-compose.yml`.",
        tradeoff:
          "Slightly heavier container setup than a single full-stack monolith, making file-system permissions and restarts cleaner.",
      },
    ],
    implementation:
      "Built Next.js customer/admin interfaces, Express REST endpoints, Mongoose order schemas, guarded Multer upload rules, and multi-service Docker configuration.",
    challenges:
      "Preventing path-traversal or unauthorized downloads when staff and customers request print previews across container boundaries.",
    debugging:
      "Audited file-serving route params against stored database IDs and tightened extension allowlists + upload cleanup routines.",
    testing:
      "Verified Docker Compose startup, customer order submission flows, role-restricted admin queue access, and upload rejection for disallowed formats.",
    outcome:
      "Completed local full-stack platform (`xerox_shop`) verified across client, server, and Docker setup.",
    futureImprovements:
      "Add real-time WebSocket print-queue alerts and optional online payment gateway integration when a merchant account is configured.",
    screenshotNote:
      "[Placeholder — Add Docker running preview screenshots of Customer Order & Admin Queue UI]",
    links: {
      github: null,
      live: null,
      placeholderReason:
        "Local repository verified under /home/hikaru/xerox_shop; public repo URL not yet connected.",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
