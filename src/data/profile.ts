// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nirubama Anbhazhakan",
  firstName: "Nirubama",
  displayName: "Niru",
  // Photo in public/ (cropped face to mid-chest, 4:5). Set to "" to hide it.
  photo: "me.jpg",
  email: "nirubama.anbu@yahoo.in",
  location: "Seattle, WA",
  availability: "Available for roles",
  roleLine: "Software · Data Science · ML",
  // Hero chip that links to the research section
  badge: "Patent filed: AI pose-correction coach",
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
export type ProjectVisual = "forecast" | "scatter" | "pose" | "dashboard" | "pipeline" | "logs" | "stock";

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
  // Wide cards span the full row and can list extra sub-results.
  wide?: boolean;
  highlights?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    title: "Mobile Pipelines Dashboard",
    category: "swe",
    hashtags: ["#sap", "#fullstack", "#go", "#llm"],
    status: "SAP Labs · Production",
    wide: true,
    description:
      "An end-to-end platform built from scratch with a two-person core team at SAP Labs. I owned the architecture, SQL schema, REST APIs and full-stack app. A Go collector captures JSON telemetry from multiple CI/CD orchestrators and streams it through pub/sub into one normalised SQL schema, and an internal LLM reads the unstructured build logs to surface the errors that matter.",
    metric: "200+",
    metricLabel: "mobile teams with real-time CI/CD pipeline health visibility",
    highlights: [
      { value: "1 schema", label: "unifying telemetry from multiple orchestrators" },
      { value: "15–20m", label: "of manual log tracing saved per incident" },
    ],
    visual: "dashboard",
    tags: ["Full-stack", "REST APIs", "SQL", "Go", "Pub/Sub", "LLMs"],
  },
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
    title: "StockIt",
    category: "swe",
    hashtags: ["#flask", "#fintech"],
    status: "2022",
    description:
      "A paper-trading web app for Indian equities. It pulls 15-minute market data with yfinance into MySQL, lets users buy and sell with virtual cash, tracks holdings at average cost, and shows top gainers, losers and movers with Plotly price charts.",
    metric: "20",
    metricLabel: "NSE stocks tracked with live intraday data",
    visual: "stock",
    tags: ["Python", "Flask", "MySQL", "yfinance", "Plotly"],
    links: [{ label: "Code", url: "https://github.com/Nirubama12/StockIt" }],
  },
];

// Research section
export const research = {
  patent: {
    title: "Digital Twin Based Yoga Assistant for Real-Time Pose Correction",
    status: "Patent application filed",
    number: "202441058975",
    summary:
      "An AI coaching system that watches your practice, corrects your pose in real time and adapts your plan, designed as an affordable alternative to in-person training.",
    metric: "93.45%",
    metricLabel: "real-time pose recognition accuracy",
    points: [
      { k: "Models", v: "CNN, GRU and LSTM networks for real-time pose recognition." },
      { k: "Sensing", v: "Multimodal fusion of camera, footrest and motion-sensor data to capture alignment and movement." },
      { k: "Digital twin", v: "A live avatar mirrors the user's body for immersive visual feedback." },
      { k: "Coaching", v: "An LLM gives personalised corrections, and a recommender tailors workouts to each user's history." },
    ],
    tags: ["Computer Vision", "Sensor Fusion", "Deep Learning", "LLM", "RecSys"],
  },
  other: [
    {
      title: "Research & Analytics Team",
      org: "Data Science Society, University of Washington",
      dates: "Oct 2026 – present",
      text: "Collaborating on a team research project, with regular check-ins and peer review of proposals, methods and presentations.",
    },
    {
      title: "LLM behaviour drift",
      org: "Independent · DriftLens",
      dates: "In progress",
      text: "Studying how model outputs shift across prompt and model versions using embedding similarity and UMAP projections.",
    },
  ],
  interests: ["LLM evaluation", "Agentic AI", "Multimodal ML", "Time-series forecasting"],
};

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
