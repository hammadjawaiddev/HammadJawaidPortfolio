export const SITE = {
  name: "Ayaan Malik",
  role: "Frontend Developer",
  tagline:
    "I build fast, accessible, and cinematic web interfaces — where engineering precision meets visual craft.",
  location: "Karachi, Pakistan",
  email: "hello@ayaanmalik.dev",
  url: "https://ayaanmalik.dev",
  description:
    "Ayaan Malik is a Senior Frontend Engineer specializing in high-performance, motion-rich web experiences built with React, Next.js, TypeScript and WebGL.",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  { label: "Twitter / X", href: "https://x.com/", icon: "twitter" },
  { label: "Dribbble", href: "https://dribbble.com/", icon: "dribbble" },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS = [
  { name: "HTML", category: "Core", level: 96 },
  { name: "CSS", category: "Core", level: 94 },
  { name: "JavaScript", category: "Core", level: 95 },
  { name: "TypeScript", category: "Core", level: 92 },
  { name: "React", category: "Framework", level: 96 },
  { name: "Next.js", category: "Framework", level: 93 },
  { name: "Tailwind CSS", category: "Styling", level: 95 },
  { name: "Git", category: "Tooling", level: 90 },
  { name: "GitHub", category: "Tooling", level: 90 },
  { name: "Figma", category: "Design", level: 85 },
  { name: "SEO", category: "Growth", level: 82 },
] as const;

export const EDUCATION = [
  {
    title: "B.S. in Computer Science",
    place: "NED University of Engineering & Technology",
    period: "2018 — 2022",
    description:
      "Focused on software architecture, human-computer interaction and web systems. Graduated with distinction.",
  },
];

export const EXPERIENCE = [
  {
    role: "Senior Frontend Engineer",
    company: "Nova Labs",
    period: "2023 — Present",
    description:
      "Leading the design-engineering team for flagship marketing and product surfaces, building a shared component system used across six product lines and cutting page-load times by 42%.",
    tags: ["Next.js", "TypeScript", "WebGL", "Design Systems"],
  },
  {
    role: "Frontend Engineer",
    company: "Northwind Studio",
    period: "2021 — 2023",
    description:
      "Built award-nominated marketing sites and interactive product demos for SaaS clients, pairing motion design with performance budgets under 100kb JS on first load.",
    tags: ["React", "Framer Motion", "GSAP", "Three.js"],
  },
  {
    role: "Frontend Developer (Freelance)",
    company: "Self-employed",
    period: "2019 — 2021",
    description:
      "Delivered 20+ client projects spanning e-commerce, fintech and portfolio sites, owning everything from UI architecture to deployment pipelines.",
    tags: ["JavaScript", "Vue", "React", "SEO"],
  },
];

export const PROJECTS = [
  {
    title: "Aurora — Analytics Platform",
    description:
      "A real-time analytics dashboard with sub-100ms data streaming, custom charting engine and a dark, glass-morphic interface used by 40k+ teams.",
    image: "aurora",
    tech: ["Next.js", "TypeScript", "WebSockets", "D3.js"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: true,
  },
  {
    title: "Nimbus — Cloud Storage UI",
    description:
      "A reimagined file-management experience with drag-to-organize interactions, spatial previews and offline-first sync built on IndexedDB.",
    image: "nimbus",
    tech: ["React", "Zustand", "Framer Motion", "IndexedDB"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: true,
  },
  {
    title: "Pulse — Fitness Tracker",
    description:
      "A motion-driven fitness companion with animated data visualizations, WebGL heart-rate rings and a fully custom design system.",
    image: "pulse",
    tech: ["Next.js", "Three.js", "Tailwind CSS", "Supabase"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: false,
  },
  {
    title: "Fable — Publishing Platform",
    description:
      "An editorial CMS and reading experience with typographic precision at its core, shipping perfect Lighthouse scores at scale.",
    image: "fable",
    tech: ["TypeScript", "Next.js", "MDX", "Vercel"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: false,
  },
  {
    title: "Vantage — Investor Portal",
    description:
      "A fintech dashboard with secure document workflows, animated data storytelling and role-based access built for institutional clients.",
    image: "vantage",
    tech: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: false,
  },
  {
    title: "Origami — Design System",
    description:
      "An open-source component library and documentation site with a live playground, theming engine and full accessibility audits.",
    image: "origami",
    tech: ["React", "Storybook", "Radix UI", "TypeScript"],
    demo: "https://example.com",
    github: "https://github.com/",
    featured: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    year: "2023",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
  },
  {
    title: "Advanced React & TypeScript",
    issuer: "Frontend Masters",
    year: "2022",
  },
  {
    title: "UX/UI Design Fundamentals",
    issuer: "Google",
    year: "2021",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sara Ahmed",
    role: "Product Director, Nova Labs",
    quote:
      "Ayaan doesn't just implement designs — he elevates them. Every interaction he ships feels considered, fast, and alive.",
  },
  {
    name: "Daniel Cho",
    role: "CTO, Northwind Studio",
    quote:
      "The most detail-oriented frontend engineer I've worked with. Our Lighthouse scores and conversion rates both jumped after he joined.",
  },
  {
    name: "Fatima Rizvi",
    role: "Founder, Vantage",
    quote:
      "He translated a complex fintech product into an interface our users actually enjoy using. Rare combination of taste and rigor.",
  },
  {
    name: "James Whitfield",
    role: "Design Lead, Fable",
    quote:
      "Ayaan bridges design and engineering better than anyone on our team. Motion, type, performance — he holds all of it at once.",
  },
  {
    name: "Meera Nair",
    role: "Engineering Manager, Aurora",
    quote:
      "Ships production-ready, accessible, beautifully animated interfaces on tight timelines. An absolute asset to any team.",
  },
];
