/**
 * Portfolio profile, curated skills, experience, and resume configuration.
 *
 * Updating the Resume:
 *   Replace `public/resume.pdf` in the repository with your new PDF file.
 *   Both the interactive Resume Preview Modal and the "Download PDF" button
 *   automatically serve `RESUME_PDF_URL` directly from `public/resume.pdf`.
 */
export const RESUME_PDF_URL = `${process.env.PUBLIC_URL || ""}/resume.pdf`;
export const RESUME_DOWNLOAD_FILENAME = "Chetan_Chandane_Resume.pdf";

export const PROFILE = {
  name: "Chetan Chandane",
  eyebrow: "AI Engineer · Production Agents & Evals",
  headline: "I build production AI agents, multi-tenant RAG, and the eval gates that prove they work.",
  lede:
    "MS CS from RIT. Focused on verifiable LLM systems — tenant-isolated retrieval, deterministic CI policy gates, runtime guardrails, and sub-second cloud inference.",
  email: "chetanchandane.ai@gmail.com",
  /** One-line availability note shown in the hero and contact section */
  availability: "Open to AI Engineer & Software Engineer roles now — available immediately, open to relocation.",
  /** Optional scheduling link (Cal.com / Calendly). Leave empty to hide the booking CTA. */
  bookingUrl: "",
  github: "https://github.com/chetanchandane",
  linkedin: "https://www.linkedin.com/in/chetanchandane/",
  medium: "https://medium.com/@chetanchandane013",
  x: "https://x.com/ChetanCh1080",
};

export interface SkillPillar {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

/**
 * Curated, defensible skills directly backed by the 4 flagship projects
 * and production engineering experience.
 */
export const SKILL_PILLARS: SkillPillar[] = [
  {
    index: "01",
    title: "Agent Orchestration & Guardrails",
    summary:
      "Cyclic multi-agent state machines, human-in-the-loop interrupts, MCP tool decoupling, and runtime safety gates.",
    items: [
      "LangGraph",
      "Anthropic Claude",
      "Gemini 2.5 Pro",
      "Model Context Protocol (MCP)",
      "HITL Interrupt / Resume",
      "Prompt-Injection Defense",
      "Pydantic Schemas",
    ],
  },
  {
    index: "02",
    title: "RAG & Hybrid Retrieval",
    summary:
      "Tenant-isolated vector & full-text search enforced at the database layer, cross-encoder reranking, and quote verification.",
    items: [
      "PostgreSQL + pgvector",
      "Row-Level Security (RLS)",
      "Hybrid BM25 + Dense",
      "RRF Fusion",
      "Cohere Rerank",
      "Citation Validation",
      "Strict Abstention",
    ],
  },
  {
    index: "03",
    title: "LLM Evaluation & Observability",
    summary:
      "Deterministic CI regression gates, cross-tenant leak matrices, adversarial suites, and end-to-end span tracing.",
    items: [
      "CI Regression Gates",
      "Holdout & Adversarial Sets",
      "6-Persona Leak Matrices",
      "Ragas",
      "OpenTelemetry",
      "LangSmith",
      "pytest · mypy · ruff",
    ],
  },
  {
    index: "04",
    title: "Event-Driven Cloud Infrastructure",
    summary:
      "Serverless ingestion pipelines, dead-letter idempotency, IaC provisioning, and OIDC CI/CD with zero long-lived keys.",
    items: [
      "Python · FastAPI",
      "AWS Lambda · S3 · SQS",
      "Amazon Bedrock",
      "Terraform IaC",
      "Docker · Kafka",
      "C#/.NET 8 · Azure",
      "GitHub Actions & OIDC",
    ],
  },
];

export interface ExperienceItem {
  id: string;
  dates: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "excellus",
    dates: "Sep 2025 – May 2026",
    role: "Full Stack Engineer Intern",
    company: "Excellus Blue Cross Blue Shield",
    location: "Rochester, NY",
    highlights: [
      "Improved pharmacy queue operational efficiency by 15–20% by eliminating cross-tab filter state clobbering and adding null-safe filtering in Angular / AG Grid.",
      "Exposed UTC/DST-safe group renewal search fields end-to-end across Azure Cognitive Search and C#/.NET 8 projection services with 100% date accuracy.",
      "Hardened the RxCC Simulation API with explicit null-safety checks and graceful HTTP 503 ProblemDetails connectivity guards, and sunset legacy feature flags.",
    ],
    stack: ["C# / .NET 8", "Angular", "Azure Functions", "Azure Cognitive Search", "Docker"],
  },
  {
    id: "rit-ml",
    dates: "Dec 2024 – Jul 2025",
    role: "Machine Learning Engineer",
    company: "Rochester Institute of Technology",
    location: "Rochester, NY",
    highlights: [
      "Built reproducible Python ML, feature-engineering, and predictive modeling workflows supporting a proteomics research team.",
      "Standardized evaluation and data-cleaning pipelines to turn raw experimental outputs into verifiable model benchmarks.",
    ],
    stack: ["Python", "Scikit-learn", "PyTorch", "Pandas", "Predictive Modeling"],
  },
  {
    id: "vodafone",
    dates: "Oct 2020 – Jun 2023",
    role: "Software Engineer",
    company: "Vodafone Intelligent Solutions",
    location: "Pune, India",
    highlights: [
      "Engineered event-driven ServiceNow/ITSM automation via REST & webhooks, eliminating 30% of manual workflows across 5,000+ monthly requests.",
      "Built CI/CD pipelines (Jenkins, Git, Maven) across 15+ microservices, cutting deploy time by 25% while maintaining a 99.5% build success rate.",
      "Designed ELK Stack observability dashboards & SLA alerting, reducing mean time to resolution (MTTR) by 15% and preventing 50+ incidents.",
    ],
    stack: ["Java", "Spring Boot", "AWS", "Jenkins", "ELK Stack", "Event-Driven"],
  },
];
