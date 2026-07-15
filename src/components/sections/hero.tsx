"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Compass,
  Download,
  FolderKanban,
  Mail,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/profile";
import { ParticleField } from "@/components/ui/particle-field";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { HeroCinematicVideo } from "@/components/sections/hero-cinematic-video";

export function Hero({ revealed }: { revealed: boolean }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Deep atmospheric layers behind the cinematic stage */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(139,92,246,0.22),transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(0,245,255,0.1),transparent_45%),radial-gradient(ellipse_at_10%_10%,rgba(59,130,246,0.18),transparent_40%)]" />
      <ParticleField className="absolute inset-0 opacity-25" count={14} />

      <div className="section-pad relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={revealed ? { width: "4.5rem" } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mb-5 h-[2px] bg-gradient-to-r from-accent to-primary"
          />

          <p className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-accent">
            Agentic AI Full Stack Developer
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
            <span className="block">{profile.name.split(" ")[0]}</span>
            <span className="bg-gradient-to-r from-ink via-primary-soft to-accent bg-clip-text text-transparent">
              {profile.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <div className="mt-5 h-10 overflow-hidden sm:h-12">
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.roles[roleIndex]}
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2 font-display text-xl text-primary-soft sm:text-2xl md:text-3xl"
              >
                <Sparkles className="h-5 w-5 shrink-0 text-accent" />
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticButton>
              <Button asChild size="lg">
                <a href="#about">
                  <Compass className="h-4 w-4" />
                  Explore Portfolio
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="secondary" size="lg">
                <a href="#projects">
                  <FolderKanban className="h-4 w-4" />
                  View Projects
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="accent" size="lg">
                <a href={profile.resumePath} download>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="ghost" size="lg">
                <a href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Cinematic video stage */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={revealed ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1.15, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Glow bloom behind stage */}
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-primary/25 blur-[90px]" />
          <div className="pointer-events-none absolute -right-10 top-10 h-40 w-40 rounded-full bg-accent/20 blur-[60px]" />
          <div className="pointer-events-none absolute -bottom-6 left-8 h-32 w-32 rounded-full bg-secondary/25 blur-[50px]" />

          <div className="relative aspect-[16/10] w-full sm:aspect-video lg:min-h-[420px]">
            {revealed && <HeroCinematicVideo revealed={revealed} />}
          </div>

          {/* Floating caption under stage — compositional, not a badge on media */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.32em] text-ink-dim lg:text-left"
          >
            Directed Experience · Scroll to explore the system
          </motion.p>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-dim transition hover:text-accent"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
