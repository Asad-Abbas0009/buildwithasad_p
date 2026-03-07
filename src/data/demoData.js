/* Data for buildwithasad — small engineering studio. Replace with your own as needed. */

export const agency = {
  name: "buildwithasad",
  tagline: "Small engineering studio · Modern web applications for startups",
  email: "hello@buildwithasad.in",
  github: "github.com/buildwithasad",
  linkedin: "linkedin.com/company/buildwithasad",
  year: new Date().getFullYear(),
};

export const founder = {
  name: "Asad",
  role: "Founder & Senior Developer",
  bio: "BuildWithAsad is a small engineering studio focused on building modern web applications for startups and growing businesses.",
  bioExtra: "Founded by Asad, the goal is simple: deliver clean, scalable software without unnecessary complexity. We focus on performance, maintainability, and long-term scalability.",
  stats: [
    { label: "Modern Tech Stack" },
    { label: "Fast Delivery" },
    { label: "Clean Architecture" },
    { label: "Direct Founder Support" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Website for Fashion Brand",
    clientIndustry: "Fashion & Retail",
    problem: "The client's website was slow and losing customers during checkout.",
    solution: "We built a fast WooCommerce store with optimized checkout and mobile-first design.",
    result: "Page load time improved from 4.5s to 1.2s and conversions increased by 28%.",
    resultBadge: "+28% Conversion Rate",
    tech: ["React", "Node.js", "WooCommerce", "MongoDB", "AWS S3"],
    link: "#",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=450&fit=crop",
  },
  {
    id: 2,
    title: "Task & Project Management for Remote Teams",
    clientIndustry: "SaaS / B2B",
    problem: "The client needed a single tool for tasks, deadlines, and team collaboration.",
    solution: "We delivered a real-time task system with roles, file uploads, and notifications—built with Next.js for performance.",
    result: "Team productivity increased and support tickets dropped by 40% within 3 months.",
    resultBadge: "3x Faster Load Time",
    tech: ["Next.js", "Python", "MySQL", "AWS", "GitHub Actions"],
    link: "#",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=450&fit=crop",
  },
  {
    id: 3,
    title: "Content Platform with CMS for Media Company",
    clientIndustry: "Media & Publishing",
    problem: "Outdated CMS and no SEO strategy were limiting organic growth.",
    solution: "We built a modern CMS with markdown editor, S3 media, and SEO-focused structure with CI/CD for one-click deploy.",
    result: "Organic traffic grew 40% in 6 months and publishing workflow was fully automated.",
    resultBadge: "40% Traffic Growth",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "AWS S3", "Jenkins"],
    link: "#",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=450&fit=crop",
  },
];

export const services = [
  {
    id: 1,
    title: "Web Application Development",
    desc: "Custom web apps built with modern frameworks like React and Next.js.",
    icon: "🎨",
  },
  {
    id: 2,
    title: "Backend & API Development",
    desc: "Secure and scalable APIs using Node.js and modern backend tools.",
    icon: "⚙️",
  },
  {
    id: 3,
    title: "Cloud & DevOps",
    desc: "Deployment, CI/CD pipelines, and scalable cloud infrastructure.",
    icon: "☁️",
  },
  {
    id: 4,
    title: "Product Launch Support",
    desc: "From idea to launch with a clear development process.",
    icon: "🚀",
  },
];

export const processSteps = [
  { step: 1, title: "Discovery", desc: "We align on scope, timeline, and tech. You get a clear proposal and quote." },
  { step: 2, title: "Build", desc: "Sprints, demos, and direct communication. No black box—you see progress weekly." },
  { step: 3, title: "Launch", desc: "We deploy, document, and hand over. Optional support and maintenance." },
];

export const testimonials = [
  {
    id: 1,
    quote: "Delivered our e-commerce platform on time. Clean code, great communication. Would work with them again.",
    author: "Sarah Chen",
    role: "Product Lead",
    avatar: null,
  },
  {
    id: 2,
    quote: "Finally a dev who gets both product and engineering. Our task app is in production and users love it.",
    author: "Marcus Webb",
    role: "Startup Founder",
    avatar: null,
  },
  {
    id: 3,
    quote: "From zero to live blog with CMS in 8 weeks. Professional and no surprises on scope or cost.",
    author: "Elena Rodriguez",
    role: "Content Director",
    avatar: null,
  },
];

export const faq = [
  {
    id: 1,
    q: "What tech stack do you use?",
    a: "We use modern, proven tech: React/Next.js for frontend, Node.js or Python for backend, MongoDB or MySQL for data, and AWS for hosting. We pick based on your project needs.",
  },
  {
    id: 2,
    q: "How long does a typical project take?",
    a: "Small projects (landing + API): 2–4 weeks. Full web apps: 6–12 weeks. We give a fixed timeline and quote after discovery.",
  },
  {
    id: 3,
    q: "Do you work with startups only?",
    a: "No. We work with startups, SMBs, and teams that need a senior dev and clear delivery. If you have a spec or idea, we can scope it.",
  },
  {
    id: 4,
    q: "Can you maintain or scale our existing app?",
    a: "Yes. We do audits, refactors, new features, and DevOps. Send us your repo (or a summary) and we’ll propose next steps.",
  },
];

export const skills = [
  { name: "React", icon: "react", color: "from-blue-400 to-blue-600" },
  { name: "Next.js", icon: "nextjs", color: "from-black to-gray-800" },
  { name: "JavaScript", icon: "javascript", color: "from-yellow-300 to-yellow-500" },
  { name: "TypeScript", icon: "typescript", color: "from-blue-500 to-blue-700" },
  { name: "Tailwind CSS", icon: "tailwind", color: "from-cyan-400 to-cyan-600" },
  { name: "Node.js", icon: "nodejs", color: "from-green-400 to-green-600" },
  { name: "Python", icon: "python", color: "from-yellow-400 to-yellow-600" },
  { name: "Express.js", icon: "express", color: "from-gray-400 to-gray-600" },
  { name: "MongoDB", icon: "mongodb", color: "from-green-500 to-green-700" },
  { name: "PostgreSQL", icon: "postgresql", color: "from-blue-500 to-blue-700" },
  { name: "AWS", icon: "aws", color: "from-orange-400 to-orange-600" },
  { name: "Docker", icon: "docker", color: "from-blue-400 to-blue-600" },
  { name: "Git", icon: "git", color: "from-red-500 to-red-700" },
  { name: "GitHub Actions", icon: "github", color: "from-gray-500 to-gray-700" },
];

export const techDomains = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    desc: "Pixel-perfect interfaces with blazing performance. We build SPAs, SSR apps, and progressive web apps that users love.",
    icon: "layout",
    gradient: "from-cyan-500 to-blue-600",
    borderGlow: "cyan",
    stack: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlight: "< 100ms TTI",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    desc: "Scalable, secure APIs and microservices. From REST to GraphQL, real-time WebSockets, and serverless functions.",
    icon: "server",
    gradient: "from-fuchsia-500 to-purple-600",
    borderGlow: "fuchsia",
    stack: ["Node.js", "Python", "Express.js", "FastAPI", "GraphQL", "WebSockets"],
    highlight: "99.9% uptime",
  },
  {
    id: "data",
    title: "Data & AI",
    desc: "Modern data pipelines, AI integrations, and intelligent features. We connect LLMs, vector search, and analytics into your product.",
    icon: "brain",
    gradient: "from-violet-500 to-fuchsia-600",
    borderGlow: "violet",
    stack: ["PostgreSQL", "MongoDB", "Redis", "OpenAI API", "Pinecone", "LangChain"],
    highlight: "AI-powered",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    desc: "Infrastructure as code, CI/CD, containers, and monitoring. We ship reliably and scale on demand.",
    icon: "cloud",
    gradient: "from-orange-500 to-red-500",
    borderGlow: "orange",
    stack: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Terraform", "Vercel"],
    highlight: "Auto-scaling",
  },
];

export const latestTech = [
  { name: "AI Agents", desc: "LLM-powered workflows and autonomous agents", tag: "2025+" },
  { name: "Edge Computing", desc: "Deploy at the edge for sub-50ms latency", tag: "Latest" },
  { name: "Server Components", desc: "React Server Components for zero-bundle backends", tag: "Next.js 15" },
  { name: "Vector Databases", desc: "Semantic search and RAG pipelines", tag: "AI" },
];
