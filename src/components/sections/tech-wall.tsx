"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { techWall } from "@/data/skills";

export function TechWall() {
  const entries = Object.entries(techWall);

  return (
    <section
      id="tech"
      className="relative overflow-hidden py-24 md:py-32 bg-[linear-gradient(160deg,#060b18_0%,#030712_50%,#0a1224_100%)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-secondary/15 blur-[120px]" />
      <div className="noise-overlay absolute inset-0" />

      <div className="section-pad relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Tech Stack Wall · Systems Map"
          title="Tools that power the system"
          description="A living inventory across frontend, backend, AI, data, and deployment."
        />

        <div className="space-y-8">
          {entries.map(([category, items], idx) => (
            <div key={category}>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-dim">
                {category}
              </p>
              <div className="flex flex-wrap gap-3">
                {items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 + i * 0.03 }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-ink-muted shadow-sm backdrop-blur-sm hover:border-accent/40 hover:text-accent hover:shadow-glow-cyan"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
