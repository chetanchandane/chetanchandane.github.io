import mock01 from "../assets/images/mock01.png";
import mock02 from "../assets/images/mock02.png";
import mock04 from "../assets/images/mock04.png";
import aws_mock01 from "../assets/images/aws_mock01.png";
import aws_mock02 from "../assets/images/aws_mock02.png";
import ml_mock01 from "../assets/images/ml_mock01.png";
import ml_mock02 from "../assets/images/ml_mock02.png";
import triage_ai from "../assets/images/triage_ai.png";
import bhartix from "../assets/images/bhartix.jpg";
import doc_stream from "../assets/images/doc_stream.jpg";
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

export interface FlagshipProject {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  metrics: string[];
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
  url: string;
  tech: string[];
  thumbnail: string;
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
      "Multi-tenant RAG ingestion and retrieval API on AWS, where tenant and role isolation is enforced by Postgres row-level security instead of application code. A CI leak matrix asks every eval question as six tenant and role personas: 1,140 requests, 0 leaks, and a deliberately broken policy fails it. Every quote is checked against the source text: 30 of 30 unanswerable questions refused, 98.0% citation validity. A 300-case prompt-injection eval with a measured run-to-run noise floor cut attack success from 6.6% to 0.8% (McNemar p=0.0455): span-level PDF sanitization with 0.00% false positives on a real FDA corpus, plus a query-time classifier that removed 75 poisoned contexts and lost zero honest answers.",
    repoUrl: "https://github.com/chetanchandane/rag-data-plane",
    metrics: [
      "1,140 leak-matrix requests · 0 leaks",
      "6.6% → 0.8% injection ASR (p=0.0455)",
      "98.0% citation validity · 30/30 refused",
    ],
    tech: [
      "Python",
      "FastAPI",
      "AWS Lambda",
      "S3",
      "SQS",
      "API Gateway",
      "Bedrock",
      "Cohere Rerank",
      "Neon Postgres",
      "pgvector",
      "Terraform",
      "OpenTelemetry",
      "GitHub OIDC",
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
      "An improver LLM proposes edits to an agent's versioned policy files, and a deterministic gate accepts one only if it improves a dev set, breaks nothing in a protected safeguard set, holds on a hidden holdout set, and stays within cost and latency budgets. Lifted dev pass rate from 80% to 94% and safeguards from 83% to 100%, while rejecting 6 candidate edits, including 3 deliberately bad hand-written policies. Runs as a GitHub Actions check on every policy PR.",
    repoUrl: "https://github.com/chetanchandane/agent-gate",
    metrics: [
      "Dev pass rate 80% → 94%",
      "Safeguards 83% → 100%",
      "6/6 bad & adversarial edits blocked",
    ],
    tech: [
      "Python",
      "LangGraph",
      "Claude",
      "OpenTelemetry",
      "pytest",
      "mypy",
      "ruff",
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
      "Lightweight out-of-process sidecar proxy that sits in front of production LLM agent tool calls to enforce schema validation, per-session token/spend circuit breakers, and zero-overhead OpenTelemetry trace emission without coupling guardrail logic to the agent framework.",
    // TODO: Replace with real Agent Sidecar repo URL
    repoUrl: "https://github.com/chetanchandane",
    metrics: [
      "<12ms p95 proxy overhead",
      "100% tool-schema & spend cap enforcement",
      "Zero-code OTel span capture",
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
      "Autonomous multi-agent system (cyclic LangGraph) that triages patient portal messages, grounding every decision in patient history and hospital policy. Hit 100% safety recall and 84% fewer false positives vs a keyword baseline across 189 labeled messages, catching 27/27 adversarial traps and traced over 640 runs in LangSmith.",
    repoUrl: "https://github.com/chetanchandane/TriageAI",
    metrics: [
      "100% safety recall (159 messages)",
      "84% fewer false positives vs baseline",
      "27/27 adversarial traps caught · 640 runs",
    ],
    tech: [
      "LangGraph",
      "Gemini 2.5 Pro",
      "MCP",
      "ChromaDB",
      "Supabase",
      "LangSmith",
      "Streamlit",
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
      "Event-driven document-intelligence platform: a FastAPI gateway streams documents over Kafka to scalable Python microservices that extract, embed, classify, and summarize, then serves grounded, cited RAG answers through a CQRS read API with transactional outbox, idempotent consumers, and dead-letter retries.",
    url: "https://github.com/chetanchandane/doc-stream",
    tech: [
      "Python",
      "FastAPI",
      "Kafka",
      "Kubernetes",
      "Helm",
      "PostgreSQL",
      "Qdrant",
      "Claude",
      "Prometheus",
    ],
    thumbnail: doc_stream,
  },
  {
    id: "clinical-rag",
    name: "Clinical Trial Compliance RAG",
    category: "RAG & Distributed AI",
    description:
      "Production RAG over FDA/ICH regulatory documents that answers compliance questions with fully source-cited answers. HyDE + hybrid BM25/dense search, RRF fusion, and Cohere reranking lift Context Precision +37% and Recall +24%; a Ragas CI gate blocks regressing deploys.",
    url: "https://github.com/chetanchandane/rag",
    tech: [
      "FastAPI",
      "Claude",
      "Qdrant",
      "OpenAI Embeddings",
      "BM25",
      "HyDE",
      "Cohere Rerank",
      "Ragas",
      "LangSmith",
      "GitHub Actions",
    ],
    thumbnail: mock04,
  },
  {
    id: "bhartix",
    name: "BhartiX — Export Trade Platform",
    category: "Commercial",
    description:
      "A commercial website built end to end for a real client — BhartiX, a government-certified Indian agri-exporter. Product catalog, company profile, quote-request flows, and an admin portal designed and shipped to production.",
    url: "https://bhartix.com",
    tech: ["React", "TypeScript", "Vite", "Responsive Web", "SEO"],
    thumbnail: bhartix,
  },
  {
    id: "nutri-ai",
    name: "Nutri AI — Serverless Vision Nutrition",
    category: "RAG & Distributed AI",
    description:
      "Serverless nutrition platform that analyzes food images and calculates nutrients using React, AWS Rekognition + Textract, DynamoDB, Cognito, and GPT-4o, provisioned with Terraform.",
    url: "https://github.com/chetanchandane/cloud-native-aws-application",
    tech: [
      "React",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "Cognito",
      "Rekognition",
      "Textract",
      "GPT-4o",
      "Terraform",
    ],
    thumbnail: mock01,
  },
  {
    id: "git2blog",
    name: "Git2Blog Agentic AI",
    category: "RAG & Distributed AI",
    description:
      "Automated LangGraph pipeline that analyzes GitHub repositories, summarizes architecture components, generates technical blog posts, and publishes them directly to DEV.to.",
    url: "https://github.com/chetanchandane/agentic-github2blog",
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "GitHub API",
      "Dev.to API",
    ],
    thumbnail: mock02,
  },
  {
    id: "aws-secureops",
    name: "AWS SecureOps: Infrastructure Automation",
    category: "Cloud & DevOps",
    description:
      "One-command provisioning, configuration, and secure secret injection into a cloud VM using Terraform, Ansible, Bash, and a Flask mock vault for secret retrieval.",
    url: "https://github.com/chetanchandane/ansible-bash-terraform-automation",
    tech: ["Terraform", "Ansible", "Bash", "Flask", "AWS EC2"],
    thumbnail: aws_mock02,
  },
  {
    id: "aws-ecr-blog",
    name: "AWS Containerized Blog",
    category: "Cloud & DevOps",
    description:
      "Containerized WordPress and MySQL stack using Docker with a reproducible deployment pipeline through AWS Elastic Container Registry (ECR).",
    url: "https://github.com/chetanchandane/aws-ecr-docker",
    tech: ["Docker", "WordPress", "MySQL", "AWS ECR"],
    thumbnail: aws_mock01,
  },
  {
    id: "style-transfer",
    name: "Deep Learning Image Synthesis",
    category: "ML",
    description:
      "Deep learning implementation using the VGG19 CNN architecture to perform Neural Style Transfer, optimizing content and style loss functions via PyTorch.",
    url: "https://github.com/chetanchandane/machine-learning-style-transfer",
    tech: ["PyTorch", "VGG19", "CNN", "Neural Style Transfer"],
    thumbnail: ml_mock01,
  },
  {
    id: "california-housing",
    name: "California Housing: KDD Analytics Pipeline",
    category: "ML",
    description:
      "End-to-end KDD data science pipeline analyzing California housing trends through spatial outlier detection (DBSCAN/LOF), multi-cluster segmentation, and predictive regression.",
    url: "https://github.com/chetanchandane/CSCI-720-BDA-Project-G1",
    tech: ["Python", "scikit-learn", "Pandas", "DBSCAN", "LOF", "Regression"],
    thumbnail: ml_mock02,
  },
];
