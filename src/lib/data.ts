export const profile = {
  name: "Wahyu Saputra",
  role: "Fullstack Developer",
  bio: "Fullstack web apps, Flutter POS systems, and AI workflows built for teams that want less manual work and faster operations.",
  location: "Karangasem, Bali",
  timezone: "GMT+8",
  phone: "+62 857-3708-2193",
  email: "wahyusaputra@example.com",
  whatsapp: "https://wa.me/6285737082193",
  githubUsername: "Bloodycodef",
  github: "https://github.com/Bloodycodef",
  instagram: "https://www.instagram.com/wahyussaaputra/",
  facebook: "https://web.facebook.com/habubhahula?locale=id_ID",
  availability: "Open for freelance & collaboration",
  currentRole: "Software Developer",
  currentCompany: "Red Group",
};

export const socials = [
  {
    kind: "whatsapp" as const,
    name: "WhatsApp",
    handle: "+62 857-3708-2193",
    href: "https://wa.me/6285737082193",
    note: "Fastest response",
  },
  {
    kind: "email" as const,
    name: "Email",
    handle: "wahyusaputra@example.com",
    href: "mailto:wahyusaputra@example.com",
    note: "Sample · Update in data.ts",
  },
  {
    kind: "github" as const,
    name: "GitHub",
    handle: "@Bloodycodef",
    href: "https://github.com/Bloodycodef",
    note: "Code & repositories",
  },
  {
    kind: "instagram" as const,
    name: "Instagram",
    handle: "@wahyussaaputra",
    href: "https://www.instagram.com/wahyussaaputra/",
    note: "Daily updates",
  },
  {
    kind: "facebook" as const,
    name: "Facebook",
    handle: "Wahyu Saputra",
    href: "https://web.facebook.com/habubhahula?locale=id_ID",
    note: "Social profile",
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  status: string;
  description: string;
  summary: string;
  image: string;
  url?: string;
  repoUrl?: string;
  tags: string[];
  featured: boolean;
  isSample?: boolean;
};

export const projects: Project[] = [
  {
    id: "nusantara-rent",
    title: "NusantaraRent",
    category: "Web App",
    year: "2026",
    status: "Concept project",
    description: "Motorbike and car rental catalog for Yogyakarta with vehicle filtering, rental terms, and an online booking form.",
    summary: "A rental site for motorbikes and cars in Yogyakarta. Visitors browse the fleet catalog filtered by motor or mobil, read the rental terms and pickup procedure, and send a booking through the online form.",
    image: "",
    url: "https://rentalmotorr.vercel.app/",
    repoUrl: "https://github.com/Bloodycodef/rentalMotor",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
    isSample: false,
  },
  {
    id: "erp-nexus",
    title: "ERP Nexus",
    category: "ERP Web System",
    year: "2026",
    status: "Live deployment",
    description: "Operational management ERP web system deployed on Docker with a React frontend, API backend, MySQL database, and Nginx reverse proxy.",
    summary: "ERP Nexus (Sistem Manajemen Operasional) is a fullstack operational management system built with a React/Vite web interface, backend API server, MySQL 8 database, and containerized Docker + Nginx deployment.",
    image: "",
    url: "http://38.101.58.211:30010/login",
    tags: ["React", "TypeScript", "MySQL", "Docker"],
    featured: false,
    isSample: false,
  },
  {
    id: "redpos-mobile",
    title: "RedPOS Restaurant App",
    category: "Flutter Mobile",
    year: "2026",
    status: "Sample placeholder",
    description: "Sample entry for restaurant point-of-sale mobile workflows: table ordering, kitchen ticket sync, and daily shift summaries.",
    summary: "Sample placeholder case study representing Flutter mobile POS architecture: quick menu selection, table status tracking, receipt printing, and shift reporting. Replace with approved screenshots and metrics.",
    image: "",
    tags: ["Flutter", "Dart", "REST API"],
    featured: false,
    isSample: true,
  },
  {
    id: "ai-order-automation",
    title: "WhatsApp to POS AI Flow",
    category: "AI Automation",
    year: "2026",
    status: "Sample placeholder",
    description: "Sample entry for an automated pipeline that parses incoming WhatsApp orders with an AI agent and pushes structured entries to a POS.",
    summary: "Sample placeholder case study for an AI automation workflow: incoming customer messages are validated, converted into structured JSON orders, synced into the POS queue, and summarized in a daily report.",
    image: "",
    tags: ["Node.js", "AI Agents", "Webhooks"],
    featured: false,
    isSample: true,
  },
];

export const services = [
  {
    id: "web",
    title: "Web Applications",
    summary: "Fast, maintainable web apps built end-to-end from database schema and APIs to responsive interfaces.",
    stack: ["Next.js", "TypeScript", "Node.js", "MySQL / PostgreSQL"],
  },
  {
    id: "mobile",
    title: "Mobile Apps (Flutter)",
    summary: "Cross-platform mobile apps designed for daily operational use, including restaurant POS and order tracking.",
    stack: ["Flutter", "Dart", "Offline Sync", "REST APIs"],
  },
  {
    id: "ai",
    title: "AI Automation",
    summary: "Practical automation pipelines that connect messaging apps, AI agents, and business tools to cut manual entry.",
    stack: ["LLM Workflows", "AI Agents", "Webhooks", "Automated Reports"],
  },
];

export const skills = [
  {
    id: "fullstack",
    name: "Fullstack Web Development",
    description: "Frontend and backend engineering, database architecture, and API integrations.",
  },
  {
    id: "mobile",
    name: "Flutter Mobile Development",
    description: "Cross-platform mobile applications and operational POS interfaces.",
  },
  {
    id: "ai-automation",
    name: "AI Automation Systems",
    description: "Automated workflows, AI agents, and webhook integrations for daily operations.",
  },
];

export const experience = [
  {
    period: "Early 2026 to Present",
    role: "Software Developer",
    company: "Red Group",
    location: "Karangasem, Bali",
    isSample: false,
    body: "Building fullstack web applications, Flutter mobile tools, and AI automation workflows for internal and client operations.",
    highlights: [
      "Develop web platforms and backend APIs with Next.js, TypeScript, and Node.js.",
      "Build and maintain Flutter mobile interfaces for operational and POS workflows.",
      "Design AI automation pipelines to cut repetitive manual data entry.",
    ],
    tags: ["Next.js", "Flutter", "Node.js", "AI Automation"],
  },
  {
    period: "2025 to Early 2026",
    role: "Fullstack & Automation Developer",
    company: "Freelance Projects (Sample)",
    location: "Bali, Indonesia",
    isSample: true,
    body: "Sample placeholder timeline entry: built custom business websites, booking catalogs, and lightweight automation prototypes.",
    highlights: [
      "Created responsive web apps and online booking flows such as NusantaraRent.",
      "Connected messaging webhooks and APIs to automate customer inquiries and reporting.",
      "Deployed containerized web applications on Linux VPS and Vercel.",
    ],
    tags: ["Next.js", "Tailwind CSS", "Docker", "Webhooks"],
  },
  {
    period: "2024 to 2025",
    role: "Web Application Developer",
    company: "Independent & Community Projects (Sample)",
    location: "Bali, Indonesia",
    isSample: true,
    body: "Sample placeholder timeline entry: developed queue management, local community information systems, and landing pages.",
    highlights: [
      "Built web systems including queue and community management apps (SI-AntreanApp, si_banjar-adat).",
      "Designed relational database schemas and CRUD dashboards in TypeScript and PHP/MySQL.",
    ],
    tags: ["TypeScript", "PHP", "MySQL", "HTML & CSS"],
  },
];

export const workflowSteps = [
  {
    id: "whatsapp",
    step: "01",
    label: "WhatsApp Order",
    short: "Customer sends order",
    input: "\"2x Nasi Goreng, 1x Es Teh, deliver to Jl. Ahmad Yani\"",
    action: "Webhook receives the message, verifies the sender, and passes the raw text to the automation queue.",
    output: "Queued message event with sender ID & timestamp",
  },
  {
    id: "ai",
    step: "02",
    label: "AI Agent",
    short: "Extracts structured items",
    input: "Unstructured Bahasa/English chat text + active menu catalog",
    action: "AI agent matches menu items, calculates subtotal, checks stock rules, and asks a follow-up if an item is unclear.",
    output: "{ items: [Nasi Goreng x2, Es Teh x1], total: 62000 }",
  },
  {
    id: "pos",
    step: "03",
    label: "POS System",
    short: "Creates kitchen ticket",
    input: "Validated JSON order payload",
    action: "API inserts the order into the POS, notifies the kitchen screen, and sends a confirmation reply back to the customer.",
    output: "Order #1042 confirmed · Status: In Kitchen",
  },
  {
    id: "report",
    step: "04",
    label: "Daily Report",
    short: "Summarizes revenue",
    input: "Completed POS orders at closing time (22:00 WITA)",
    action: "Scheduled job aggregates sales, top-selling items, and channel breakdown, then sends a clean summary to the owner.",
    output: "Daily WhatsApp digest delivered automatically",
  },
];

export const testimonials: { quote: string; name: string; role: string; initials: string }[] = [];

export const education = [
  {
    id: "edu-university",
    period: "2022 to 2026 (Sample)",
    degree: "Bachelor of Computer Science / Informatics",
    institution: "University Name [Sample Placeholder]",
    location: "Bali, Indonesia",
    isSample: true,
    summary: "Sample placeholder entry. Replace with your actual university or college, major, and graduation year.",
    highlights: [
      "Focused on software engineering, web application architecture, and database systems.",
      "Built practical academic and community web projects using TypeScript, PHP, and MySQL.",
    ],
    coursework: ["Data Structures", "Web Engineering", "Database Systems", "Software Architecture"],
  },
  {
    id: "edu-highschool",
    period: "2019 to 2022 (Sample)",
    degree: "Senior High School / Vocational (SMK / SMA)",
    institution: "School Name [Sample Placeholder]",
    location: "Karangasem, Bali",
    isSample: true,
    summary: "Sample placeholder entry. Replace with your actual high school or vocational school details.",
    highlights: [
      "Started learning HTML, CSS, JavaScript, and foundational programming logic.",
    ],
    coursework: ["Programming Fundamentals", "Networking Basics", "Web Design"],
  },
];

export const certifications = [
  {
    id: "cert-fullstack",
    title: "Fullstack Web Development (Sample)",
    issuer: "Self-directed & Online Courses",
    year: "2025",
    isSample: true,
    note: "Next.js, TypeScript, REST APIs, Docker deployment, and relational databases.",
  },
  {
    id: "cert-flutter",
    title: "Flutter Mobile & POS Architecture (Sample)",
    issuer: "Practical Engineering Track",
    year: "2026",
    isSample: true,
    note: "Cross-platform mobile UI, state management, and offline-first POS workflows.",
  },
  {
    id: "cert-ai",
    title: "AI Agents & Workflow Automation (Sample)",
    issuer: "Applied AI Systems",
    year: "2026",
    isSample: true,
    note: "LLM prompt orchestration, webhook pipelines, and automated business reporting.",
  },
];
