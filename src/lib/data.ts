export const profile = {
  name: "Wahyu Saputra",
  role: "Product Designer & Frontend Developer",
  bio: "I craft intuitive digital experiences that turn complex ideas into simple, beautiful products.",
  location: "San Francisco, CA",
  email: "hello@wahyusaputra.dev",
  availability: "Available for freelance",
  stats: [
    ["6+", "Years experience"],
    ["32", "Projects shipped"],
    ["18", "Happy clients"],
  ],
};

export const projects = [
  { id: "nusantara-rent", title: "NusantaraRent", category: "Web Design & Dev", year: "2026", description: "A motorbike and car rental website for Yogyakarta, with a fleet catalog and online booking.", summary: "A rental site for motorbikes and cars in Yogyakarta. Visitors browse the fleet catalog filtered by motor or mobil, read the rental terms and pickup procedure, and send a booking through the online form.", image: "", url: "https://rentalmotorr.vercel.app/", tags: ["Next.js", "Tailwind CSS", "Vercel"], featured: true },
  { id: "finance-app", title: "FinTrack Mobile App", category: "UX/UI Design", year: "2024", description: "A personal finance app that makes managing money feel effortless.", image: "/images/finance.jpg", tags: ["Figma", "Prototyping", "User Research"], featured: true },
  { id: "studio-brand", title: "Vanta Studio Branding", category: "Brand Identity", year: "2023", description: "A bold identity system for a new generation of creative studios.", image: "/images/vanta.jpg", tags: ["Brand Strategy", "Art Direction", "Motion"], featured: true },
  { id: "lumina-web", title: "Lumina Marketing Site", category: "Web Design & Dev", year: "2023", description: "A high-converting marketing site for an AI startup.", image: "/images/lumina.jpg", tags: ["Next.js", "GSAP", "Webflow"], featured: true },
  { id: "nova-dashboard", title: "Nova Analytics", category: "Product Design", year: "2022", description: "Data visualization dashboard for growth teams.", image: "/images/nova.jpg", tags: ["Product Strategy", "UI Design"], featured: false },
];

export const skills = [
  { name: "Product Design", level: "Advanced", percent: 92 },
  { name: "Frontend Development", level: "Advanced", percent: 88 },
  { name: "Design Systems", level: "Advanced", percent: 90 },
  { name: "Motion & Interaction", level: "Intermediate", percent: 74 },
];

export const experience = [
  { period: "2022 — Present", role: "Senior Product Designer", company: "Northstar Labs", body: "Leading product design across web and mobile, partnering with engineering and product to ship delightful experiences." },
  { period: "2020 — 2022", role: "Product Designer", company: "Brightline Studio", body: "Designed digital products and brand systems for early-stage startups and established teams." },
  { period: "2018 — 2020", role: "UI Designer & Developer", company: "Freelance", body: "Built brand identities, marketing sites, and product interfaces for clients across tech and culture." },
];

export const testimonials = [
  { quote: "Wahyu brought clarity to a messy product and gave us a design system we can actually scale with.", name: "Maya Chen", role: "Co-founder, Luma", initials: "MC" },
  { quote: "The rare designer who thinks in systems and ships with precision. A true product partner.", name: "Jordan Lee", role: "VP Product, Northstar", initials: "JL" },
];
