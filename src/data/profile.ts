// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nirubama Anbhazhakan",
  firstName: "Nirubama",
  displayName: "Niru",
  email: "nirubama.anbu@yahoo.in",
  location: "Seattle, WA",
  availability: "Available for roles",
  roleLine: "Software · Data Science · ML",
  badge: "Patent pending",
  headline:
    "Hi, I'm Nirubama Anbhazhakan, a software engineer and data scientist building reliable backend systems, data pipelines and LLM applications in Seattle.",
  intro:
    "MS Data Science at the University of Washington. Previously two years at SAP Labs, where I built a dashboard used by 200+ mobile teams and put an LLM into production log analysis.",
  socials: [
    { label: "GitHub", url: "https://github.com/Nirubama12" },
    { label: "LinkedIn", url: "https://linkedin.com/in/nirubama-anbu" },
    { label: "Email", url: "mailto:nirubama.anbu@yahoo.in" },
  ],
  about: {
    title: ["From backend systems to", "LLM evaluation", "."],
    paragraphs: [
      "I started as a software engineer at SAP Labs India, designing the SQL schema, REST APIs and full-stack app behind the Mobile Pipelines Dashboard. I also worked on the Go telemetry collector that fed it, and integrated an LLM to surface errors from unstructured logs.",
      "Now I'm doing an MS in Data Science at the University of Washington, focused on LLM evaluation, agentic AI and applied ML. Before that I earned a B.E. in Computer Science at the College of Engineering Guindy (CGPA 9.05), where I also filed a patent for an AI yoga coach.",
    ],
    now: [
      { label: "Studying", value: "MS Data Science, UW" },
      { label: "Building", value: "DriftLens, an LLM drift auditor" },
      { label: "Researching", value: "UW Data Science Society" },
      { label: "Based in", value: "Seattle, WA" },
    ],
  },
  stats: [
    { value: "200+", label: "mobile teams with real-time CI/CD visibility from my dashboard" },
    { value: "15–20m", label: "of manual log tracing saved per incident with LLM analysis" },
    { value: "93.45%", label: "real-time pose recognition accuracy (patent pending)" },
    { value: "2nd", label: "of 22 teams at the Claude Impact Lab Hackathon" },
  ],
};

export const skills: { title: string; blurb: string; items: string[] }[] = [
  {
    title: "Backend & Data",
    blurb: "APIs, schemas and pipelines that hold up in production.",
    items: ["Python", "Go", "SQL", "FastAPI", "Flask", "Node.js", "REST APIs", "MySQL", "Pub/Sub", "Data Pipelines"],
  },
  {
    title: "Machine Learning",
    blurb: "Models from notebook to real-time inference.",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "CNN / GRU / LSTM", "Embeddings", "UMAP", "Sensor Fusion"],
  },
  {
    title: "LLMs & Agents",
    blurb: "Retrieval, agents and evaluation you can measure.",
    items: ["RAG", "LangChain", "LangGraph", "Claude API", "Ollama", "Prompt Design", "LLM Evaluation"],
  },
  {
    title: "Tools & Craft",
    blurb: "The fundamentals behind everything else.",
    items: ["TypeScript", "React", "Git", "Docker", "CI/CD", "DSA", "OOD"],
  },
];

export type ProjectCategory = "ml" | "swe" | "data";
export type ProjectVisual = "forecast" | "scatter" | "pose" | "dashboard" | "pipeline" | "logs";

export type Project = {
  title: string;
  category: ProjectCategory;
  hashtags: string[];
  status: string;
  description: string;
  metric: string;
  metricLabel: string;
  visual: ProjectVisual;
  tags: string[];
  // e.g. [{ label: "Code", url: "https://github.com/Nirubama12/driftlens" }]
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    title: "Neri Cash",
    category: "data",
    hashtags: ["#hackathon", "#fintech"],
    status: "Oct 2026",
    description:
      "A cash-flow copilot for small businesses. It forecasts cash 13 weeks ahead and suggests daily actions, such as which customer to chase or which bill to push back. I owned data ingestion across CSV, XLSX, invoice links and Zoho.",
    metric: "2nd / 22",
    metricLabel: "teams at the Claude Impact Lab Hackathon, Seattle AI Week",
    visual: "forecast",
    tags: ["Claude API", "Forecasting", "Data Ingestion"],
  },
  {
    title: "DriftLens",
    category: "ml",
    hashtags: ["#llm", "#evaluation"],
    status: "In progress",
    description:
      "An LLM behaviour auditing tool. It embeds outputs with nomic-embed, measures cosine-similarity drift across prompt and model versions, plots it with UMAP, and writes a plain-English audit report.",
    metric: "v1 → v2",
    metricLabel: "behaviour drift measured per input category, not by accident",
    visual: "scatter",
    tags: ["Python", "nomic-embed", "UMAP"],
  },
  {
    title: "Digital Twin Yoga Coach",
    category: "ml",
    hashtags: ["#research", "#patent"],
    status: "No. 202441058975",
    description:
      "Real-time pose correction from fused camera, footrest and motion-sensor data using CNN, GRU and LSTM models. A digital-twin avatar shows users their pose, and an LLM gives personalised feedback.",
    metric: "93.45%",
    metricLabel: "real-time pose recognition accuracy",
    visual: "pose",
    tags: ["CNN", "LSTM", "Sensor Fusion", "LLM"],
  },
  {
    title: "Mobile Pipelines Dashboard",
    category: "swe",
    hashtags: ["#sap", "#fullstack"],
    status: "Production",
    description:
      "Built from scratch with a two-person core team. I owned the architecture, SQL schema, REST APIs and full-stack app for real-time CI/CD pipeline health.",
    metric: "200+",
    metricLabel: "mobile teams with real-time pipeline visibility",
    visual: "dashboard",
    tags: ["REST APIs", "SQL", "Full-stack"],
  },
  {
    title: "Pipeline Telemetry",
    category: "data",
    hashtags: ["#sap", "#go"],
    status: "Production",
    description:
      "A Go collector captures JSON telemetry from multiple CI/CD orchestrators and streams it through pub/sub into one normalised SQL schema for diagnostics.",
    metric: "1 schema",
    metricLabel: "unifying telemetry from multiple orchestrators",
    visual: "pipeline",
    tags: ["Go", "Pub/Sub", "SQL"],
  },
  {
    title: "LLM Log Analysis",
    category: "ml",
    hashtags: ["#sap", "#llm"],
    status: "Production",
    description:
      "I studied failure patterns across large volumes of unstructured logs, then integrated an internal LLM to surface the relevant errors automatically.",
    metric: "15–20m",
    metricLabel: "of manual log tracing saved per incident",
    visual: "logs",
    tags: ["LLMs", "Python", "Logs"],
  },
];

export const experience: { role: string; org: string; dates: string; kind: string; points: string[] }[] = [
  {
    role: "MS, Data Science",
    org: "University of Washington",
    dates: "2026 — 2028",
    kind: "Education",
    points: [
      "Member, Research & Analytics Team, Data Science Society: team research project with peer review of proposals, methods and presentations.",
    ],
  },
  {
    role: "Developer Associate",
    org: "SAP Labs India",
    dates: "2024 — 2026",
    kind: "Full-time",
    points: [
      "Co-built the Mobile Pipelines Dashboard from scratch, giving 200+ mobile teams real-time CI/CD health visibility.",
      "Unified telemetry from multiple orchestrators into a normalised SQL schema through a Go collector and pub/sub.",
      "Integrated an LLM into log analysis, saving 15–20 minutes of manual tracing per incident.",
      "Worked with teams in Germany and Canada; led knowledge-transfer sessions.",
    ],
  },
  {
    role: "Summer Intern",
    org: "SAP Labs India",
    dates: "2023",
    kind: "Internship",
    points: ["Automated customer registration and sales order workflows with SAP Conversational AI."],
  },
  {
    role: "B.E., Computer Science",
    org: "College of Engineering Guindy",
    dates: "2020 — 2024",
    kind: "Education",
    points: [
      "Anna University, Chennai. CGPA 9.05 / 10.",
      "Head of Marketing, Student Entrepreneurship Club; Head of Content & Secretary, Pixels Photography Club.",
      "HackOn 2.0 by MLH: Top 25 teams.",
    ],
  },
];
