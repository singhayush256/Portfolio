export type SkillTier = 'Hands-on Experience' | 'Familiar With' | 'Currently Learning';

export interface SkillItem {
  name: string;
  tier: SkillTier;
  usage: string;
}

export interface SkillCategory {
  name: string;
  items: SkillItem[];
}

export interface ArchitectureLayer {
  title: string;
  detail: string;
  items: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  challengesAndLearnings: string[];
  futureImprovements: string[];
  screenshots: ProjectScreenshot[];
}

export interface Project {
  id: string;
  num: string;
  name: string;
  title: string;
  tag: string;
  desc: string;
  features: string[];
  stack: string[];
  github: string;
  live?: string;
  liveStatusLabel?: string;
  previewImg?: string;
  previewAlt?: string;
  caseStudy: ProjectCaseStudy;
}

export interface Cert {
  issuer: string;
  name: string;
  img: string;
}

export interface CertGroup {
  title: string;
  items: Cert[];
}

export interface SemesterResult {
  id: string;
  semester: string;
  sgpa: string;
  status: string;
  marksheetUrl?: string;
  marksheetNote: string;
}

export interface ExperienceItem {
  period: string;
  organization: string;
  role: string;
  description: string;
  type: 'leadership' | 'training';
}

export interface AchievementItem {
  title: string;
  context: string;
  description: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

export const SITE_URL = 'https://portfolio-nu-bice-44.vercel.app/';

export const profile = {
  name: 'Ayush Singh',
  title: 'Aspiring Software Engineer',
  subheadline: 'Aspiring Software Engineer | Full-Stack Development | AI & Machine Learning',
  headline: 'Building ideas into meaningful software.',
  shortDescription:
    'Exploring technology, building practical applications, and solving real-world problems through software.',
  location: 'Greater Noida, Uttar Pradesh, India',
  hometown: 'Prayagraj, Uttar Pradesh',
  email: 'singhayushsingh055@gmail.com',
  phoneDisplay: '+91 8114240263',
  phoneHref: 'tel:+918114240263',
  whatsapp: 'https://wa.me/918114240263',
  linkedin: 'https://www.linkedin.com/in/ayush-singh-209866428',
  github: 'https://github.com/singhayush256',
  githubUsername: 'singhayush256',
  instagram: 'https://www.instagram.com/ayushsingh_256/',
  resumePdf: '/assets/Ayush_Singh_Resume.pdf',
};

export const aboutContent = {
  statement:
    'Computer Science & Engineering (AI & ML) undergraduate from Prayagraj, building practical full-stack and AI systems in Greater Noida.',
  paragraphs: [
    "I'm Ayush Singh, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Galgotias College of Engineering & Technology.",
    "I'm an aspiring software engineer who enjoys exploring technology, learning new concepts, and turning ideas into practical solutions. My interests lie in full-stack development, artificial intelligence, and building software that solves real-world problems.",
    "I believe the best way to learn technology is by building with it. Through projects like MediNexa and ResearchMind AI, I'm continuously exploring how modern technologies can be used to create meaningful applications.",
    "I'm currently focused on strengthening my programming and problem-solving skills, understanding software engineering fundamentals, and growing as a developer through hands-on experience.",
  ],
  focusIndicators: [
    { num: '01', label: 'Full-Stack Development' },
    { num: '02', label: 'AI & Machine Learning' },
    { num: '03', label: 'Continuous Learning' },
  ],
};

export const projects: Project[] = [
  {
    id: 'medinexa',
    num: '01',
    name: 'MediNexa',
    title: 'MediNexa — AI-Powered Healthcare Management Platform',
    tag: 'AI-Powered Healthcare Management Platform',
    desc: 'MediNexa is a full-stack healthcare management platform designed to connect patients, doctors, and hospitals through a unified digital healthcare ecosystem. It simplifies healthcare workflows by bringing appointments, medical records, prescriptions, laboratory reports, hospital resources, and telemedicine services into one platform.',
    features: [
      'Role-based patient, doctor, and hospital portals',
      'Appointment management and OPD scheduling',
      'Live hospital and bed availability management',
      'Medical records, lab reports, and digital prescriptions',
      'Telemedicine workflow with integrated consultation chat',
      'AI-powered healthcare assistance with safety guardrails',
      'Hospital operational dashboards',
      'Real-time notifications and healthcare activity tracking',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Socket.IO',
      'AI integrations',
    ],
    github: 'https://github.com/singhayush256/MediNexa',
    live: 'https://medinexa-medicalweb.vercel.app/',
    previewImg: '/assets/projects/medinexa-home.webp',
    previewAlt: 'MediNexa live landing page showing patient portal, hospital portal, and bed search gateways',
    caseStudy: {
      overview:
        'MediNexa is a multi-tenant healthcare management platform structured as a TypeScript monorepo pairing a Next.js 14 App Router web frontend with a NestJS 10 modular domain backend, Neon PostgreSQL via Prisma ORM, Upstash Redis rate limiting, Supabase private document storage, and Socket.IO real-time telemetry.',
      problemStatement:
        'Patients and families often navigate disconnected portals or carry paper records for appointments, prescriptions, and lab results, while during emergencies they lack real-time visibility into ICU, ventilator, or general bed availability across nearby facilities.',
      solution:
        'Built a unified multi-portal architecture separating public discovery, patient self-service (/portal), doctor clinical workstations, hospital operations (/dashboard), and super-admin oversight—enforcing tenant isolation, real-time Socket.IO bed telemetry, signed-URL private vault storage, and a 4-tier failover AI clinical assistant.',
      architectureSummary:
        'Next.js 14 frontend deployed on Vercel communicates over HTTPS REST (/api/v1) and Socket.IO (/events) with a NestJS 10 API gateway on Render protected by JWT + TOTP 2FA, 8-role RBAC, and token-bucket rate limiting.',
      architectureLayers: [
        {
          title: 'Client & Portals (Vercel)',
          detail: 'Next.js 14 App Router, React 18, TypeScript, Tailwind CSS',
          items: ['Public Discovery & Live Beds', 'Patient Portal (/portal)', 'Doctor & Hospital Dashboards', 'BroadcastChannel + Socket.IO Client'],
        },
        {
          title: 'API & Security Core (Render)',
          detail: 'NestJS 10 Modular Domain Backend (62 Modules)',
          items: ['Passport JWT & TOTP 2FA', '8-Role RBAC & Tenant Guards', 'Token-Bucket Rate Limiter', 'Socket.IO /events Gateway'],
        },
        {
          title: 'Data, Vault & AI Layer',
          detail: 'Managed Cloud Persistence & Failover Intelligence',
          items: ['Neon PostgreSQL + Prisma 5', 'Upstash Redis (ioredis)', 'Supabase medinexa-vault (Signed URLs)', '4-Tier AI Cascade + Dosage Guard'],
        },
      ],
      challengesAndLearnings: [
        'Preventing cross-tenant IDOR access across 8 user roles required enforcing server-side hospital/patient scoping guards and strict CORS origin allowlisting.',
        'Handling Render free-tier cold starts (~45–50s wake latency) and missing Redis environments led to adding graceful in-memory rate-limit/WebSocket fallbacks.',
        'Designing resilient clinical AI guidance meant adding a deterministic overdose/emergency interceptor and multi-provider failover (Claude → Gemini → OpenAI → Clinical Rules Engine).',
      ],
      futureImprovements: [
        'Integrate ABDM Health Information Exchange & Consent Manager (HIE-CM) workflows.',
        'Add HL7 FHIR R4 schema export for cross-facility electronic health record interoperability.',
        'Deploy the standalone Python ML forecasting service for dedicated cloud bed-occupancy predictions.',
      ],
      screenshots: [
        {
          src: '/assets/projects/medinexa-home.webp',
          alt: 'MediNexa live landing screen with Patient Portal, Hospital Portal, and Public Bed Search',
          caption: 'Landing Gateway — Patient Portal, Hospital Portal, and Public Live Bed Search (medinexa-medicalweb.vercel.app)',
        },
        {
          src: '/assets/projects/medinexa-portal-login.webp',
          alt: 'MediNexa Healthcare OS authentication screen with role switcher',
          caption: 'Healthcare OS Sign-In — Role-scoped authentication with TOTP 2FA support and demo role switcher',
        },
      ],
    },
  },
  {
    id: 'researchmind',
    num: '02',
    name: 'ResearchMind AI',
    title: 'ResearchMind AI — AI Research Intelligence Platform',
    tag: 'AI Research Intelligence Platform',
    desc: 'ResearchMind AI is an AI-powered platform designed to simplify academic research. It uses Retrieval-Augmented Generation (RAG) and Large Language Models to help users analyze research papers, ask questions about uploaded documents, compare studies, explore potential research gaps, and generate structured literature reviews.',
    features: [
      'Document-based AI question answering with streaming responses',
      'Research paper summarization',
      'Multi-paper study comparison matrix',
      'Hybrid semantic and lexical search (Qdrant + PostgreSQL)',
      'Citation-grounded responses verified against source chunks',
      'Research gap exploration with supporting and counter evidence',
      'Workspace-based document management and report export',
    ],
    stack: [
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
      'Python FastAPI',
      'Google Gemini',
      'LangGraph',
      'BGE Embeddings',
      'BGE Reranker',
      'PostgreSQL',
      'Qdrant',
      'Docker',
    ],
    github: 'https://github.com/singhayush256/ResearchMind',
    liveStatusLabel: 'Deployment Coming Soon',
    caseStudy: {
      overview:
        'ResearchMind AI is an evidence-grounded AI research platform built as a modular monolith with async workers. It pairs a Next.js 15 (React 19 + TypeScript) web interface with a Python FastAPI backend, PostgreSQL as the authorization source of truth, Qdrant vector search, Redis + ARQ background workers, private S3/MinIO object storage, BGE embeddings/reranking, and bounded LangGraph workflows powered by Google Gemini.',
      problemStatement:
        'Reviewing multiple dense academic PDFs manually makes it difficult to cross-check claims, compare methodologies across papers, and synthesize literature reviews without losing track of exact page-level citations or relying on unverified LLM summaries.',
      solution:
        'Designed a tenant-isolated RAG pipeline that extracts PDF/DOCX text asynchronously in isolated worker subprocesses, combines Qdrant dense vector retrieval with PostgreSQL tsvector BM25 via Reciprocal Rank Fusion (RRF), reranks chunks with BGE Reranker, and passes outputs through a deterministic citation validator that verifies chunk IDs and abstains when evidence is insufficient.',
      architectureSummary:
        'Next.js 15 frontend communicates via session-cookie + CSRF-protected REST/SSE endpoints with FastAPI (13 isolated domain modules), offloading PDF ingestion, LangGraph workflows, and MD/PDF/DOCX report exports to Redis/ARQ background workers.',
      architectureLayers: [
        {
          title: 'Web Interface (Next.js 15)',
          detail: 'React 19, TypeScript (strict), Tailwind CSS v4, TanStack Query',
          items: ['Workspace & Document Views', 'Streaming Chat + Citation Chips', 'Side-by-Side Source Excerpt Panel', 'Compare, Lit Review & Gap UI'],
        },
        {
          title: 'FastAPI Core & ARQ Workers',
          detail: 'Python 3.11+ Modular Monolith (13 Modules)',
          items: ['Argon2id + DB Sessions + CSRF', 'Subprocess PyMuPDF / python-docx', 'Hybrid RRF (Qdrant + tsvector)', 'Bounded LangGraph Workflows'],
        },
        {
          title: 'Storage & Model Interfaces',
          detail: 'PostgreSQL 16 + Qdrant + Redis + MinIO/S3',
          items: ['PostgreSQL (17 Tables, Auth Source)', 'Qdrant (Workspace-Filtered Vectors)', 'BGE Embeddings & BGE Reranker', 'Gemini API + Citation Validator'],
        },
      ],
      challengesAndLearnings: [
        'Enforcing strict workspace isolation required treating PostgreSQL as the sole authorization authority and mandating workspace_id and document_id filters at the Qdrant client interface boundary.',
        'Defending against prompt injection inside untrusted academic PDFs required data-fencing prompts plus deterministic post-generation citation validation against stored chunk excerpts.',
        'Running deterministic offline evaluation harnesses (`golden_v2.json` across 104 queries) verified hybrid RRF + reranking retrieval logic ahead of live container benchmarking with real BGE weights and Gemini API.',
      ],
      futureImprovements: [
        'Deploy backend FastAPI + ARQ workers, managed PostgreSQL 16, and Qdrant Cloud to a public production URL.',
        'Run live latency and faithfulness benchmarks with downloaded BGE weights and live Gemini API against PostgreSQL GIN indexes.',
        'Enable optional Tesseract OCR worker images for scanned legacy PDF papers.',
      ],
      screenshots: [],
    },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming',
    items: [
      { name: 'C', tier: 'Hands-on Experience', usage: 'Foundational programming, memory concepts, and coursework.' },
      { name: 'C++', tier: 'Hands-on Experience', usage: 'Data structures and algorithms practice (DSA-in-Cpp repository).' },
      { name: 'Python', tier: 'Hands-on Experience', usage: 'ResearchMind AI FastAPI backend, Infosys Springboard Python & DSA coursework.' },
      { name: 'Java', tier: 'Hands-on Experience', usage: 'NPTEL IIT Kharagpur DSA Using Java certification and OOP practice.' },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { name: 'HTML', tier: 'Hands-on Experience', usage: 'Portfolio, MediTrack web apps, and Udemy / Infosys HTML Advanced.' },
      { name: 'CSS', tier: 'Hands-on Experience', usage: 'Custom responsive styling and theming across this portfolio.' },
      { name: 'JavaScript', tier: 'Hands-on Experience', usage: 'MediTrack-2, interactive web tooling, and frontend fundamentals.' },
      { name: 'React', tier: 'Hands-on Experience', usage: 'This portfolio, MediNexa portals, and ResearchMind AI.' },
      { name: 'Next.js', tier: 'Hands-on Experience', usage: 'MediNexa (Next.js 14 App Router) and ResearchMind AI (Next.js 15).' },
      { name: 'TypeScript', tier: 'Hands-on Experience', usage: 'Portfolio, MediNexa monorepo, and ResearchMind AI frontend.' },
      { name: 'Tailwind CSS', tier: 'Hands-on Experience', usage: 'MediNexa and ResearchMind AI UI components.' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Node.js', tier: 'Hands-on Experience', usage: 'MediNexa backend services and build tooling.' },
      { name: 'NestJS', tier: 'Hands-on Experience', usage: 'MediNexa modular API gateway, RBAC guards, and WebSocket events.' },
      { name: 'Python FastAPI', tier: 'Familiar With', usage: 'ResearchMind AI async API, Pydantic v2 validation, and SSE streaming.' },
      { name: 'REST APIs', tier: 'Hands-on Experience', usage: 'Designing and consuming versioned REST endpoints in MediNexa and ResearchMind AI.' },
      { name: 'Prisma', tier: 'Hands-on Experience', usage: 'MediNexa relational schema, migrations, and typed PostgreSQL queries.' },
      { name: 'Socket.IO', tier: 'Familiar With', usage: 'MediNexa real-time bed occupancy and notification broadcasts.' },
    ],
  },
  {
    name: 'AI and Machine Learning',
    items: [
      { name: 'Artificial Intelligence', tier: 'Currently Learning', usage: 'B.Tech CSE (AI & ML) curriculum, GCET summer training, and applied LLM apps.' },
      { name: 'Machine Learning fundamentals', tier: 'Currently Learning', usage: 'B.Tech AI & ML coursework and AWS Academy foundational training.' },
      { name: 'RAG', tier: 'Familiar With', usage: 'ResearchMind AI hybrid retrieval, citation verification, and document QA.' },
      { name: 'LLM integrations', tier: 'Familiar With', usage: 'Google Gemini integration in ResearchMind AI and multi-provider assistant in MediNexa.' },
      { name: 'LangGraph', tier: 'Currently Learning', usage: 'Bounded multi-step research summary, comparison, and gap workflows in ResearchMind AI.' },
      { name: 'Embeddings', tier: 'Familiar With', usage: 'BGE embeddings & cross-encoder reranking interfaces in ResearchMind AI.' },
    ],
  },
  {
    name: 'Database and Tools',
    items: [
      { name: 'PostgreSQL', tier: 'Hands-on Experience', usage: 'Primary relational database in MediNexa (Neon) and ResearchMind AI.' },
      { name: 'MongoDB', tier: 'Familiar With', usage: 'Document database fundamentals listed on technical resume.' },
      { name: 'Qdrant', tier: 'Familiar With', usage: 'Workspace-filtered dense vector retrieval in ResearchMind AI.' },
      { name: 'Git', tier: 'Hands-on Experience', usage: 'Version control, branching, and history management across all projects.' },
      { name: 'GitHub', tier: 'Hands-on Experience', usage: 'Repository hosting and collaboration workflows for all public projects.' },
      { name: 'Docker', tier: 'Familiar With', usage: 'Multi-service local stack orchestration (Postgres, Qdrant, Redis, MinIO) in ResearchMind AI.' },
      { name: 'Vercel', tier: 'Hands-on Experience', usage: 'Production frontend deployments for this portfolio and MediNexa.' },
      { name: 'Render', tier: 'Hands-on Experience', usage: 'Backend API deployment configuration for MediNexa.' },
      { name: 'Redis', tier: 'Familiar With', usage: 'Upstash Redis rate limiting in MediNexa and ARQ job queue in ResearchMind AI.' },
    ],
  },
];

export const education = {
  period: '2025 — 2029',
  institution: 'Galgotias College of Engineering & Technology',
  shortInstitution: 'GCET, Greater Noida',
  degree: 'B.Tech — Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  university: 'Dr. A.P.J. Abdul Kalam Technical University',
  expectedGraduation: '2029',
  cgpa: '8.205',
  timeline: [
    { step: 'Aug 2025', title: 'Enrolled in B.Tech CSE (AI & ML)', detail: 'Galgotias College of Engineering & Technology (AKTU)' },
    { step: 'Semester 01', title: '8.32 SGPA', detail: 'First-semester academic standing' },
    { step: 'Semester 02', title: '8.09 SGPA', detail: 'Second-semester standing · 8.205 cumulative CGPA' },
    { step: '2026 — 2029', title: 'Core CS, AI/ML & Graduation', detail: 'Ongoing undergraduate coursework · Expected graduation 2029' },
  ],
  semesters: [
    {
      id: 'sem-1',
      semester: 'SEMESTER 01',
      sgpa: '8.32',
      status: 'Completed',
      marksheetNote:
        'Official Semester 01 marksheet scan/PDF slot is ready. No unofficial marks or fabricated subject tables are displayed.',
    },
    {
      id: 'sem-2',
      semester: 'SEMESTER 02',
      sgpa: '8.09',
      status: 'Completed',
      marksheetNote:
        'Official Semester 02 marksheet scan/PDF slot is ready. No unofficial marks or fabricated subject tables are displayed.',
    },
  ] as SemesterResult[],
};

export const experience: ExperienceItem[] = [
  {
    period: '2025 — Present',
    organization: 'theHackBase — GCET',
    role: 'Member (2025–26) · Coordinator (2026–present)',
    description:
      'Started as a student member in 2025–26 and currently serving as Coordinator (2026–present), contributing to technical community initiatives and student activities at GCET.',
    type: 'leadership',
  },
  {
    period: '2025 — 2027',
    organization: 'StageX',
    role: 'Member (2025–2027)',
    description: 'Active member of the StageX student community participating in campus events and collaborative activities.',
    type: 'leadership',
  },
  {
    period: 'Jun 2026',
    organization: 'Department of Artificial Intelligence · GCET',
    role: 'Summer Internship Program — Cloud & Generative AI',
    description:
      'Completed departmental summer training focused on Cloud Foundations and Generative AI workflows (verified by completion certificate).',
    type: 'training',
  },
];

export const achievements: AchievementItem[] = [
  {
    title: 'theHackBase Coordinator',
    context: 'Galgotias College of Engineering & Technology · 2026–present',
    description: 'Appointed Coordinator at theHackBase (GCET) after contributing as a Member during 2025–26.',
  },
  {
    title: 'StageX Member',
    context: 'Student Community · 2025–2027',
    description: 'Participating in StageX student community initiatives and collaborative campus activities.',
  },
  {
    title: 'Technical Event Organization & Participation',
    context: 'Campus Technical Activities · GCET',
    description: 'Contributing to organizing student technical activities, peer workshops, and continuous hands-on building.',
  },
];

const cp = (n: number) => `/assets/certificates/collection-pages/cert-${String(n).padStart(2, '0')}.jpg`;

export const certGroups: CertGroup[] = [
  {
    title: 'Cloud & AI',
    items: [
      { issuer: 'AWS Academy', name: 'Cloud Foundations', img: cp(2) },
      { issuer: 'AWS Academy', name: 'Generative AI Foundations', img: cp(3) },
      { issuer: 'GCET', name: 'Cloud & Generative AI Summer Internship', img: cp(6) },
      { issuer: 'TCS iON / MPIT-CoE', name: 'AI and Cybersecurity Awareness (AI for All)', img: cp(1) },
      { issuer: 'Udemy', name: 'Agentic AI by OpenCode', img: cp(12) },
    ],
  },
  {
    title: 'DSA & Programming',
    items: [
      { issuer: 'NPTEL · IIT Kharagpur', name: 'Data Structures and Algorithms Using Java · 51%', img: '/assets/certificates/nptel-pages/nptel-1.jpg' },
      { issuer: 'Infosys Springboard', name: 'Data Structures and Algorithms using Python – Part 1', img: cp(5) },
      { issuer: 'Infosys Springboard', name: 'Object Oriented Programming using Python', img: cp(8) },
      { issuer: 'Infosys Springboard', name: 'Programming Fundamentals using Python – Part 2', img: cp(10) },
      { issuer: 'Infosys Springboard', name: 'Programming Fundamentals using Python – Part 1', img: cp(9) },
      { issuer: 'Infosys Springboard', name: 'Basics of Python', img: cp(7) },
    ],
  },
  {
    title: 'Web Development',
    items: [
      { issuer: 'Udemy', name: 'Frontend Web Developer: Modern HTML, CSS, JavaScript', img: cp(11) },
      { issuer: 'Infosys Springboard', name: 'HTML Advanced', img: cp(4) },
    ],
  },
  {
    title: 'Software Engineering & Professional Skills',
    items: [
      { issuer: 'Infosys Springboard', name: 'Software Engineering and Agile Software Development', img: cp(14) },
      { issuer: 'Infosys Springboard', name: 'Agile Scrum Certification', img: cp(15) },
      { issuer: 'Infosys Springboard', name: 'Speak Up', img: cp(13) },
    ],
  },
];

export const allCerts: Cert[] = certGroups.flatMap((g) => g.items);

export const fallbackGithubRepos: GitHubRepo[] = [
  {
    id: 1,
    name: 'Portfolio',
    description: 'Personal portfolio website built with React, TypeScript, and Vite.',
    language: 'TypeScript',
    html_url: 'https://github.com/singhayush256/Portfolio',
    stargazers_count: 0,
    updated_at: '2026-12-16T19:47:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'MediNexa',
    description: 'AI-powered full-stack healthcare management platform connecting patients, doctors, and hospitals.',
    language: 'TypeScript',
    html_url: 'https://github.com/singhayush256/MediNexa',
    stargazers_count: 0,
    updated_at: '2026-12-01T00:00:00Z',
    fork: false,
  },
  {
    id: 3,
    name: 'DSA-in-Cpp',
    description: null,
    language: 'C++',
    html_url: 'https://github.com/singhayush256/DSA-in-Cpp',
    stargazers_count: 0,
    updated_at: '2026-10-01T00:00:00Z',
    fork: false,
  },
  {
    id: 4,
    name: 'MediTrack-App',
    description: null,
    language: 'HTML',
    html_url: 'https://github.com/singhayush256/MediTrack-App',
    stargazers_count: 0,
    updated_at: '2026-09-01T00:00:00Z',
    fork: false,
  },
  {
    id: 5,
    name: 'MediTrack-2',
    description: null,
    language: 'JavaScript',
    html_url: 'https://github.com/singhayush256/MediTrack-2',
    stargazers_count: 0,
    updated_at: '2026-08-01T00:00:00Z',
    fork: false,
  },
  {
    id: 6,
    name: 'MediTrack',
    description: null,
    language: 'HTML',
    html_url: 'https://github.com/singhayush256/MediTrack',
    stargazers_count: 0,
    updated_at: '2026-07-01T00:00:00Z',
    fork: false,
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'GitHub', href: '#github' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];
