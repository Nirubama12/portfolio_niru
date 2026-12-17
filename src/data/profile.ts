// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nirubama Anbhazhakan",
  firstName: "Nirubama",
  displayName: "Niru",
  // Photo in public/ (cropped face to mid-chest, 4:5). Set to "" to hide it.
  photo: "me.jpg",
  // Résumé PDF in public/. Set to "" to hide the download buttons.
  resume: "Nirubama_Anbhazhakan_Resume.pdf",
  email: "niru12@uw.edu",
  location: "Seattle, WA",
  availability: "Open to work",
  roleLine: "Software · Data Science · ML",
  headline:
    "Hi, I'm Nirubama Anbhazhakan, a software engineer and data scientist building reliable backend systems, data pipelines and LLM applications in Seattle.",
  intro:
    "MS Data Science at the University of Washington. Previously two years at SAP Labs, where I built a dashboard used by 200+ mobile teams and put an LLM into production log analysis.",
  socials: [
    { label: "GitHub", url: "https://github.com/Nirubama12" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nirubama-anbu/" },
    { label: "Email", url: "mailto:niru12@uw.edu" },
  ],
  about: {
    title: "About me.",
    text:
      "I'm doing an MS in Data Science at the University of Washington (2026 – 2028), focused on LLM evaluation, agentic AI and applied ML. Before that I spent two years as a Developer Associate at SAP Labs India, co-building the Mobile Pipelines Dashboard used by 200+ mobile teams, from the SQL schema and REST APIs to a Go telemetry collector and an LLM that surfaces errors from build logs. Right now I'm building DriftLens, a tool that measures how an LLM's behaviour drifts between model versions, and I lead a mechanistic interpretability study as Research & Analytics Lead at the UW Data Science Society. I'm looking for software engineering, data science and ML internships and roles, working on backend systems, data pipelines or LLM applications.",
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
export type ProjectVisual = "forecast" | "scatter" | "pose" | "dashboard" | "pipeline" | "logs" | "stock" | "guideline";

export type Project = {
  title: string;
  subtitle: string;
  category: ProjectCategory;
  hashtags: string[];
  status: string;
  // Big line inside the card: [before, highlighted, after]
  headline: [string, string, string];
  description: string;
  features: string[];
  metric: string;
  metricLabel: string;
  highlights?: { value: string; label: string }[];
  role: string;
  visual: ProjectVisual;
  tags: string[];
  // e.g. [{ label: "Code", url: "https://github.com/Nirubama12/driftlens" }]
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    title: "Mobile Pipelines Dashboard",
    subtitle: "CI/CD observability platform",
    category: "swe",
    hashtags: ["#sap", "#fullstack", "#go", "#llm"],
    status: "SAP Labs · 2024–2026",
    headline: ["Real-time CI/CD health for ", "200+ mobile teams", "."],
    description:
      "An end-to-end platform built from scratch at SAP Labs. A Go collector captures JSON telemetry from multiple CI/CD orchestrators and streams it through pub/sub into one normalised SQL schema. REST APIs and a full-stack dashboard turn that into live pipeline health, and an internal LLM reads unstructured build logs to surface the errors that matter.",
    features: ["Architecture & SQL schema", "REST APIs + full-stack app", "Go collector + pub/sub", "LLM log analysis"],
    metric: "200+",
    metricLabel: "mobile teams with real-time pipeline visibility",
    highlights: [
      { value: "1 schema", label: "unifying telemetry from multiple orchestrators" },
      { value: "15–20m", label: "of manual log tracing saved per incident" },
    ],
    role: "Co-built it from scratch in a two-person core team, owning the architecture, schema design and full-stack development. Worked with teams in Germany and Canada and led the knowledge-transfer sessions.",
    visual: "dashboard",
    tags: ["Full-stack", "REST APIs", "SQL", "Go", "Pub/Sub", "LLMs"],
  },
  {
    title: "No-Code CHT Configuration",
    subtitle: "Clinical guideline → health-worker form, with Medic",
    category: "ml",
    hashtags: ["#aws", "#bedrock", "#healthtech"],
    status: "AWS Breaking Barriers 2026",
    headline: ["Turning WHO clinical guidelines into ", "deployable health forms", "."],
    description:
      "Built with Medic at the AWS Breaking Barriers Hackathon. A clinician uploads a guideline PDF, Claude on Amazon Bedrock extracts its decision logic into a versioned JSON logic model, and automatic checks test every rule against the source text and golden cases. A program officer and a clinician then sign off, and the locked version compiles into a Community Health Toolkit form for community health workers.",
    features: ["PDF → logic model with Claude on Bedrock", "Schema, quote & cross-checks", "Two-person clinical sign-off", "Compiles to CHT forms"],
    metric: "12",
    metricLabel: "Medic-confirmed golden test cases every logic model must pass",
    highlights: [
      { value: "Serverless", label: "Lambda, API Gateway, S3, SQS, DynamoDB and EventBridge, defined in CDK" },
      { value: "2 sign-offs", label: "program officer then clinician, enforced in code" },
    ],
    role: "Integrated Amazon Bedrock into the pipeline, built the validation and cross-check step that compares extracted logic against the guideline, assembled the golden test cases with Medic, and added versioning for re-uploaded PDFs.",
    visual: "guideline",
    tags: ["AWS Lambda", "Bedrock", "DynamoDB", "S3 / SQS", "CDK", "TypeScript", "React"],
    links: [{ label: "Code", url: "https://github.com/UtG1209/Medic-Mobile---AWS-Breaking-Barrier-" }],
  },
  {
    title: "Neri Cash",
    subtitle: "Cash-flow copilot for small businesses",
    category: "data",
    hashtags: ["#hackathon", "#fintech"],
    status: "Claude Impact Lab · Oct 2026",
    headline: ["Forecasting cash, ", "13 weeks", " ahead."],
    description:
      "A copilot for small-business owners whose vendors and customers all use different invoice formats and payment terms. It ingests messy CSV, XLSX, invoice-link and Zoho data, forecasts cash 13 weeks ahead and suggests what to do today, such as which customer to chase or which bill to push back.",
    features: ["Multi-source data ingestion", "13-week cash forecast", "Daily next actions"],
    metric: "2nd / 22",
    metricLabel: "teams at the Claude Impact Lab Hackathon, Seattle AI Week",
    role: "Owned the data-ingestion layer, turning every source format into data the forecast could use. Built with a team and a trading-company owner as product partner.",
    visual: "forecast",
    tags: ["Claude API", "Python", "Forecasting", "Data Ingestion", "Zoho"],
  },
  {
    title: "DriftLens",
    subtitle: "LLM behaviour auditing tool",
    category: "ml",
    hashtags: ["#llm", "#evaluation"],
    status: "In progress",
    headline: ["Catching ", "LLM behaviour drift", " before users do."],
    description:
      "A tool that measures how LLM behaviour shifts between prompt and model versions, so changes are caught by testing instead of noticed by accident. It embeds outputs, measures cosine-similarity drift per input category, maps the shift in 2D and writes a plain-English audit report.",
    features: ["nomic-embed embeddings", "Per-category cosine drift", "UMAP 2D view", "LLM-written audit report"],
    metric: "v1 → v2",
    metricLabel: "behaviour drift measured per input category",
    role: "Solo project: designing the evaluation method, the embedding pipeline and the reporting.",
    visual: "scatter",
    tags: ["Python", "nomic-embed", "UMAP", "LLM evaluation"],
  },
  {
    title: "StockIt",
    subtitle: "Paper-trading web app",
    category: "swe",
    hashtags: ["#flask", "#fintech"],
    status: "2022",
    headline: ["Paper trading for ", "Indian equities", "."],
    description:
      "A web app for practising trading without real money. It pulls 15-minute market data for NSE stocks with yfinance into MySQL, lets users buy and sell with virtual cash, tracks holdings at average cost, and shows top gainers, losers and movers alongside one-year Plotly price charts and stock fundamentals.",
    features: ["Live 15-min NSE data", "Buy / sell with virtual cash", "Portfolio at average cost", "Gainers, losers & movers"],
    metric: "20",
    metricLabel: "NSE stocks tracked with live intraday data",
    role: "Built the Flask backend, MySQL schema, trading logic and Plotly charts.",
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
      title: "Do hallucination neurons drive fabricated tool calls?",
      org: "Research & Analytics Lead · Data Science Society, UW",
      dates: "Oct 2026 – present",
      text: "Leading a mechanistic interpretability study on whether hallucination neurons cause agents to fabricate tool calls. Probing Gemma-3-4B-IT on BFCL v3 with L1-regularised logistic regression, with pre-registered hypotheses and bootstrap confidence intervals.",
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
      "Research & Analytics Lead, Data Science Society: leading a mechanistic interpretability study on hallucination neurons and fabricated tool calls in agents (Gemma-3-4B-IT, BFCL v3).",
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
