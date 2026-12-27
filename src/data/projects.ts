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
