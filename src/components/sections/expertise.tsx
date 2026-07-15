"use client";

import {
  Brain,
  Layers,
  Sparkles,
  Bot,
  Mic,
  MessageSquare,
  Palette,
  Cloud,
  Network,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { expertise } from "@/data/profile";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Layers,
  Sparkles,
  Bot,
  Mic,
  MessageSquare,
  Palette,
  Cloud,
  Network,
  Zap,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden py-24 md:py-32 bg-[linear-gradient(180deg,#030712_0%,#0b1020_50%,#030712_100%)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />
      <div className="noise-overlay absolute inset-0" />

      <div className="section-pad relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Expertise · Capability Grid"
          title="Capabilities engineered for intelligence"
          description="Glass surfaces, depth, and motion — each capability is a production craft, not a buzzword."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {expertise.map((item) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <GlassCard key={item.title} className="min-h-[180px]">
                <div className="mb-4 inline-flex rounded-xl bg-primary/15 p-2.5 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
