"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CinematicSection, LightLeak } from "@/components/ui/cinematic";
import { profile } from "@/data/profile";

export function About() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
  });
  const lineScale = useTransform(pathProgress, [0, 1], [0, 1]);
  const pulseTop = useTransform(pathProgress, [0, 1], ["0%", "100%"]);

  return (
    <CinematicSection id="about" tone="journey">
      {/* Warm rose / ember journey atmosphere — distinct from Skills */}
      <LightLeak color="rgba(244, 114, 182, 0.16)" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#F472B6]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-[360px] w-[360px] rounded-full bg-[#FB923C]/10 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(251,146,60,0.08),transparent_50%)]" />

      <div className="section-pad relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About · Origin Reel"
          title="An evolving AI journey"
          description="Not a static bio — a living trajectory from computer science foundations to shipping agentic AI products."
        />

        <div ref={trackRef} className="relative mt-4">
          <div className="absolute left-[11px] top-0 bottom-0 w-px overflow-hidden bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              className="origin-top h-full w-full bg-gradient-to-b from-[#FB923C] via-[#F472B6] to-[#FDE68A]"
              style={{ scaleY: lineScale }}
            />
          </div>

          <motion.div
            className="absolute left-[5px] z-20 h-4 w-4 -translate-y-1/2 rounded-full bg-[#FDE68A] shadow-[0_0_24px_rgba(253,230,138,0.8)] md:left-1/2 md:-translate-x-1/2"
            style={{ top: pulseTop }}
          />

          <div className="space-y-12 md:space-y-16">
            {profile.journey.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative flex md:items-center ${
                    left ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <motion.div
                    className="absolute left-0 top-2 z-10 flex h-6 w-6 items-center justify-center md:left-1/2 md:-translate-x-1/2"
                    whileInView={{ scale: [0.6, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <span className="absolute h-6 w-6 rounded-full border border-[#F472B6]/60 bg-[#12080a]" />
                    <span className="absolute h-2.5 w-2.5 rounded-full bg-[#FBBF24] shadow-[0_0_16px_#FBBF24]" />
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className={`relative ml-12 w-full max-w-md overflow-hidden rounded-2xl border border-[#F472B6]/20 bg-[#1a0f14]/70 p-6 shadow-[0_0_40px_rgba(244,114,182,0.08)] backdrop-blur-xl md:ml-0 ${
                      left ? "md:mr-[52%]" : "md:ml-[52%]"
                    }`}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FB923C]/10 via-transparent to-[#F472B6]/10" />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#FBBF24]">
                          Chapter {String(i + 1).padStart(2, "0")}
                        </p>
                        <motion.span
                          className="h-px flex-1 bg-gradient-to-r from-[#F472B6]/50 to-transparent"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          style={{ originX: 0 }}
                        />
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#FFF7ED]">
                        {step.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#E7D5D8]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-20 max-w-3xl text-center text-base leading-relaxed text-[#E7D5D8]/90 md:text-lg"
        >
          {profile.bio}
        </motion.p>
      </div>
    </CinematicSection>
  );
}
