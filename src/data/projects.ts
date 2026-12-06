import triage_ai from "../assets/images/triage_ai.png";
import agent_gate from "../assets/images/agent_gate.png";
import rag_data_plane from "../assets/images/rag_data_plane.png";

export type VideoPlatform = "loom" | "youtube";

export interface VideoWalkthrough {
  id: string;
  title: string;
  duration: string;
  metricDescription: string;
  platform: VideoPlatform;
  /** Loom share/embed URL or YouTube watch/youtu.be/embed URL */
  url: string;
  thumbnailUrl?: string;
  /** Set to false once you replace the placeholder URL with your real Loom/YouTube URL */
  isPlaceholder?: boolean;
}

export interface ProjectKpi {
  value: string;
  label: string;
}

export interface FlagshipProject {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  kpis: ProjectKpi[];
  tech: string[];
  thumbnail?: string;
  videos: VideoWalkthrough[];
}

export type ArchiveCategory =
  | "All"
  | "RAG & Distributed AI"
  | "Cloud & DevOps"
  | "Commercial"
  | "ML";

export interface ArchiveProject {
  id: string;
  name: string;
  category: Exclude<ArchiveCategory, "All">;
  description: string;
  repoUrl?: string;
  liveUrl?: string;
  tech: string[];
}

export const INTRO_VIDEO: VideoWalkthrough = {
  id: "hero-intro",
  title: "90-Second Intro — Production AI Agents, RAG & Evals",
  duration: "01:30",
  metricDescription:
    "How I ship multi-tenant RAG systems, deterministic agent regression gates, and clinical-grade guardrails.",
  platform: "loom",
  // TODO: Replace with Loom URL (e.g. https://www.loom.com/share/your-video-id)
  url: "https://www.loom.com/embed/placeholder-intro-video",
  isPlaceholder: true,
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "rag-data-plane",
    index: "01",
    name: "RAG Data Plane",
    tagline: "Multi-tenant RAG ingestion & retrieval API on AWS",
    description:
      "Multi-tenant RAG on AWS enforced by Postgres Row-Level Security (not app code) with span-level PDF sanitization (0.00% FP on an FDA corpus) and quote-checked abstention.",
    repoUrl: "https://github.com/chetanchandane/rag-data-plane",
    kpis: [
      { value: "0 / 1,140", label: "Cross-tenant leaks" },
      { value: "6.6% → 0.8%", label: "Prompt-injection ASR (p=0.0455)" },
      { value: "98.0%", label: "Citation validity · 30/30 refused" },
    ],
    tech: [
      "Python",
      "FastAPI",
      "AWS Lambda",
      "S3 · SQS",
      "Bedrock",
      "Cohere Rerank",
      "Neon Postgres · pgvector",
      "Terraform",
      "OpenTelemetry",
    ],
    thumbnail: rag_data_plane,
    videos: [
      {
        id: "rag-dp-isolation",
        title: "Postgres RLS & 6-Persona Leak Matrix",
        duration: "02:14",
        metricDescription:
          "Eliminated cross-tenant exposure across 1,140 CI eval requests (0 leaks) with DB-enforced RLS.",
        platform: "loom",
        // TODO: Replace with Loom/YT URL
        url: "https://www.loom.com/embed/placeholder-rag-isolation",
        isPlaceholder: true,
      },
      {
        id: "rag-dp-injection",
        title: "Prompt-Injection Defense & PDF Sanitization",
        duration: "02:48",
        metricDescription:
          "Cut attack success rate from 6.6% to 0.8% (McNemar p=0.0455) with 0.00% FP on an FDA corpus.",
        platform: "youtube",
        // TODO: Replace with Loom/YT URL
        url: "https://www.youtube.com/watch?v=PLACEHOLDER_RAG_2",
        isPlaceholder: true,
      },
      {
        id: "rag-dp-citations",
        title: "Hybrid Retrieval, Abstention & Citation Verifier",
        duration: "01:56",
        metricDescription:
          "Refused 30/30 unanswerable queries and achieved 98.0% quote-checked citation validity.",
        platform: "loom",
        // TODO: Replace with Loom/YT URL
        url: "https://www.loom.com/embed/placeholder-rag-citations",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "agent-gate",
    index: "02",
    name: "Agent Gate",
    tagline: "Deterministic CI regression gate for LLM agent policies",
    description:
      "GitHub Actions regression gate for versioned LLM agent policies — accepts edits only when dev pass rate improves, protected safeguards hold, and cost/latency stay in budget.",
    repoUrl: "https://github.com/chetanchandane/agent-gate",
    kpis: [
      { value: "80% → 94%", label: "Dev pass rate" },
      { value: "83% → 100%", label: "Safeguard pass rate" },
      { value: "6 / 6", label: "Bad & adversarial PRs blocked" },
    ],
    tech: [
      "Python",
      "LangGraph",
      "Claude",
      "OpenTelemetry",
      "pytest · mypy · ruff",
      "GitHub Actions",
      "uv",
    ],
    thumbnail: agent_gate,
    videos: [
      {
        id: "agent-gate-loop",
        title: "R1–R4 Deterministic Acceptance Pipeline",
        duration: "02:32",
        metricDescription:
          "Lifted dev pass rate from 80% to 94% and safeguard compliance from 83% to 100%.",
        platform: "loom",
        // TODO: Replace with Loom/YT URL
        url: "https://www.loom.com/embed/placeholder-gate-loop",
        isPlaceholder: true,
      },
      {
        id: "agent-gate-adversarial",
        title: "Blocking Adversarial Policy PRs in CI",
        duration: "01:47",
        metricDescription:
          "Rejected 6 candidate edits (including 3 adversarial policies) automatically in GitHub Actions.",
        platform: "youtube",
        // TODO: Replace with Loom/YT URL
        url: "https://www.youtube.com/watch?v=PLACEHOLDER_GATE_2",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "agent-sidecar",
    index: "03",
    name: "Agent Sidecar",
    tagline: "Runtime observability, tool-call guardrails & cost proxy",
    // TODO: Replace with real Agent Sidecar copy, repo URL, and verified metrics
    description:
      "Out-of-process sidecar proxy enforcing tool-call schema validation, per-session spend circuit breakers, and span-level OpenTelemetry instrumentation without touching agent code.",
    // TODO: Replace with real Agent Sidecar repo URL
    repoUrl: "https://github.com/chetanchandane",
    kpis: [
      { value: "<12ms", label: "p95 proxy overhead" },
      { value: "100%", label: "Tool-schema & spend enforcement" },
      { value: "0-code", label: "OpenTelemetry span capture" },
    ],
    tech: [
      "Python",
      "FastAPI",
      "MCP",
      "OpenTelemetry",
      "Pydantic",
      "Redis",
      "Docker",
    ],
    videos: [
      {
        id: "sidecar-guardrails",
        title: "Intercepting Unsafe Tool Calls in <12ms",
        duration: "02:05",
        metricDescription:
          "Blocked malformed & unauthorized tool invocations at runtime with <12ms p95 sidecar overhead.",
        platform: "loom",
        // TODO: Replace with Loom/YT URL
        url: "https://www.loom.com/embed/placeholder-sidecar-1",
        isPlaceholder: true,
      },
      {
        id: "sidecar-otel",
        title: "Spend Circuit Breakers & OTel Trace Replay",
        duration: "01:52",
        metricDescription:
          "Prevented runaway agent loops via deterministic per-run token caps and span-level tracing.",
        platform: "youtube",
        // TODO: Replace with Loom/YT URL
        url: "https://www.youtube.com/watch?v=PLACEHOLDER_SIDECAR_2",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "triage-ai",
    index: "04",
    name: "Triage AI",
    tagline: "Cyclic LangGraph clinical message triage with HITL safety",
    description:
      "Cyclic LangGraph clinical triage agent grounded in patient history and hospital policy via MCP tools with human-in-the-loop interrupts, traced across 640 LangSmith runs.",
    repoUrl: "https://github.com/chetanchandane/TriageAI",
    kpis: [
      { value: "100%", label: "Safety recall (159 msgs)" },
      { value: "-84%", label: "False positives vs baseline" },
      { value: "27 / 27", label: "Adversarial traps caught" },
    ],
    tech: [
      "LangGraph",
      "Gemini 2.5 Pro",
      "MCP",
      "ChromaDB",
      "Supabase",
      "LangSmith",
      "Pydantic",
    ],
    thumbnail: triage_ai,
    videos: [
      {
        id: "triage-safety-gate",
        title: "Cyclic LangGraph & Zero-Miss Safety Gate",
        duration: "02:26",
        metricDescription:
          "Achieved 100% safety recall and cut false positives by 84% across 189 labeled messages.",
        platform: "loom",
        // TODO: Replace with Loom/YT URL
        url: "https://www.loom.com/embed/placeholder-triage-1",
        isPlaceholder: true,
      },
      {
        id: "triage-mcp-hitl",
        title: "MCP Tool Layer & LangGraph HITL Interrupts",
        duration: "02:10",
        metricDescription:
          "Caught 27/27 adversarial clinical traps and traced 640 runs at 10.18s p50 in LangSmith.",
        platform: "youtube",
        // TODO: Replace with Loom/YT URL
        url: "https://www.youtube.com/watch?v=PLACEHOLDER_TRIAGE_2",
        isPlaceholder: true,
      },
    ],
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "doc-stream",
    name: "DocStream — Distributed AI Doc Pipeline",
    category: "RAG & Distributed AI",
    description:
      "Kafka-backed document pipeline with transactional outbox, idempotent extract/embed workers, and a CQRS RAG read API serving cited answers.",
    repoUrl: "https://github.com/chetanchandane/doc-stream",
    tech: [
      "Python",
      "FastAPI",
      "Kafka",
      "Kubernetes",
      "PostgreSQL",
      "Qdrant",
      "Claude",
    ],
  },
  {
    id: "clinical-rag",
    name: "Clinical Trial Compliance RAG",
    category: "RAG & Distributed AI",
    description:
      "FDA/ICH regulatory RAG lifting Context Precision +37% and Recall +24% via HyDE + RRF + Cohere rerank, gated in CI by Ragas across 294 eval queries.",
    repoUrl: "https://github.com/chetanchandane/rag",
    tech: [
      "FastAPI",
      "Claude",
      "Qdrant",
      "BM25 · HyDE",
      "Cohere Rerank",
      "Ragas",
      "LangSmith",
    ],
  },
  {
    id: "bhartix",
    name: "BhartiX — Export Trade Platform",
    category: "Commercial",
    description:
      "Production B2B export storefront, quote-request workflows, and admin portal shipped end-to-end for a certified Indian agri-exporter.",
    liveUrl: "https://bhartix.com",
    tech: ["React", "TypeScript", "Vite", "Responsive Web", "SEO"],
  },
  {
    id: "nutri-ai",
    name: "Nutri AI — Serverless Vision Nutrition",
    category: "RAG & Distributed AI",
    description:
      "Serverless meal analyzer extracting food labels via AWS Rekognition + Textract and generating macro insights with GPT-4o on Terraform-managed infra.",
    repoUrl: "https://github.com/chetanchandane/cloud-native-aws-application",
    tech: [
      "React",
      "AWS Lambda",
      "DynamoDB",
      "Rekognition · Textract",
      "GPT-4o",
      "Terraform",
    ],
  },
  {
    id: "git2blog",
    name: "Git2Blog Agentic AI",
    category: "RAG & Distributed AI",
    description:
      "Multi-node LangGraph workflow that ingests a GitHub repository, summarizes core modules, drafts a Markdown post, and publishes to DEV.to.",
    repoUrl: "https://github.com/chetanchandane/agentic-github2blog",
    tech: ["Python", "FastAPI", "LangGraph", "OpenAI", "GitHub API", "Dev.to API"],
  },
  {
    id: "aws-secureops",
    name: "AWS SecureOps: Infrastructure Automation",
    category: "Cloud & DevOps",
    description:
      "One-command EC2 provisioning, OS hardening, and dynamic secret injection automated with Terraform, Ansible, Bash, and a Flask vault.",
    repoUrl: "https://github.com/chetanchandane/ansible-bash-terraform-automation",
    tech: ["Terraform", "Ansible", "Bash", "Flask", "AWS EC2"],
  },
  {
    id: "aws-ecr-blog",
    name: "AWS Containerized Blog",
    category: "Cloud & DevOps",
    description:
      "Dockerized WordPress + MySQL stack with an automated container build and registry push workflow through AWS ECR.",
    repoUrl: "https://github.com/chetanchandane/aws-ecr-docker",
    tech: ["Docker", "WordPress", "MySQL", "AWS ECR"],
  },
  {
    id: "style-transfer",
    name: "Deep Learning Image Synthesis",
    category: "ML",
    description:
      "PyTorch Neural Style Transfer optimizing perceptual content and Gram-matrix style losses over a pretrained VGG19 backbone.",
    repoUrl: "https://github.com/chetanchandane/machine-learning-style-transfer",
    tech: ["PyTorch", "VGG19", "CNN", "Computer Vision"],
  },
  {
    id: "california-housing",
    name: "California Housing: KDD Analytics Pipeline",
    category: "ML",
    description:
      "Full KDD modeling pipeline combining DBSCAN/LOF spatial outlier filtering, multi-cluster segmentation, and predictive regression.",
    repoUrl: "https://github.com/chetanchandane/CSCI-720-BDA-Project-G1",
    tech: ["Python", "scikit-learn", "Pandas", "DBSCAN · LOF"],
  },
];
