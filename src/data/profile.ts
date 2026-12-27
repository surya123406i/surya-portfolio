export const PROFILE = {
  brand: "Hikaru",
  name: "Surya Praveen Vadapalli",
  shortName: "Surya Praveen",
  headlineLine1: "I build, break, and",
  headlineAccent: "secure",
  headlineLine2: "systems.",
  subtitle: "Computer Science (AIML) student · Developer · Ethical Hacker · Builder",
  roles: [
    "Full-Stack Developer",
    "AI/ML Developer",
    "Cybersecurity Enthusiast",
    "Ethical Hacker",
    "Software Engineer",
    "Freelance Web Developer",
    "Technology Builder",
  ],
  intro:
    "Computer Science (AI & ML) undergraduate at CMR Institute of Technology, Hyderabad. I build local-first AI assistants, cross-layer security investigation platforms, and reliable full-stack web and mobile systems.",
  philosophy:
    "My engineering approach follows a simple loop: build systems from first principles, break them to uncover hidden assumptions and failure modes, secure the seams with deterministic validation, and refine them into clean, dependable software.",
  problemSolving:
    "Whether wiring an offline speech-to-vector-memory pipeline on Arch Linux, correlating network metadata against Bitcoin ledgers under air-gapped constraints, or shipping typed client-server web products, I favor explicit schemas, verifiable outputs, and restrained interfaces over black-box complexity.",
  location: {
    city: "Hyderabad",
    country: "India",
    timezone: "Asia/Kolkata",
    tzLabel: "IST (UTC+5:30)",
  },
  education: {
    degree: "B.Tech Computer Science and Engineering (AI & ML)",
    institution: "CMR Institute of Technology, Hyderabad",
    graduation: "2028",
    cgpa: "8.24",
    focus: [
      "Artificial Intelligence & Machine Learning",
      "Cybersecurity & Network Investigation",
      "Full-Stack & Cross-Platform Software Engineering",
    ],
  },
  milestones: [
    {
      title: "Smart India Hackathon 2026 — SIH26146 (Team Infinity loopers)",
      subtitle: "National Technical Research Organisation (NTRO) Problem Statement",
      year: "2026",
      verified: true,
      summary:
        "Architected an offline Bitcoin transaction monitoring and cross-layer network investigation platform using FastAPI, DuckDB, NetworkX, Isolation Forest, DBSCAN, and local Ollama reasoning.",
    },
    {
      title: "Academic Standing — B.Tech CSE (AI & ML)",
      subtitle: "CMR Institute of Technology, Hyderabad",
      year: "2024 – 2028",
      verified: true,
      summary:
        "Maintaining an 8.24 CGPA while building local AI systems, Linux automation tools, full-stack web platforms, and Android Studio mobile explorations.",
    },
    {
      title: "Additional Certifications & Disclosures",
      subtitle: "[Placeholder — Add Verified Records]",
      year: "Pending",
      verified: false,
      summary:
        "Reserved slot for verified security disclosures, hackathon placements, or certifications once published.",
    },
  ],
  contacts: {
    email: {
      value: "surya.vadapalli2006@gmail.com",
      isPlaceholder: false,
      note: "Direct email — click to copy.",
    },
    phone: {
      value: "+91 6303519883",
      href: "tel:+916303519883",
      label: "Phone",
    },
    github: {
      label: "GitHub",
      url: "",
      placeholderHandle: "github.com/hikaru-placeholder",
      isPlaceholder: true,
      visible: false,
    },
    linkedin: {
      label: "LinkedIn",
      url: "",
      placeholderHandle: "linkedin.com/in/surya-praveen-placeholder",
      isPlaceholder: true,
      visible: false,
    },
    siteUrl: "https://hikaru.placeholder.dev",
  },
} as const;
