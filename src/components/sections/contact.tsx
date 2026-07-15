"use client";

import { Mail, MessageCircle, Download } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AuroraBackground } from "@/components/ui/aurora";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import {
  contactLinks,
  emailMailto,
  emailUrl,
  profile,
  whatsappUrl,
} from "@/data/profile";

const icons = {
  email: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
  whatsapp: MessageCircle,
  resume: Download,
};

function openEmail() {
  // Prefer Gmail compose in a new tab (works without a desktop mail app)
  window.open(emailUrl, "_blank", "noopener,noreferrer");
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <AuroraBackground />

      <div className="section-pad relative z-10 mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something intelligent"
          description="Open to AI product roles, freelance builds, and collaborations on agentic systems."
          align="center"
        />

        <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
          {contactLinks.map((link) => {
            const Icon = icons[link.type];
            const isEmail = link.type === "email";
            const isResume = link.type === "resume";

            if (isEmail) {
              return (
                <MagneticButton key={link.label} className="w-full">
                  <button
                    type="button"
                    onClick={openEmail}
                    className="glass glow-border flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-ink transition hover:shadow-glow"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                    <span className="font-medium">{link.label}</span>
                  </button>
                </MagneticButton>
              );
            }

            return (
              <MagneticButton key={link.label} className="w-full">
                <a
                  href={link.href}
                  target={isResume ? undefined : "_blank"}
                  rel={isResume ? undefined : "noreferrer"}
                  download={isResume ? true : undefined}
                  className="glass glow-border flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-ink transition hover:shadow-glow"
                >
                  <Icon className="h-5 w-5 text-accent" />
                  <span className="font-medium">{link.label}</span>
                </a>
              </MagneticButton>
            );
          })}
        </div>

        <a
          href={emailMailto}
          onClick={(e) => {
            e.preventDefault();
            openEmail();
          }}
          className="mt-10 inline-block font-mono text-xs text-ink-dim transition hover:text-accent"
        >
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Start a Conversation
            </a>
          </Button>
          <Button type="button" size="lg" variant="secondary" onClick={openEmail}>
            <Mail className="h-4 w-4" />
            Email Me
          </Button>
        </div>
      </div>
    </section>
  );
}
