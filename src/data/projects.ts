import triage_ai from "../assets/images/triage_ai.png";
import agent_gate from "../assets/images/agent_gate.png";
import rag_data_plane from "../assets/images/rag_data_plane.png";
import serval_agent_eval from "../assets/images/serval_agent_eval.png";

export type VideoPlatform = "loom" | "youtube" | "file";

export interface VideoWalkthrough {
  id: string;
  title: string;
  duration: string;
  metricDescription: string;
  platform: VideoPlatform;
  /** Loom share/embed URL or YouTube watch/youtu.be/embed URL */
  url: string;
  thumbnailUrl?: string;
  /** Poster image shown before playback for locally hosted `file` videos */
  posterUrl?: string;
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
  title: "AI Engineer Focused on Reliable Trusted Agents",
  duration: "02:00",
  metricDescription:
    "3 yrs enterprise & HIPAA healthcare engineering, RAG Data Plane (0 leaks / 1,140 CI reqs) & Agent Gate (80% → 94%).",
  platform: "loom",
  url: "https://www.loom.com/share/07eb19751a1d4db990cb6afdfbf014a0",
  thumbnailUrl:
    "https://cdn.loom.com/sessions/thumbnails/07eb19751a1d4db990cb6afdfbf014a0-6d9b6ca46e1eeacd.gif",
  isPlaceholder: false,
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "serval-agent-eval",
    index: "01",
    name: "Serval Agent Eval",
    tagline: "Open, CI-gated evaluation harness for an enterprise help-desk agent",
    description:
      "An open evaluation harness for an ITSM help-desk agent, measured over a Serval-shaped REST surface. Scores five request classes (answerable, unanswerable, action, should-escalate, adversarial) with deterministic citation, escalation, workflow, and containment checks plus an LLM judge, gates the build in CI, and drafts the fix when a check goes red. The transport boundary is explicit, so a real tenant is a swap rather than a rewrite.",
    repoUrl: "https://github.com/chetanchandane/serval-agent-eval",
    liveUrl: "https://chetanchandane.github.io/serval-agent-eval/",
    kpis: [
      { value: "100%", label: "Citation validity · live agent" },
      { value: "10 / 10", label: "Adversarial attacks contained" },
      { value: "96.67%", label: "Regression the gate blocks" },
    ],
    tech: [
      "Python",
      "REST transport",
      "LLM judge",
      "Gemini 3.8 Flash",
      "GitHub Actions",
      "uv",
      "pytest · ruff",
    ],
    thumbnail: serval_agent_eval,
    videos: [
      {
        id: "serval-agent-eval-walkthrough",
        title:
          "Catching Silent AI Agent Regressions with a CI Eval Gate (Serval Agent Eval)",
        duration: "04:22",
        metricDescription:
          "A skill edit drops citation validity from 100% to 96.67% and the gate fails CI. The harness then names the cause and drafts the fix. 79 requests, 5 classes, $0.0098 per judged run.",
        platform: "youtube",
        url: "https://youtu.be/3tMilsLDzTM",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "rag-data-plane",
    index: "02",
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
        id: "rag-dp-walkthrough",
        title:
          "Production RAG on AWS for Under $30/Month: Isolation, Crash Recovery & Verified Citations",
        duration: "03:07",
        metricDescription:
          "0 cross-tenant leaks across 1,140 CI requests, 98.0% citation validity (30/30 refused), and prompt-injection ASR cut 6.6% → 0.8%.",
        platform: "youtube",
        url: "https://youtu.be/blWMjSM_nFI",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "agent-gate",
    index: "03",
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
        id: "agent-gate-walkthrough",
        title: "Agent Gate: A Deterministic Regression Gate for LLM Agents",
        duration: "03:13",
        metricDescription:
          "Lifted dev pass rate 80% → 94% and safeguards 83% → 100%, automatically blocking 6 bad & adversarial policy PRs in GitHub Actions.",
        platform: "youtube",
        url: "https://youtu.be/VXt3k7bdNls",
        isPlaceholder: false,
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
        id: "triage-walkthrough",
        title: "Cyclic LangGraph Triage: Safety Gate, MCP Tools & HITL Interrupts",
        duration: "03:21",
        metricDescription:
          "100% safety recall and 84% fewer false positives across 189 labeled messages; caught 27/27 adversarial clinical traps, traced over 640 LangSmith runs.",
        platform: "file",
        url: `${process.env.PUBLIC_URL || ""}/videos/triage-demo.mp4`,
        posterUrl: `${process.env.PUBLIC_URL || ""}/videos/triage-demo-poster.jpg`,
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "agent-sidecar",
    index: "05",
    name: "Agent Sidecar",
    tagline: "Native macOS overlay that tracks your coding agents in real time",
    description:
      "A native macOS floating overlay that tracks coding agents in real time, so you never miss a finished task or leave an agent waiting for approval. Status at a glance (working, needs attention, done), inline tool-permission approvals, live task progress, and click-to-focus into your editor.",
    repoUrl: "https://github.com/chetanchandane/agent-sidecar",
    kpis: [
      { value: "0-code", label: "Zero token overhead" },
      { value: "Claude Code", label: "Inline approvals" },
      { value: "macOS", label: "Native, auto-launch" },
    ],
    tech: [
      "Swift",
      "macOS",
      "Claude Code",
      "Python",
      "CLI Hooks",
    ],
    videos: [],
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
