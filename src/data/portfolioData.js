export const PROFILE = {
  monogram: "PR",
  name: "Priyaranjan R.",
  handle: "priyaranjan",
  roles: [
    "Full-Stack Software Engineer",
    "Backend Engineer",
    "AI / ML Developer",
  ],
  location: "Chennai, India",
  phone: "+91 9790758254",
  email: "rpriyaranjan63@gmail.com",
  linkedin: "https://linkedin.com/in/priyaranjan-r-31885127a",
  github: "https://github.com/Priyaranjan-R",
  educationShort: "SASTRA · B.Tech CSE (2023–2027)",
  availability: "OPEN TO ROLES & COLLABORATIONS",
};

export const NAV_ITEMS = [
  { number: "01", label: "Work", href: "#work" },
  { number: "02", label: "About", href: "#about" },
  { number: "03", label: "Experience", href: "#experience" },
  { number: "04", label: "Stack", href: "#stack" },
  { number: "05", label: "Contact", href: "#contact" },
];

export const TICKER_ITEMS = [
  "FULL-STACK ENGINEERING",
  "BACKEND SYSTEMS",
  "APPLIED AI / ML",
  "MULTILINGUAL NLP",
  "RELATIONAL DATA MODELLING",
  "REAL-TIME TELEMETRY",
];

export const PROJECTS = [
  {
    id: "nextrec",
    number: "01",
    name: "NextRec",
    type: "Full-Stack Product",
    year: "2026",
    summary:
      "A discovery and tracking platform unifying anime, movies, television shows and games around a structured recommendation engine.",
    description:
      "Built end-to-end with a relational PostgreSQL schema, authenticated REST APIs, and a weighted recommendation layer that ranks titles from genres, user ratings, favorites and media-type overlap.",
    highlights: [
      { label: "ENGINE", value: "Weighted ranking by genres, favorites, ratings & media type (excludes tracked items)" },
      { label: "API", value: "Express REST APIs with JWT authentication flows" },
      { label: "DATA", value: "Watchlists, reviews & normalized PostgreSQL via Prisma" },
    ],
    stack: ["React", "Node.js", "Express.js", "PostgreSQL", "Prisma", "JWT"],
    image: "/nextrec-preview.jpg",
    imageAlt: "NextRec recommendation and media discovery platform interface",
    displayUrl: "nextrec.netlify.app",
    links: [
      { label: "Live Product", href: "https://nextrec.netlify.app/", primary: true },
      { label: "GitHub Source", href: "https://github.com/Priyaranjan-R/NextRec" },
    ],
    caseStudy: {
      subtitle: "SYSTEM ARCHITECTURE & DATA FLOW",
      overview:
        "NextRec consolidates four separate entertainment verticals—anime, movies, TV shows, and games—into a single relational backend so user taste signals reinforce each other across media types.",
      pipeline: [
        {
          step: "01",
          layer: "CLIENT",
          title: "React Discovery Interface",
          detail: "Category browsing, title details, search, personal watchlists, favorites and reviews.",
        },
        {
          step: "02",
          layer: "API & AUTH",
          title: "Express.js REST + JWT",
          detail: "Stateless token authentication, route guards, validated payloads and clean controller boundaries.",
        },
        {
          step: "03",
          layer: "RANKING",
          title: "Weighted Recommendation Layer",
          detail: "Scores candidate titles from shared genres, explicit ratings, favorited entries and media-type affinity while excluding already-tracked items.",
        },
        {
          step: "04",
          layer: "STORAGE",
          title: "PostgreSQL + Prisma ORM",
          detail: "Normalized relational models connecting users, media items, watchlists, ratings and written reviews.",
        },
      ],
      decisions: [
        {
          heading: "Relational modelling over flat documents",
          body: "Watchlists, user ratings, favorites and reviews share tight foreign-key relationships across media entities, making PostgreSQL with Prisma ideal for consistent queries and ranking joins.",
        },
        {
          heading: "Transparent weighted scoring",
          body: "Instead of an opaque black box, weighting genres, ratings, favorites and media-type overlap (and excluding already-tracked titles) keeps recommendations deterministic, debuggable and responsive right after a user saves a title.",
        },
        {
          heading: "Cohesive multi-media contract",
          body: "A single REST contract serves anime, movies, television and games consistently so the frontend avoids fragmented state pipelines.",
        },
      ],
    },
  },
  {
    id: "loclang",
    number: "02",
    name: "LocLang",
    type: "Multilingual AI / NLP",
    year: "2026",
    summary:
      "An English-to-Indic neural translation system fine-tuned with LoRA adapters on top of IndicTrans2 for natural regional phrasing.",
    description:
      "Adapts ai4bharat/indictrans2-en-indic-1B across five major South Asian languages using 196 base EN rows × 5 languages, 1,000 casual and 2,000 clean self-distilled parallel sentences with Devanagari preprocessing via IndicProcessor, deployed to Hugging Face Spaces.",
    highlights: [
      { label: "LANGUAGES", value: "Tamil, Hindi, Telugu, Malayalam & Kannada" },
      { label: "DATASET", value: "196 base EN × 5 langs, 1,000 casual & 2,000 self-distilled pairs" },
      { label: "PIPELINE", value: "Devanagari preprocessing via IndicProcessor & Gradio demo" },
    ],
    stack: ["Python", "PyTorch", "IndicTrans2", "LoRA", "Hugging Face", "Transformers"],
    links: [
      { label: "Live Demo", href: "https://huggingface.co/spaces/romeo7/LocLang-Demo", primary: true },
      { label: "Model Card", href: "https://huggingface.co/romeo7/LocLang" },
    ],
    translations: [
      { code: "ta", label: "Tamil", native: "தமிழ்", output: "வார்த்தைகள் உலகங்களை இணைக்கின்றன." },
      { code: "hi", label: "Hindi", native: "हिन्दी", output: "शब्द दुनिया को जोड़ते हैं।" },
      { code: "te", label: "Telugu", native: "తెలుగు", output: "పదాలు ప్రపంచాలను కలుపుతాయి." },
      { code: "ml", label: "Malayalam", native: "മലയാളം", output: "വാക്കുകൾ ലോകങ്ങളെ ബന്ധിപ്പിക്കുന്നു." },
      { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", output: "ಪದಗಳು ಜಗತ್ತುಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ." },
    ],
    caseStudy: {
      subtitle: "TRAINING & INFERENCE PIPELINE",
      overview:
        "LocLang fine-tunes a lightweight LoRA adapter on ai4bharat/indictrans2-en-indic-1B to improve natural English-to-Indic translation quality while keeping adaptation and deployment practical.",
      pipeline: [
        {
          step: "01",
          layer: "CORPUS",
          title: "Curated Parallel Dataset",
          detail: "196 base EN rows × 5 languages combined with 1,000 casual and 2,000 clean self-distilled parallel sentences.",
        },
        {
          step: "02",
          layer: "PREPROCESS",
          title: "IndicProcessor Pipeline",
          detail: "Devanagari preprocessing, script normalization, language-tag formatting and tokenization prior to training & inference.",
        },
        {
          step: "03",
          layer: "ADAPTATION",
          title: "IndicTrans2-1B + LoRA",
          detail: "Parameter-efficient fine-tuning targeting translation adaptation across 5 South Asian languages.",
        },
        {
          step: "04",
          layer: "SERVING",
          title: "Hugging Face & Gradio Demo",
          detail: "Published model weights on Hugging Face Hub paired with an accessible live web interface.",
        },
      ],
      decisions: [
        {
          heading: "LoRA instead of full fine-tuning",
          body: "Parameter-efficient adapters preserve the pretrained multilingual representation of IndicTrans2-1B while keeping compute cost, memory footprint and model artifact size compact.",
        },
        {
          heading: "Blending registers in training data",
          body: "Mixing formal base pairs with casual phrasing and self-distilled examples helps the model avoid stiff literal phrasing across Tamil, Hindi, Telugu, Malayalam and Kannada.",
        },
        {
          heading: "Reproducible public deployment",
          body: "Hosting both the model card and an interactive Gradio demo on Hugging Face lets anyone inspect and test translations directly in the browser.",
        },
      ],
    },
  },
];

export const SYSTEM_LAYERS = [
  {
    index: "L4",
    name: "Product Interfaces",
    detail: "Responsive React views, editorial typography, accessible interaction patterns",
  },
  {
    index: "L3",
    name: "Backend & APIs",
    detail: "Node.js, Express, REST contracts, JWT authentication, modular Java services",
  },
  {
    index: "L2",
    name: "Data & Telemetry",
    detail: "PostgreSQL, MySQL, MongoDB, Prisma ORM, live MQTT sensor streams",
  },
  {
    index: "L1",
    name: "Intelligent Processing",
    detail: "LoRA fine-tuning, OCR pipelines, diagnostic interpretation, FFT signal analysis",
  },
];

export const ABOUT_PILLARS = [
  {
    number: "01",
    title: "Product Thinking",
    description: "Start with the user friction and real workflow before choosing the stack.",
  },
  {
    number: "02",
    title: "Systems Engineering",
    description: "Care about schemas, latency, modularity, and how layers communicate underneath.",
  },
  {
    number: "03",
    title: "End-to-End Ownership",
    description: "Carry ideas from exploratory notebooks and backend APIs to deployed interfaces.",
  },
];

export const EXPERIENCE = [
  {
    number: "01",
    period: "DEC 2025",
    role: "AI/ML Developer Intern",
    company: "Ecosoft Zolutions Pvt. Ltd.",
    location: "Chennai, India",
    domain: "APPLIED OCR & AI",
    bullets: [
      "Evaluated PaddleOCR and Nanonets OCR workflows and selected a Python-based pipeline for production prototyping.",
      "Integrated AI-powered interpretation to translate extracted vehicle diagnostic fault codes into clear, readable insights.",
    ],
    tags: ["Python", "PaddleOCR", "Nanonets", "AI Interpretation"],
  },
  {
    number: "02",
    period: "NOV 2025",
    role: "Software Development Intern",
    company: "Celcom Solutions",
    location: "Chennai, India",
    domain: "SOFTWARE ENGINEERING",
    bullets: [
      "Implemented Java programming tasks centered on algorithmic problem-solving, core data structures and deterministic logic.",
      "Reviewed existing Java codebases and contributed structured, modular updates aligned with assigned specifications.",
    ],
    tags: ["Java", "Data Structures", "Algorithms", "Code Review"],
  },
  {
    number: "03",
    period: "JUN — JUL 2025",
    role: "Summer Intern",
    company: "Innospace Automation Services Pvt. Ltd.",
    location: "Chennai, India",
    domain: "IOT & SIGNAL ANALYSIS",
    bullets: [
      "Built real-time industrial motor monitoring dashboards using Python, JavaScript and Matplotlib.",
      "Applied FFT-based and per-cycle frequency analysis to live MQTT sensor streams for predictive fault detection.",
    ],
    tags: ["Python", "JavaScript", "Matplotlib", "MQTT", "FFT Analysis"],
  },
];

export const LEADERSHIP = {
  role: "Robotics Club Lead",
  organization: "SASTRA Deemed University",
  label: "LEADERSHIP & COMMUNITY",
  description:
    "Guiding student robotics initiatives, coordinating collaborative hardware-software builds, and mentoring peers through hands-on technical exploration.",
  tags: ["Leadership", "Robotics", "Collaboration"],
};

export const SKILL_GROUPS = [
  {
    number: "01",
    title: "Programming",
    subtitle: "CORE LANGUAGES",
    items: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript"],
  },
  {
    number: "02",
    title: "Backend & Databases",
    subtitle: "SYSTEMS & PERSISTENCE",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma",
    ],
  },
  {
    number: "03",
    title: "AI / ML",
    subtitle: "INTELLIGENT SYSTEMS",
    items: [
      "PyTorch",
      "Hugging Face",
      "Transformers",
      "LoRA",
      "PaddleOCR",
      "Scikit-learn",
      "XGBoost",
    ],
  },
  {
    number: "04",
    title: "Frontend & Systems",
    subtitle: "INTERFACES & INFRASTRUCTURE",
    items: [
      "React",
      "HTML",
      "CSS",
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "MQTT",
      "FFT Analysis",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "SASTRA Deemed University",
  period: "2023 — 2027 (Expected)",
  location: "Kumbakonam, India",
};

export const CREDENTIALS = [
  {
    number: "01",
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    category: "AI FOUNDATIONS",
  },
  {
    number: "02",
    title: "Programming, Data Structures and Algorithms using Python",
    issuer: "NPTEL",
    category: "COMPUTER SCIENCE",
  },
  {
    number: "03",
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    category: "FRONTEND",
  },
  {
    number: "04",
    title: "Master Program in Full Stack Development",
    issuer: "FITA Academy",
    category: "FULL-STACK",
  },
];

export const BEYOND_CODE = [
  "Football",
  "Gaming",
  "Anime & Manga",
  "Robotics",
  "Systems Tinkering",
];
