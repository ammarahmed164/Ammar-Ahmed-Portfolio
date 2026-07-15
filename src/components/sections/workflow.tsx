"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { workflow } from "@/data/profile";

export function Workflow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.8", "end 0.35"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const lineScale = useTransform(progress, [0, 1], [0, 1]);
  const pulseTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="workflow"
      className="relative overflow-hidden py-24 md:py-32 bg-[linear-gradient(180deg,#030712_0%,#0d0818_45%,#030712_100%)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="noise-overlay absolute inset-0" />

      <div className="section-pad relative z-10 mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Development Workflow · Pipeline"
          title="From idea to launch"
          description="An animated pipeline mirroring how intelligent products actually ship."
          align="center"
        />

        <div ref={trackRef} className="relative mx-auto max-w-md">
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 overflow-hidden bg-white/10">
            <motion.div
              className="origin-top h-full w-full bg-gradient-to-b from-accent via-primary to-secondary"
              style={{ scaleY: lineScale }}
            />
          </div>

          <motion.div
            className="absolute left-1/2 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_rgba(0,245,255,0.8)]"
            style={{ top: pulseTop }}
          />

          <div className="relative space-y-4">
            {workflow.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="relative"
              >
                <div className="glow-border relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]/80 px-6 py-4 text-center backdrop-blur-md">
                  <motion.div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        i === workflow.length - 1
                          ? "linear-gradient(120deg, rgba(0,245,255,0.15), transparent)"
                          : "linear-gradient(120deg, rgba(139,92,246,0.12), transparent)",
                    }}
                    animate={{ opacity: [0.15, 0.4, 0.15] }}
                    transition={{
                      duration: 2.8,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <p className="relative font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                    Stage {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="relative mt-1 font-display text-lg font-medium text-ink">
                    {step}
                  </p>
                </div>

                {i < workflow.length - 1 && (
                  <motion.div
                    className="mx-auto my-1 h-6 w-px bg-gradient-to-b from-accent/50 to-transparent"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    style={{ originY: 0 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
