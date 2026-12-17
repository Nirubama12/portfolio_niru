// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nirubama Anbhazhakan",
  displayName: "Niru",
  // Photo in public/ (cropped face to mid-chest, 4:5). Set to "" to hide it.
  photo: "me.jpg",
  // Résumé PDF in public/. Set to "" to hide the download buttons.
  resume: "Nirubama_Anbhazhakan_Resume.pdf",
  email: "niru12@uw.edu",
  location: "Seattle, WA",
  availability: "Open to work",
  roleLine: "ML · Data Science · Forward Deployed",
  headline:
    "Hi, I'm Nirubama Anbhazhakan, an ML engineer and data scientist with a software engineering background, building LLM applications, models and data pipelines that ship to real users.",
  socials: [
    { label: "GitHub", url: "https://github.com/Nirubama12" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nirubama-anbu/" },
    { label: "Email", url: "mailto:niru12@uw.edu" },
  ],
  about: {
    title: "About me.",
    text:
      "I'm doing an MS in Data Science at the University of Washington (2026 – 2028), focused on LLM evaluation, agentic AI and applied ML. My engineering foundation comes from two years as a Developer Associate at SAP, owning the architecture and full-stack build of the Mobile Pipelines Dashboard used by 200+ mobile teams, from the SQL schema and REST APIs to a Go telemetry collector and an LLM that classifies errors in build logs. Right now I'm building DriftLens, a tool that measures how an LLM's behavior drifts between model versions, and I lead a mechanistic interpretability study as Research & Analytics Lead at the UW Data Science Society. I'm looking for ML engineering, data science and forward deployed engineering internships and roles, where I can build ML and LLM systems alongside customers and take them to production.",
  },
};

export const skills: { title: string; blurb: string; items: string[] }[] = [
  {
    title: "Machine Learning",
    blurb: "Models from notebook to real-time inference.",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "Vertex AI", "Computer Vision", "CNN / GRU / LSTM", "Embeddings", "UMAP", "Sensor Fusion"],
  },
  {
    title: "LLMs & Agents",
    blurb: "Retrieval, agents and evaluation you can measure.",
    items: ["RAG", "LangChain", "LangGraph", "Claude API", "Claude Code", "Ollama", "Prompt Design", "LLM Evaluation"],
  },
  {
    title: "Backend & Data",
    blurb: "APIs, schemas and pipelines that hold up in production.",
    items: ["Python", "Go", "SQL", "C++", "FastAPI", "Flask", "Node.js", "REST APIs", "MySQL", "Pub/Sub", "Data Pipelines"],
  },
  {
    title: "Tools & Craft",
    blurb: "The fundamentals behind everything else.",
    items: ["TypeScript", "JavaScript", "React", "Git", "Docker", "CI/CD", "DSA", "OOD"],
  },
];

export type ProjectCategory = "ml" | "swe" | "data";
export type ProjectVisual = "forecast" | "scatter" | "pose" | "dashboard" | "medallion" | "stock" | "guideline";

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
    title: "No-Code CHT Configuration",
    subtitle: "Clinical guideline → health-worker form, with Medic",
    category: "ml",
    hashtags: ["#aws", "#bedrock", "#healthtech"],
    status: "AWS Breaking Barriers · Nov 2026",
    headline: ["Turning WHO clinical guidelines into ", "deployable health forms", "."],
    description:
      "Built with Medic at the AWS Breaking Barriers Hackathon. A clinician uploads a guideline PDF, Claude on Amazon Bedrock extracts its decision logic into a versioned JSON logic model, and automatic checks test every rule against the source text and golden cases. A program officer and a clinician then sign off, and the locked version compiles into a Community Health Toolkit form for community health workers.",
    features: ["PDF → logic model with Claude on Bedrock", "Schema, quote & cross-checks", "Two-person clinical sign-off", "JSON → CHT XLSForm compiler"],
    metric: "1st",
    metricLabel: "Medic Mobile's track winner, top 12 teams in the US",
    highlights: [
      { value: "48%", label: "fewer questions per form, verified on 6,400 answer combinations" },
      { value: "$0.07", label: "per generated draft, fully serverless on AWS" },
    ],
    role: "Led a team of 7. Integrated Amazon Bedrock into the pipeline, built the validation and cross-check step that compares extracted logic against the guideline, assembled the golden test cases with Medic, and added versioning for re-uploaded PDFs.",
    visual: "guideline",
    tags: ["AWS Lambda", "Bedrock", "DynamoDB", "S3 / SQS", "CDK", "TypeScript", "React"],
    links: [{ label: "Code", url: "https://github.com/UtG1209/Medic-Mobile---AWS-Breaking-Barrier-" }],
  },
  {
    title: "Smart Beneficiary Targeting Validation",
    subtitle: "Anomaly detection on humanitarian aid data",
    category: "data",
    hashtags: ["#databricks", "#pyspark", "#hackathon"],
    status: "Databricks Hackathon · Nov 2026",
    headline: ["Flagging aid projects that ", "need a second look", "."],
    description:
      "A team-of-3 hackathon build on 17,500+ UN OCHA humanitarian projects. A medallion pipeline on Databricks cleans and joins the data, peer-group median/MAD z-scores flag projects whose targeting or cost looks out of line with similar projects, and a Genie agent lets reviewers ask questions about the flagged ones in plain English.",
    features: ["Bronze → silver → gold pipeline", "Peer-group median/MAD z-scores", "Experiments tracked in MLflow", "Genie agent for reviewers"],
    metric: "0.73 → 0.92",
    metricLabel: "anomaly AUC on synthetic test data",
    highlights: [
      { value: "601", label: "of 15,600 projects (3.9%) flagged for review" },
      { value: "54%", label: "lower cost-prediction error" },
    ],
    role: "Built the medallion pipeline with PySpark, Delta Lake, Unity Catalog and Lakeflow, and developed the anomaly scoring tested in MLflow.",
    visual: "medallion",
    tags: ["PySpark", "Delta Lake", "Unity Catalog", "Lakeflow", "MLflow", "Genie"],
  },
  {
    title: "Mobile Pipelines Dashboard",
    subtitle: "CI/CD observability platform",
    category: "swe",
    hashtags: ["#sap", "#fullstack", "#go", "#llm"],
    status: "SAP · Jul 2024 – Jul 2026",
    headline: ["Real-time CI/CD health for ", "200+ mobile teams", "."],
    description:
      "An end-to-end platform built from scratch at SAP Labs. A Go collector captures JSON telemetry from Jenkins, Azure and GitHub Actions and streams it through pub/sub into one normalized SQL schema. REST APIs and a full-stack dashboard turn that into live pipeline health, and an internal LLM reads unstructured build logs to surface the errors that matter.",
    features: ["Architecture & SQL schema", "REST APIs + full-stack app", "Go collector + pub/sub", "LLM log analysis"],
    metric: "200+",
    metricLabel: "mobile teams with real-time pipeline visibility",
    highlights: [
      { value: "1 schema", label: "unifying Jenkins, Azure and GitHub Actions telemetry" },
      { value: "15–20m", label: "of manual log tracing saved per incident" },
    ],
    role: "Owned the architecture, schema and full-stack build. Researched patterns across large volumes of unstructured logs to design the LLM's classification logic, and documented the architecture and workflows to speed up onboarding.",
    visual: "dashboard",
    tags: ["Full-stack", "REST APIs", "SQL", "Go", "Pub/Sub", "LLMs"],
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
    subtitle: "LLM behavior auditing tool",
    category: "ml",
    hashtags: ["#llm", "#evaluation"],
    status: "In progress",
    headline: ["Catching ", "LLM behavior drift", " before users do."],
    description:
      "A tool that measures how LLM outputs shift between prompt and model versions, so changes are caught by testing instead of noticed by accident. It embeds outputs with nomic-embed and compares cosine similarity per input category to find what drifts. Next up: a UMAP view of embedding movement and an LLM-written plain-English audit report.",
    features: ["nomic-embed embeddings", "Per-category cosine drift", "UMAP view (in progress)", "Audit report (in progress)"],
    metric: "v1 → v2",
    metricLabel: "behavior drift measured per input category",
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
      "A web app for practicing trading without real money. It pulls 15-minute market data for NSE stocks with yfinance into MySQL, lets users buy and sell with virtual cash, tracks holdings at average cost, and shows top gainers, losers and movers alongside one-year Plotly price charts and stock fundamentals.",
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
      { k: "Coaching", v: "An LLM gives personalized corrections, and a recommender tailors workouts to each user's history." },
    ],
    tags: ["Computer Vision", "Sensor Fusion", "Deep Learning", "LLM", "RecSys"],
  },
  other: [
    {
      title: "Do hallucination neurons drive fabricated tool calls?",
      org: "Research & Analytics Lead · Data Science Society, UW",
      dates: "Oct 2026 – present",
      text: "Leading a mechanistic interpretability study on whether hallucination neurons cause agents to fabricate tool calls. Probing Gemma-3-4B-IT on BFCL v3 with L1-regularized logistic regression, with pre-registered hypotheses and bootstrap confidence intervals.",
    },
    {
      title: "LLM behavior drift",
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
    dates: "2026 – 2028 (expected)",
    kind: "Education",
    points: [
      "Research & Analytics Lead, Data Science Society: leading a mechanistic interpretability study on hallucination neurons and fabricated tool calls in agents (Gemma-3-4B-IT, BFCL v3).",
    ],
  },
  {
    role: "Developer Associate",
    org: "SAP · Production Services Team",
    dates: "Jul 2024 – Jul 2026",
    kind: "Full-time",
    points: [
      "Owned the architecture, schema and full-stack build of the Mobile Pipelines Dashboard, used by 200+ mobile teams.",
      "Built a Go data collector unifying telemetry from Jenkins, Azure and GitHub Actions into one SQL schema.",
      "Replaced 15–20 minutes of manual log tracing per incident with classification logic and an internal LLM.",
      "Worked with teams in Germany and Canada and led knowledge-transfer sessions; documented the architecture and workflows to speed up onboarding.",
    ],
  },
  {
    role: "Software Engineer",
    org: "SAP",
    dates: "Jun 2023 – Aug 2023",
    kind: "Internship",
    points: ["Automated customer registration and sales-order workflows with SAP Conversational AI; tested with Tricentis Tosca."],
  },
  {
    role: "B.E., Computer Science and Engineering",
    org: "Anna University, College of Engineering Guindy",
    dates: "Nov 2020 – May 2024",
    kind: "Education",
    points: [
      "Chennai, India. GPA 4.0 / 4.0.",
      "Head of Marketing, Student Entrepreneurship Club: led marketing for flagship events Startify and Enantra. Head of Content & Secretary, Pixels Photography Club.",
      "HackOn 2.0 by MLH: Top 25 teams.",
    ],
  },
];
