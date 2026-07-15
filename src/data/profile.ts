export const profile = {
  name: "Ammar Ahmed",
  title: "AI-Driven Full Stack Developer",
  roles: [
    "AI-Driven Full Stack Developer",
    "Agentic AI Developer",
    "Prompt Engineer",
    "Full Stack Engineer",
    "AI Application Builder",
    "Next.js Developer",
    "Python Developer",
  ],
  tagline:
    "Building intelligent applications, agentic systems, and production-ready digital products at the intersection of AI and modern web.",
  bio: `Ammar Ahmed is an AI-Driven Full Stack Developer specializing in Artificial Intelligence, Agentic AI, and modern web applications. He designs and ships intelligent products — from voice agents and multi-agent office systems to healthcare assistants and AI-powered marketplaces — using Next.js, Python, LLMs, and production cloud infrastructure.`,
  email: "ammarahmeddd164@gmail.com",
  phone: "03193895181",
  whatsapp: "923193895181",
  location: "Pakistan",
  social: {
    github: "https://github.com/ammarahmed164",
    linkedin: "https://www.linkedin.com/in/ammar-ahmed-838656368/",
  },
  resumePath: "/resume/Ammar_Ahmed_CV_CoverLetter.pdf",
  profileImage: "/images/profile.svg",
  introVideo: "/videos/portfolio-video.mp4",
  education: [
    {
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "University",
      period: "Completed",
    },
  ],
  journey: [
    { label: "BSCS", description: "Computer Science foundation" },
    { label: "Web Development", description: "HTML, CSS, JS fundamentals" },
    { label: "React", description: "Component-driven UI craft" },
    { label: "Next.js", description: "Full-stack app architecture" },
    { label: "Python", description: "Backend & AI tooling" },
    { label: "Artificial Intelligence", description: "ML concepts & LLMs" },
    { label: "LLMs", description: "Prompt systems & RAG" },
    { label: "Agentic AI", description: "Multi-agent workflows" },
    { label: "Modern Full Stack", description: "Production AI products" },
    { label: "Today", description: "Shipping intelligent systems" },
  ],
  achievements: [
    { label: "Projects Completed", value: 7, suffix: "+" },
    { label: "Technologies Used", value: 25, suffix: "+" },
    { label: "AI Tools Mastered", value: 12, suffix: "+" },
    { label: "Live Deployments", value: 7, suffix: "" },
    { label: "Learning Hours", value: 2000, suffix: "+" },
  ],
} as const;

export const expertise = [
  {
    title: "AI Development",
    description:
      "End-to-end AI features powered by LLMs, embeddings, and intelligent UX.",
    icon: "Brain",
  },
  {
    title: "Full Stack Development",
    description:
      "Production Next.js apps with APIs, auth, databases, and deployment.",
    icon: "Layers",
  },
  {
    title: "Prompt Engineering",
    description:
      "Precision prompts, tool calling, and reliable model behavior design.",
    icon: "Sparkles",
  },
  {
    title: "Agentic AI",
    description:
      "Multi-agent systems that plan, execute, and deliver autonomous outcomes.",
    icon: "Bot",
  },
  {
    title: "Voice AI",
    description:
      "Realtime voice agents, speech pipelines, and conversational interfaces.",
    icon: "Mic",
  },
  {
    title: "Chatbots",
    description:
      "Context-aware assistants for support, reception, and domain workflows.",
    icon: "MessageSquare",
  },
  {
    title: "UI/UX",
    description:
      "Polished, accessible interfaces with motion and product-level craft.",
    icon: "Palette",
  },
  {
    title: "Cloud Deployment",
    description:
      "Vercel-first shipping with scalable, production-ready infrastructure.",
    icon: "Cloud",
  },
  {
    title: "REST APIs",
    description:
      "Clean API design, auth flows, and reliable client/server contracts.",
    icon: "Network",
  },
  {
    title: "Automation",
    description:
      "Workflow automation that connects models, tools, and business logic.",
    icon: "Zap",
  },
] as const;

export const workflow = [
  "Idea",
  "Research",
  "Design",
  "Frontend",
  "Backend",
  "AI Integration",
  "Testing",
  "Deployment",
  "Launch",
] as const;

const emailSubject = encodeURIComponent("Hello Ammar");
const emailBody = encodeURIComponent(
  "Hi Ammar,\n\nI found your portfolio and would like to connect.\n\n"
);
const whatsappText = encodeURIComponent(
  "Hi Ammar, I visited your portfolio and would like to chat."
);

/** Opens Gmail compose in the browser (reliable when no desktop mail app is set). */
export const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${emailSubject}&body=${emailBody}`;

/** Standard mailto for devices with a mail client. */
export const emailMailto = `mailto:${profile.email}?subject=${emailSubject}&body=${emailBody}`;

export const contactLinks = [
  {
    label: "Email",
    href: emailUrl,
    type: "email" as const,
  },
  { label: "LinkedIn", href: profile.social.linkedin, type: "linkedin" as const },
  { label: "GitHub", href: profile.social.github, type: "github" as const },
  {
    label: "WhatsApp",
    href: `https://wa.me/${profile.whatsapp}?text=${whatsappText}`,
    type: "whatsapp" as const,
  },
  { label: "Resume", href: profile.resumePath, type: "resume" as const },
];

export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${whatsappText}`;
