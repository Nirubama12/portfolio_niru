// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nirubama Anbhazhakan",
  firstName: "Nirubama",
  initials: "NA",
  location: "Seattle, WA",
  availability: "Open to SWE, Data Science & ML roles",
  // Rotating words in the hero: "I build …"
  roles: ["backend systems.", "data pipelines.", "ML models.", "LLM applications.", "things people use."],
  quote: "Messy real-world data, meet a real user.",
  now: [
    { label: "Studying", value: "MS Data Science @ UW" },
    { label: "Building", value: "DriftLens, an LLM drift auditor" },
    { label: "Researching", value: "UW Data Science Society" },
  ],
  email: "nirubama.anbu@yahoo.in",
  tagline: "I build software, data pipelines and AI that people actually use.",
  intro:
    "MS Data Science student at the University of Washington, previously a Developer Associate at SAP Labs. I work across backend systems, data engineering, machine learning and LLM applications.",
  socials: [
    { label: "GitHub", url: "https://github.com/Nirubama12" },
    { label: "LinkedIn", url: "https://linkedin.com/in/nirubama-anbu" },
    { label: "Email", url: "mailto:nirubama.anbu@yahoo.in" },
  ],
  // Paragraphs may contain simple <strong> tags.
  about: [
    "I'm a software engineer turned data scientist based in Seattle. For two years at <strong>SAP Labs India</strong>, I co-built the Mobile Pipelines Dashboard used by 200+ mobile teams. I also brought an LLM into production log analysis, saving engineers 15–20 minutes per incident.",
    "I'm now pursuing an <strong>MS in Data Science at the University of Washington</strong>. My focus is LLM evaluation, agentic AI and applied ML. I earned my B.E. in Computer Science at the College of Engineering Guindy, and I hold a pending patent for an AI yoga coach built on a digital twin.",
    "I like problems where messy real-world data meets a real user, whether that's unstructured CI/CD logs or invoices from a dozen different vendors.",
  ],
  stats: [
    { value: "200+", label: "Mobile teams on my dashboard" },
    { value: "93.45%", label: "Pose recognition accuracy (patent pending)" },
    { value: "2nd / 22", label: "Claude Impact Lab Hackathon" },
  ],
};

export const skills: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["Python", "Go", "SQL", "TypeScript", "JavaScript"] },
  {
    title: "Backend & Data",
    items: ["FastAPI", "Flask", "Node.js", "REST APIs", "MySQL", "Schema Design", "Data Pipelines", "Pub/Sub"],
  },
  {
    title: "ML & Deep Learning",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "CNN / GRU / LSTM", "Embeddings", "UMAP"],
  },
  {
    title: "LLM & Agentic AI",
    items: ["RAG", "LangChain", "LangGraph", "Claude API", "Ollama", "Prompt Design", "LLM Evaluation"],
  },
  {
    title: "Tools & Fundamentals",
    items: ["Git", "Docker", "React", "CI/CD", "Data Structures & Algorithms", "Object-Oriented Design"],
  },
];

export type ProjectCategory = "ml" | "swe" | "data";

export type Project = {
  title: string;
  category: ProjectCategory;
  badge: string;
  status: string;
  description: string;
  tags: string[];
  // e.g. [{ label: "Code", url: "https://github.com/Nirubama12/driftlens" }]
  links?: { label: string; url: string }[];
  featured?: boolean;
  award?: boolean;
};

export const projects: Project[] = [
  {
    title: "Neri Cash: Cash-Flow Copilot",
    category: "data",
    featured: true,
    award: true,
    badge: "Hackathon · 2nd of 22",
    status: "Oct 2026",
    description:
      "A copilot for small businesses that forecasts cash 13 weeks ahead and suggests daily actions, such as which customer to chase or which bill to push back. I owned data ingestion across CSV, XLSX, invoice links and Zoho. Built at the Claude Impact Lab Hackathon (Seattle AI Week).",
    tags: ["Claude API", "Forecasting", "Data Ingestion", "Zoho"],
  },
  {
    title: "DriftLens",
    category: "ml",
    badge: "LLM Evaluation",
    status: "In progress",
    description:
      "An LLM behaviour auditing tool that measures how outputs shift between prompt and model versions. It embeds outputs with nomic-embed, tracks cosine-similarity drift by input category, plots a UMAP 2D view, and writes a plain-English audit report.",
    tags: ["Python", "nomic-embed", "UMAP", "LLMs"],
  },
  {
    title: "Digital Twin Yoga Assistant",
    category: "ml",
    badge: "Research · Patent pending",
    status: "No. 202441058975",
    description:
      "A real-time pose-correction coach that reaches 93.45% recognition accuracy with CNN, GRU and LSTM models on fused camera, footrest and motion-sensor data. A digital-twin avatar shows users their pose, and an LLM gives personalised corrective feedback.",
    tags: ["CNN", "LSTM", "Sensor Fusion", "LLM", "RecSys"],
  },
  {
    title: "Mobile Pipelines Dashboard",
    category: "swe",
    badge: "SAP Labs",
    status: "Production",
    description:
      "Designed and built from scratch with a two-person core team. I owned the architecture, SQL schema, REST APIs and full-stack app. It gives 200+ mobile teams real-time CI/CD pipeline health visibility.",
    tags: ["Full-stack", "REST APIs", "SQL", "CI/CD"],
  },
  {
    title: "Pipeline Telemetry Platform",
    category: "data",
    badge: "SAP Labs",
    status: "Production",
    description:
      "A Go data collector captures telemetry as JSON from multiple CI/CD orchestrators. It sends the data through pub/sub into one normalised SQL schema, which powers real-time diagnostics and LLM analysis.",
    tags: ["Go", "Pub/Sub", "SQL", "JSON"],
  },
  {
    title: "LLM-Powered Log Analysis",
    category: "ml",
    badge: "SAP Labs",
    status: "Production",
    description:
      "I studied failure patterns across large volumes of unstructured logs, then integrated an internal LLM to surface the relevant errors automatically. It cuts 15–20 minutes of manual log tracing per incident.",
    tags: ["LLMs", "Log Analysis", "Python"],
  },
];

export const experience: { role: string; org: string; dates: string; kind: string; points: string[] }[] = [
  {
    role: "MS, Data Science (expected 2028)",
    org: "University of Washington",
    dates: "Sep 2026 – May 2028",
    kind: "Education",
    points: [
      "Member, Research & Analytics Team, Data Science Society: team research project with peer review of proposals, methods and presentations.",
    ],
  },
  {
    role: "Developer Associate",
    org: "SAP Labs India",
    dates: "Jul 2024 – Jul 2026",
    kind: "Full-time",
    points: [
      "Co-built the Mobile Pipelines Dashboard from scratch, giving 200+ mobile teams real-time CI/CD health visibility.",
      "Unified telemetry from multiple orchestrators into a normalised SQL schema through a Go collector and pub/sub.",
      "Integrated an LLM into log analysis, saving 15–20 minutes of manual tracing per incident.",
      "Worked with teams in Germany and Canada; documented the architecture and led knowledge-transfer sessions.",
    ],
  },
  {
    role: "Summer Intern",
    org: "SAP Labs India",
    dates: "Jun 2023 – Aug 2023",
    kind: "Internship",
    points: ["Automated customer registration and sales order workflows with SAP Conversational AI."],
  },
  {
    role: "B.E., Computer Science",
    org: "College of Engineering Guindy",
    dates: "Nov 2020 – Apr 2024",
    kind: "Education",
    points: [
      "Anna University, Chennai. CGPA 9.05 / 10.",
      "Head of Marketing, Student Entrepreneurship Club (Startify, Enantra); Head of Content & Secretary, Pixels Photography Club.",
      "HackOn 2.0 by MLH: Top 25 teams.",
    ],
  },
];
