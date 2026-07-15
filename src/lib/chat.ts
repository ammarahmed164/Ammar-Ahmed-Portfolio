import { profile, contactLinks } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

type ChatMessage = { role: "user" | "assistant"; content: string };

function normalize(text: string) {
  return text.toLowerCase().trim();
}

export function getAssistantReply(message: string): string {
  const q = normalize(message);

  if (!q) {
    return `Hi — I'm Ammar's portfolio assistant. Ask about skills, projects, experience, resume, or contact.`;
  }

  if (/(hi|hello|hey|salam|assalam)/.test(q)) {
    return `Hello! I'm the AI assistant for ${profile.name}'s portfolio. Ask me about his skills, projects, experience, or how to get in touch.`;
  }

  if (/who.*(ammar|he|you)|about|bio|introduce/.test(q)) {
    return `${profile.name} is an ${profile.title}. ${profile.bio}`;
  }

  if (/skill|tech|stack|tools|galaxy/.test(q)) {
    const list = skills.map((s) => s.name).join(", ");
    return `${profile.name}'s core skills include: ${list}. He specializes in AI development, full-stack apps, agentic systems, and prompt engineering.`;
  }

  if (/project|work|portfolio|built|demo/.test(q)) {
    const list = projects
      .map((p) => `• ${p.title} — ${p.tagline} (${p.liveUrl})`)
      .join("\n");
    return `Here are Ammar's featured live projects:\n\n${list}\n\nAsk about a specific project for a deeper case study.`;
  }

  for (const project of projects) {
    const key = project.title.toLowerCase();
    const slugKey = project.slug.replace(/-/g, " ");
    if (q.includes(key) || q.includes(slugKey) || q.includes(project.slug)) {
      return `${project.title}: ${project.overview}\n\nProblem: ${project.problem}\n\nSolution: ${project.solution}\n\nTech: ${project.tech.join(", ")}\n\nLive: ${project.liveUrl}`;
    }
  }

  if (/experience|journey|career|background|education|bscs/.test(q)) {
    const journey = profile.journey.map((j) => j.label).join(" → ");
    return `Ammar's journey: ${journey}. He evolved from computer science fundamentals into modern full-stack development and agentic AI systems shipping real production products.`;
  }

  if (/resume|cv|download/.test(q)) {
    return `You can download Ammar's resume here: ${profile.resumePath}. You can also use the Download Resume button in the hero or contact section.`;
  }

  if (/contact|email|linkedin|github|whatsapp|hire|reach/.test(q)) {
    return `Get in touch with Ammar:\n• Email: ${profile.email}\n• LinkedIn: ${profile.social.linkedin}\n• GitHub: ${profile.social.github}\n• WhatsApp: https://wa.me/${profile.whatsapp}\n\nHe's open to roles, collaborations, and AI product builds.`;
  }

  if (/agentic|agent|voice|llm|openai|prompt/.test(q)) {
    return `Ammar specializes in Agentic AI, Voice AI, LLMs, Prompt Engineering, and production AI apps — including multi-agent office systems, voice receptionists, and healthcare assistants.`;
  }

  if (/help|what can you/.test(q)) {
    return `I can help with:\n• About Ammar\n• Skills & tech stack\n• Featured projects\n• Experience journey\n• Resume download\n• Contact details\n\nTry: "Tell me about Office Mind AI" or "What are his skills?"`;
  }

  return `I can share details about ${profile.name}'s skills, projects, experience, resume, and contact info. Try asking about a project like Estate AI, MediBot, or Office Mind AI — or say "help".`;
}

export function buildTerminalOutput(command: string): string {
  const cmd = normalize(command);
  switch (cmd) {
    case "help":
      return `Available commands:
  help      Show this message
  about     About Ammar Ahmed
  projects  List featured projects
  skills    List core skills
  resume    Resume download path
  contact   Contact links
  clear     Clear the terminal`;
    case "about":
      return `${profile.name} — ${profile.title}\n\n${profile.bio}`;
    case "projects":
      return projects.map((p, i) => `${i + 1}. ${p.title}\n   ${p.liveUrl}`).join("\n\n");
    case "skills":
      return skills.map((s) => `• ${s.name} (${s.category})`).join("\n");
    case "resume":
      return `Resume: ${profile.resumePath}`;
    case "contact":
      return contactLinks.map((l) => `${l.label}: ${l.href}`).join("\n");
    case "clear":
      return "__CLEAR__";
    case "":
      return "";
    default:
      return `Command not found: ${command}\nType "help" for available commands.`;
  }
}

export type { ChatMessage };
