"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { CinematicSection, LightLeak } from "@/components/ui/cinematic";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsGalaxy() {
  const [active, setActive] = useState<string | null>(null);
  const activeSkill = skills.find((s) => s.name === active);

  const rings = useMemo(
    () => [
      { orbit: 1, duration: 55, reverse: false },
      { orbit: 2, duration: 75, reverse: true },
      { orbit: 3, duration: 95, reverse: false },
    ],
    []
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 47) % 100}%`,
        top: `${(i * 31) % 100}%`,
        delay: `${(i % 5) * 0.4}s`,
      })),
    []
  );

  return (
    <CinematicSection id="skills" tone="orbit">
      <LightLeak color="rgba(34, 211, 238, 0.14)" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22D3EE]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-20 top-10 h-[300px] w-[300px] rounded-full bg-[#6366F1]/15 blur-[90px]" />

      {/* CSS-only stars — no Framer per-star loops */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-cyan-100/70 animate-pulse-soft"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          />
        ))}
      </div>

      <div className="section-pad relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills Galaxy · Deep Space"
          title="Technologies in orbit"
          description="An interactive constellation of tools and intelligence layers — hover any node to inspect."
          align="center"
        />

        <div className="relative mx-auto aspect-square w-full max-w-3xl">
          {/* Single nebula disk via CSS animation */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 animate-spin-slow"
            style={{
              background:
                "conic-gradient(from 90deg, transparent, rgba(34,211,238,0.25), transparent, rgba(99,102,241,0.3), transparent)",
            }}
          />

          {rings.map((ring) => (
            <div
              key={ring.orbit}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20"
              style={{
                width: `${ring.orbit * 30}%`,
                height: `${ring.orbit * 30}%`,
                animation: `spin ${ring.duration}s linear infinite`,
                animationDirection: ring.reverse ? "reverse" : "normal",
              }}
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22D3EE]" />
            </div>
          ))}

          <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full sm:h-28 sm:w-28">
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6366F1] via-[#0EA5E9] to-[#22D3EE] opacity-90 shadow-[0_0_40px_rgba(34,211,238,0.4)]" />
            <span className="relative font-display text-lg font-semibold text-white sm:text-xl">
              AI
            </span>
          </div>

          {skills.map((skill) => {
            const radius = skill.orbit * 15;
            const rad = (skill.angle * Math.PI) / 180;
            const x = 50 + radius * Math.cos(rad);
            const y = 50 + radius * Math.sin(rad);
            const isActive = active === skill.name;

            return (
              <button
                key={skill.name}
                type="button"
                className={cn(
                  "absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1.5 text-[10px] font-medium backdrop-blur-sm transition-transform duration-200 sm:px-3 sm:text-xs",
                  isActive
                    ? "z-30 scale-110 border-cyan-300 bg-cyan-400/20 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    : "border-white/15 bg-[#03071a]/80 text-slate-300 hover:scale-105 hover:border-cyan-400/50 hover:text-white"
                )}
                style={{ left: `${x}%`, top: `${y}%` }}
                onMouseEnter={() => setActive(skill.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(skill.name)}
                onBlur={() => setActive(null)}
              >
                {skill.name}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-10 min-h-[88px] max-w-lg text-center">
          {activeSkill ? (
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-cyan-400/25 bg-[#071428]/80 p-5 backdrop-blur-md"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300">
                Node Signal
              </p>
              <p className="mt-1 font-display text-xl text-white">
                {activeSkill.name}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {activeSkill.description}
              </p>
            </motion.div>
          ) : (
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
              Hover a skill node to decode the signal
            </p>
          )}
        </div>
      </div>
    </CinematicSection>
  );
}
