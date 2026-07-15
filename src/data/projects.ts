export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  liveUrl: string;
  githubUrl?: string;
  category: string;
  accent: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  challenges: { challenge: string; solution: string }[];
  tech: string[];
  future: string[];
  metrics?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "saa-ai-voice-agent",
    title: "SAA AI Voice Agent & Chatbot",
    subtitle: "Intelligent Reception System",
    tagline: "An AI receptionist that handles voice, chat, leads, and customer intelligence.",
    liveUrl: "https://saa-ai-voice-agent-and-chatbot.vercel.app/",
    category: "Voice AI · Agents",
    accent: "#00F5FF",
    overview:
      "A production AI receptionist platform with dashboard analytics for customers, leads, and conversational activity. Built to qualify intent, capture complaints, and route follow-ups automatically.",
    problem:
      "Businesses lose leads when reception is unavailable, inconsistent, or unable to qualify intent in real time across voice and chat channels.",
    solution:
      "A unified voice + chat AI agent that converses naturally, scores leads (hot/warm/cold), tracks complaints, and surfaces activity in an operations dashboard.",
    architecture: [
      "Next.js full-stack application with realtime conversational UI",
      "LLM-powered receptionist agent with tool calling",
      "Lead scoring pipeline (hot / warm / cold)",
      "Customer & complaints analytics dashboard",
      "Deployed on Vercel for fast global delivery",
    ],
    features: [
      "AI voice agent & chatbot receptionist",
      "Customer and lead overview dashboard",
      "Hot / warm / cold lead quality scoring",
      "Complaints tracking and conversation insights",
      "Realtime conversational experience",
    ],
    challenges: [
      {
        challenge: "Maintaining consistent receptionist behavior across voice and chat.",
        solution:
          "Shared prompt/system design with channel-aware responses and structured lead extraction.",
      },
      {
        challenge: "Turning raw conversations into actionable CRM signals.",
        solution:
          "Post-conversation classification into lead quality and complaint categories for the dashboard.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "OpenAI", "Voice AI", "Vercel"],
    future: [
      "CRM integrations for automatic follow-up",
      "Multi-language reception support",
      "Deeper analytics and conversion attribution",
    ],
    metrics: [
      { label: "Channels", value: "Voice + Chat" },
      { label: "Lead Tiers", value: "3" },
      { label: "Stack", value: "AI + Full Stack" },
    ],
  },
  {
    slug: "ignite-kitchen",
    title: "Ignite Kitchen",
    subtitle: "Culinary Digital Experience",
    tagline: "A modern kitchen brand experience built as a premium web product.",
    liveUrl: "https://ignite-kitchen.vercel.app/",
    category: "Full Stack · Brand",
    accent: "#F59E0B",
    overview:
      "Ignite Kitchen is a polished web application experience focused on food, kitchen branding, and modern product presentation — designed for conversion and mobile-first browsing.",
    problem:
      "Kitchen and culinary brands often rely on outdated sites that fail to convert visitors into customers or reservations.",
    solution:
      "A polished, responsive web product with strong visual hierarchy, modern UI patterns, and fast Vercel deployment.",
    architecture: [
      "Next.js frontend with responsive layouts",
      "Component-driven UI system",
      "Optimized asset loading for performance",
      "Production deploy on Vercel",
    ],
    features: [
      "Premium brand-forward landing experience",
      "Mobile-optimized browsing flows",
      "Fast page performance",
      "Modern visual storytelling",
    ],
    challenges: [
      {
        challenge: "Balancing rich visuals with performance on mobile.",
        solution:
          "Optimized images, lazy loading, and constrained motion for smaller viewports.",
      },
    ],
    tech: ["Next.js", "React", "TailwindCSS", "TypeScript", "Vercel"],
    future: [
      "Online ordering / reservations integration",
      "CMS-driven menu management",
      "Personalized recommendations",
    ],
  },
  {
    slug: "office-mind-ai",
    title: "Office Mind AI",
    subtitle: "Autonomous AI Office OS",
    tagline: "Give one prompt. Multi-agent AI handles the office work.",
    liveUrl: "https://office-mind-ai.vercel.app/",
    category: "Agentic AI · SaaS",
    accent: "#8B5CF6",
    overview:
      "OfficeMind AI is an autonomous AI Office OS. Upload files or describe a task — multi-agent AI plans, analyzes, writes, and delivers professional outputs through specialized agents.",
    problem:
      "Office workflows fragment across documents, analysis, writing, and export — forcing users to manually orchestrate every step.",
    solution:
      "A multi-agent system (Planner, Analytics, Writer, Export) that takes one prompt or file upload and delivers professional outputs end-to-end.",
    architecture: [
      "Multi-agent orchestration layer",
      "Planner Agent for task decomposition",
      "Analytics Agent for data/document insight",
      "Writer Agent for professional content generation",
      "Export Agent for final deliverables",
      "Auth + account system for personalized workspaces",
    ],
    features: [
      "One-prompt autonomous office workflows",
      "File upload + natural language task intake",
      "Planner, Analytics, Writer, Export agents",
      "Account system for persistent workspaces",
      "Professional output delivery",
    ],
    challenges: [
      {
        challenge: "Coordinating multiple agents without chaotic output.",
        solution:
          "Planner-led decomposition with clear handoffs between specialized agents.",
      },
      {
        challenge: "Producing reliable professional deliverables.",
        solution:
          "Role-bound agent prompts with structured intermediate state and export finalization.",
      },
    ],
    tech: [
      "Next.js",
      "OpenAI Agents SDK",
      "TypeScript",
      "Multi-Agent AI",
      "Vercel",
    ],
    future: [
      "More agent specializations",
      "Team collaboration workspaces",
      "Deeper document understanding",
    ],
    metrics: [
      { label: "Agents", value: "4+" },
      { label: "Input", value: "Prompt + Files" },
      { label: "Type", value: "AI Office OS" },
    ],
  },
  {
    slug: "fetch-ai",
    title: "FetchAI",
    subtitle: "AI-Powered Scraping Platform",
    tagline: "Account-ready platform for running intelligent scrapes from a dashboard.",
    liveUrl: "https://fetch-ai-roan.vercel.app/",
    category: "AI · Data Platform",
    accent: "#3B82F6",
    overview:
      "FetchAI is a platform for authenticated users to run scrapes from a dashboard, with server-side account storage backed by Supabase Postgres when configured.",
    problem:
      "Teams need a guided, authenticated way to run scrapes and persist results without stitching together one-off scripts.",
    solution:
      "A full-stack scraping platform with sign-up/sign-in, dashboard-driven scrape runs, and Postgres-backed user accounts.",
    architecture: [
      "Next.js app with auth flows",
      "Supabase Postgres for account persistence",
      "Dashboard for initiating and managing scrapes",
      "Server-side job orchestration",
    ],
    features: [
      "One-step account creation",
      "Secure authentication",
      "Dashboard scrape runner",
      "Server database storage (Supabase)",
    ],
    challenges: [
      {
        challenge: "Persisting accounts and scrape workflows reliably.",
        solution:
          "Supabase Postgres-backed auth and account storage with server-side handling.",
      },
    ],
    tech: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "Vercel"],
    future: [
      "Scheduled scrapes",
      "Dataset export formats",
      "AI-assisted scrape configuration",
    ],
  },
  {
    slug: "estate-ai",
    title: "Estate AI",
    subtitle: "AI Real Estate Intelligence",
    tagline: "Discover properties with intelligent AI — search, rank & connect.",
    liveUrl: "https://estate-ai-kappa.vercel.app/",
    category: "AI · Real Estate",
    accent: "#22D3EE",
    overview:
      "EstateAI is an AI-powered real estate platform with semantic search, AI property grades, owner portals, demand intelligence, and lead qualification — built for Pakistan’s modern property market.",
    problem:
      "Property seekers hit dead ends with poor filters, unverified listings, and no intelligent ranking or follow-up system.",
    solution:
      "An AI-native marketplace: natural language search, AI-ranked verified owner listings, property grades, demand capture when nothing matches, and hot/warm/cold buyer qualification.",
    architecture: [
      "Semantic AI search engine",
      "AI scoring & property grading pipeline",
      "Owner portal with AI-assisted listing studio",
      "Demand intelligence fallback system",
      "Lead qualification for admin prioritization",
      "Platform-managed buyer–owner connection",
    ],
    features: [
      "Natural language AI property search",
      "AI-ranked verified owner listings",
      "Property grades with explanations",
      "Owner portal & AI listing studio",
      "Demand intelligence when no match exists",
      "Hot / warm / cold lead qualification",
    ],
    challenges: [
      {
        challenge: "Avoiding empty search results that kill conversion.",
        solution:
          "Demand intelligence captures unmet intent so inventory and follow-ups can catch up.",
      },
      {
        challenge: "Trust and listing quality.",
        solution:
          "Owner-verified listings only, with AI grades and platform-managed contact.",
      },
    ],
    tech: [
      "Next.js",
      "OpenAI",
      "TypeScript",
      "Semantic Search",
      "Vercel",
    ],
    future: [
      "Deeper map-based discovery",
      "Mortgage & affordability assistants",
      "Agent CRM tools",
    ],
    metrics: [
      { label: "Focus", value: "Pakistan" },
      { label: "Listings", value: "Owner-verified" },
      { label: "AI", value: "Search + Grades" },
    ],
  },
  {
    slug: "saa-enterprises",
    title: "SAA Enterprises",
    subtitle: "Healthcare Apparel Commerce",
    tagline: "Premium scrubs and surgical supplies — comfort, quality, ready for anything.",
    liveUrl: "https://saa-enterprises-9mh3.vercel.app/",
    category: "E-Commerce · Full Stack",
    accent: "#A78BFA",
    overview:
      "SAA Enterprises is a commerce experience for healthcare professionals — featuring a signature scrub collection, product catalog, brand storytelling, and a polished shopping journey.",
    problem:
      "Healthcare apparel brands need a digital storefront that conveys quality and makes browsing collections effortless.",
    solution:
      "A modern e-commerce front with featured collections, product ratings, brand narrative sections, and clear conversion paths to shop.",
    architecture: [
      "Next.js storefront",
      "Product catalog UI with ratings & pricing",
      "Brand storytelling and video sections",
      "Vercel production deployment",
    ],
    features: [
      "Signature SAA Collection showcase",
      "Featured products with ratings",
      "Brand & quality storytelling",
      "Shop collection CTAs",
      "Mobile-responsive catalog",
    ],
    challenges: [
      {
        challenge: "Communicating premium quality digitally.",
        solution:
          "Strong visual merchandising, product storytelling, and clear value props (quality, design, reliability, shipping).",
      },
    ],
    tech: ["Next.js", "React", "TailwindCSS", "E-commerce UI", "Vercel"],
    future: [
      "Cart & checkout integrations",
      "Inventory sync",
      "Personalized recommendations",
    ],
  },
  {
    slug: "medibot",
    title: "AI Powered Medibot",
    subtitle: "Intelligent Healthcare Assistant",
    tagline: "24/7 AI symptom analysis, guidance, and personalized health recommendations.",
    liveUrl: "https://ai-powered-full-stack-medibot.vercel.app/",
    category: "AI · Healthcare",
    accent: "#34D399",
    overview:
      "MediBot is a full-stack AI healthcare assistant offering symptom analysis, instant medical guidance, health analytics, and secure consultations — available around the clock.",
    problem:
      "People need fast, private health guidance without waiting for appointments — especially for early symptom triage.",
    solution:
      "An AI consultation flow: describe symptoms → AI analysis against condition knowledge → personalized advice, remedies, and next-step guidance with secure accounts.",
    architecture: [
      "Full-stack Next.js application",
      "AI chat consultation interface",
      "Symptom analysis against medical knowledge",
      "Account system for consultation history",
      "Privacy-first data handling",
    ],
    features: [
      "AI symptom analysis chat",
      "Personalized advice & home remedies",
      "Health analytics tracking",
      "24/7 availability",
      "Secure private consultations",
      "Free consultation flow",
    ],
    challenges: [
      {
        challenge: "Providing helpful guidance without overclaiming medical authority.",
        solution:
          "Clear advisory framing with when-to-see-a-doctor guidance and responsible response design.",
      },
      {
        challenge: "Keeping health conversations private and trustworthy.",
        solution:
          "Secure account flows and privacy-first UX for consultations.",
      },
    ],
    tech: [
      "Next.js",
      "OpenAI",
      "TypeScript",
      "Full Stack",
      "Healthcare AI",
      "Vercel",
    ],
    future: [
      "Multilingual consultations",
      "Wearable data integrations",
      "Clinician escalation workflows",
    ],
    metrics: [
      { label: "Availability", value: "24/7" },
      { label: "Focus", value: "Symptom AI" },
      { label: "Access", value: "Free start" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}
