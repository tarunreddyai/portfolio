// Content for the redesigned site.
// Work experience, education and links live in ../portfolio.js; this file holds
// the summary, projects and skills, and merges the two sources.
import {
  socialMediaLinks,
  workExperiences,
  achievementSection,
  contactInfo
} from "../portfolio";

// Set to e.g. require("../assets/images/profile.jpg") to replace the monogram.
export const photo = null;

export const profile = {
  name: "Tarun Reddy Thandu",
  initials: "TT",
  tagline: "hello world — I'm",
  summary: [
    "AI/ML Engineer with 5+ years of combined professional and internship experience designing, developing, and deploying scalable machine learning and generative AI solutions across healthcare, clinical research, and enterprise technology domains. Proficient in Python, Deep Learning, NLP, MLOps, LLM development, advanced prompt engineering, multi-agent orchestration, and retrieval-augmented generation (RAG). Experienced in building end-to-end ML pipelines, tool-enabled autonomous agents, agentic AI observability and monitoring, AI guardrails, Generative AI and Agentic AI evaluation, structured LLM outputs, and production-ready inference services. Demonstrated ability to improve model performance by 25%, reduce operational costs, and deliver reliable, scalable AI solutions that drive measurable business value."
  ],
  links: {
    github: socialMediaLinks.github,
    linkedin: socialMediaLinks.linkedin,
    medium: socialMediaLinks.medium,
    email: contactInfo.email_address,
    phone: contactInfo.number
  }
};

const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
// "Aug 2025 - Present" / "Sep 2024 – Dec 2024" -> sortable month number.
const startOf = date => {
  const m = /([A-Za-z]{3})[a-z]*\s+(\d{4})/.exec(date || "");
  return m ? Number(m[2]) * 12 + MONTHS.indexOf(m[1].toLowerCase()) : 0;
};

// Newest first, by start date.
export const experience = [...workExperiences.experience]
  .sort((a, b) => startOf(b.date) - startOf(a.date))
  .map(job => ({
    role: job.role,
    company: job.company,
    date: job.date,
    logo: job.companylogo,
    desc: job.desc,
    bullets: job.descBullets || [],
    chips: job.chips
  }));

// Featured project from the Tsenta profile. Pinned GitHub repos are appended
// at runtime from profile.json.
export const featuredProjects = [
  {
    title: "Multi-Agent Code Review System",
    url: "https://github.com/TarunReddy77/multi-agent-code-review",
    eyebrow: "Featured",
    description:
      "To address limitations of traditional static analysis missing edge cases in code reviews, architected a distributed multi-agent system using Strands Agents SDK with A2A protocol and CrewAI, identifying 40% more defects than conventional tools. Implemented an A2A server-client architecture deployed on Bedrock AgentCore with Docker containers and GitHub MCP integration for automated pull request reviews with quality gates.",
    chips: [
      "Strands Agents SDK",
      "A2A Protocol",
      "Bedrock AgentCore",
      "CrewAI",
      "Amazon Bedrock",
      "MCP",
      "Docker"
    ]
  },
  {
    title: "Skill Scanner",
    eyebrow: "In progress",
    url: "https://github.com/TarunReddy77/skill-scanner",
    description:
      "An AI agent that reads an agent skill (SKILL.md) and decides whether it is malicious or benign, returning a typed verdict with a confidence score and quoted evidence. Skills are instructions that coding agents follow automatically, so a poisoned one can quietly steal credentials. The skill is treated as untrusted input, file access is restricted to SKILL.md, and every run is traced to Langfuse. Includes a FastAPI web UI.",
    chips: [
      "Python",
      "Strands Agents SDK",
      "Amazon Bedrock",
      "Langfuse",
      "FastAPI",
      "Pydantic"
    ]
  },
  {
    title: "Domain-Specific LLM Alignment via RLHF",
    url: "https://github.com/TarunReddy77/rlhf-biomedical-alignment",
    eyebrow: "Feb – Apr 2024",
    description:
      "Fine-tuned and aligned a language model for biomedical knowledge extraction using Reinforcement Learning from Human Feedback (RLHF), leveraging expert-annotated datasets to calibrate responses for target discovery and literature triage. Built a prompt-engineering and feedback loop for iterative refinement, integrating conformal prediction and uncertainty quantification to improve factual accuracy, reduce hallucinations, and sharpen scientific retrieval precision.",
    chips: [
      "Python",
      "Hugging Face Transformers",
      "PyTorch",
      "RLHF",
      "Weights & Biases"
    ]
  },
  {
    title: "AI Tool Recommender",
    url: "https://github.com/TarunReddy77/ai-tool-recommender",
    eyebrow: "In progress",
    description:
      "A recommender that suggests AI tools from interaction and content signals: a two-tower embedding retrieval model for candidate generation over a Pinecone ANN index, benchmarked against a collaborative-filtering (matrix-factorization) baseline. Two-stage retrieval and ranking with a learned ranking layer over content and behavioral features, served via FastAPI with Redis embedding caching and evaluated on Recall@K and NDCG@K.",
    chips: ["PyTorch", "FAISS", "Pinecone", "Redis", "FastAPI"]
  }
];

export const skills = [
  {
    group: "Programming & Data Processing",
    items: [
      "Python",
      "SQL",
      "Bash",
      "Pandas",
      "NumPy",
      "PySpark",
      "Feature Engineering",
      "Apache Airflow"
    ]
  },
  {
    group: "Machine Learning & Statistical Modeling",
    items: [
      "Supervised & Unsupervised Learning",
      "Regression",
      "Classification",
      "Clustering",
      "XGBoost",
      "Random Forest",
      "Time-Series Forecasting",
      "Anomaly Detection",
      "A/B Testing",
      "Hyperparameter Tuning"
    ]
  },
  {
    group: "Deep Learning & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "CNN",
      "LSTM",
      "Transformers",
      "OpenCV",
      "Object Detection",
      "Image Segmentation",
      "Transfer Learning",
      "OCR"
    ]
  },
  {
    group: "Generative AI & LLM Engineering",
    items: [
      "LLMs",
      "RAG",
      "LangChain",
      "Hugging Face",
      "Prompt Engineering",
      "Context Engineering",
      "LLM Fine-Tuning",
      "SFT",
      "PEFT",
      "LoRA/QLoRA",
      "RLHF",
      "RLVR",
      "PPO",
      "Reward Modeling",
      "Embeddings",
      "Amazon Bedrock",
      "OpenRouter"
    ]
  },
  {
    group: "Agentic AI & Orchestration",
    items: [
      "Strands Agents",
      "LangGraph",
      "Multi-Agent Systems",
      "Multi-Agent Deployment & Orchestration",
      "Tool Calling",
      "Structured Outputs",
      "Human-in-the-Loop",
      "Agent Guardrails",
      "Confidence-Based Routing"
    ]
  },
  {
    group: "AI Evaluation, Observability & Safety",
    items: [
      "Agentic AI Evals",
      "Generative AI Evals",
      "Agentic AI Observability & Monitoring",
      "Langfuse",
      "LLM-as-a-Judge",
      "RAG Evaluation",
      "Agent Tracing",
      "Hallucination Detection",
      "Prompt Injection Detection",
      "Responsible AI"
    ]
  },
  {
    group: "Backend Engineering",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Pydantic",
      "API Integration",
      "Request Validation",
      "Exception Handling",
      "pytest"
    ]
  },
  {
    group: "MLOps & Cloud Computing",
    items: [
      "AWS (SageMaker, EC2, S3, Lambda)",
      "MLflow",
      "Weights & Biases",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
      "Triton",
      "Model Serving",
      "Drift Detection"
    ]
  },
  {
    group: "Databases & Retrieval Systems",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "FAISS",
      "ChromaDB",
      "Pinecone",
      "Vector Search"
    ]
  },
  {
    group: "Model Evaluation & Explainability",
    items: [
      "Precision",
      "Recall",
      "F1-Score",
      "ROC-AUC",
      "RMSE",
      "SHAP",
      "LIME",
      "Error Analysis"
    ]
  },
  {
    group: "Development & Collaboration",
    items: ["Git", "GitHub", "Linux", "Jira", "Agile"]
  }
];

export const certifications = achievementSection.achievementsCards.map(c => ({
  title: c.title,
  subtitle: c.subtitle,
  image: c.image,
  url: c.footerLink && c.footerLink[0] ? c.footerLink[0].url : null
}));
