export type Skill = {
  name: string;
  category: "frontend" | "backend" | "ai" | "devtools" | "cloud";
  description: string;
  orbit: number;
  angle: number;
};

export const skills: Skill[] = [
  {
    name: "Next.js",
    category: "frontend",
    description: "App Router, SSR/SSG, and full-stack React architecture.",
    orbit: 1,
    angle: 0,
  },
  {
    name: "React",
    category: "frontend",
    description: "Component systems, hooks, and interactive UI craft.",
    orbit: 1,
    angle: 51,
  },
  {
    name: "TypeScript",
    category: "frontend",
    description: "Type-safe application design at scale.",
    orbit: 1,
    angle: 102,
  },
  {
    name: "JavaScript",
    category: "frontend",
    description: "Core language for modern web & tooling.",
    orbit: 1,
    angle: 153,
  },
  {
    name: "TailwindCSS",
    category: "frontend",
    description: "Utility-first styling for rapid, polished interfaces.",
    orbit: 1,
    angle: 204,
  },
  {
    name: "Python",
    category: "backend",
    description: "AI services, scripts, and backend intelligence layers.",
    orbit: 2,
    angle: 20,
  },
  {
    name: "Node.js",
    category: "backend",
    description: "Server-side APIs and realtime application logic.",
    orbit: 2,
    angle: 70,
  },
  {
    name: "REST APIs",
    category: "backend",
    description: "Reliable contracts between clients and services.",
    orbit: 2,
    angle: 120,
  },
  {
    name: "OpenAI",
    category: "ai",
    description: "GPT models, tools, and production LLM features.",
    orbit: 2,
    angle: 170,
  },
  {
    name: "OpenAI Agents SDK",
    category: "ai",
    description: "Agent orchestration, tools, and multi-step workflows.",
    orbit: 2,
    angle: 220,
  },
  {
    name: "Claude Code",
    category: "ai",
    description: "AI-assisted development and agentic coding workflows.",
    orbit: 2,
    angle: 270,
  },
  {
    name: "Google Gemini",
    category: "ai",
    description: "Multimodal AI integration and generative features.",
    orbit: 3,
    angle: 10,
  },
  {
    name: "Google Flow",
    category: "ai",
    description: "AI workflow and automation pipelines.",
    orbit: 3,
    angle: 55,
  },
  {
    name: "Chainlit",
    category: "ai",
    description: "Conversational AI interfaces and chat experiences.",
    orbit: 3,
    angle: 100,
  },
  {
    name: "Prompt Engineering",
    category: "ai",
    description: "Precision prompting for reliable AI system behavior.",
    orbit: 3,
    angle: 145,
  },
  {
    name: "AI Automation",
    category: "ai",
    description: "Autonomous task pipelines and intelligent agents.",
    orbit: 3,
    angle: 190,
  },
  {
    name: "Git",
    category: "devtools",
    description: "Version control and collaborative shipping.",
    orbit: 3,
    angle: 235,
  },
  {
    name: "GitHub",
    category: "devtools",
    description: "Repositories, reviews, and CI-ready collaboration.",
    orbit: 3,
    angle: 280,
  },
  {
    name: "Vercel",
    category: "cloud",
    description: "Edge-ready deployments for Next.js products.",
    orbit: 3,
    angle: 325,
  },
];

export const techWall = {
  Frontend: ["Next.js", "React", "TypeScript", "TailwindCSS", "Framer Motion"],
  Backend: ["Node.js", "Python", "REST APIs", "Supabase"],
  AI: [
    "OpenAI",
    "Agents SDK",
    "Gemini",
    "Chainlit",
    "Prompt Engineering",
    "Voice AI",
  ],
  Database: ["PostgreSQL", "Supabase", "Prisma"],
  Deployment: ["Vercel", "CI/CD", "Edge"],
  Cloud: ["Vercel", "Serverless", "Edge Functions"],
  "Developer Tools": ["Git", "GitHub", "Claude Code", "VS Code / Cursor"],
} as const;
