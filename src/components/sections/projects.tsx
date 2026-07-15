"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CinematicSection, LightLeak } from "@/components/ui/cinematic";
import { projects, type Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

function PreviewStage({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40 shadow-[0_0_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 truncate font-mono text-[10px] text-ink-dim">
          {project.liveUrl.replace("https://", "")}
        </span>
      </div>

      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, ${project.accent}55, transparent 45%),
            radial-gradient(ellipse at 80% 80%, ${project.accent}22, transparent 50%),
            linear-gradient(145deg, #0b1020, #030712 70%)
          `,
        }}
      >
        {/* Soft grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.35em]"
            style={{ color: project.accent }}
          >
            Live Product
          </p>
          <h4 className="mt-3 max-w-md font-display text-2xl font-semibold text-ink sm:text-3xl">
            {project.title}
          </h4>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            {project.subtitle}
          </p>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-ink transition hover:border-accent/50 hover:text-accent"
          >
            Open live experience
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Accent corner glows */}
        <div
          className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full blur-[50px] opacity-50"
          style={{ background: project.accent }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 -right-8 h-44 w-44 rounded-full blur-[60px] opacity-40"
          style={{ background: project.accent }}
        />
      </div>
    </div>
  );
}

function FeaturedShowcase() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const go = useCallback((dir: -1 | 1) => {
    setIndex((i) => (i + dir + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070612]/80 p-5 sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse at 70% 10%, ${project.accent}33, transparent 50%)`,
        }}
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-mono text-xs uppercase tracking-[0.3em]"
              style={{ color: project.accent }}
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-ink-muted">
              {project.category}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
                {project.title}
              </h3>
              <p className="mt-2 text-lg" style={{ color: project.accent }}>
                {project.subtitle}
              </p>
              <p className="mt-4 max-w-xl text-ink-muted">{project.tagline}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.metrics && (
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3"
                    >
                      <p className="font-mono text-[9px] uppercase tracking-widest text-ink-dim">
                        {m.label}
                      </p>
                      <p className="mt-1 font-display text-sm text-ink">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
                {project.githubUrl && (
                  <Button asChild variant="secondary">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon className="h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                )}
                <Button asChild variant="accent">
                  <Link href={`/projects/${project.slug}`}>
                    <FileText className="h-4 w-4" />
                    Case Study
                  </Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink transition hover:border-accent/50 hover:text-accent"
              aria-label="Previous project"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink transition hover:border-accent/50 hover:text-accent"
              aria-label="Next project"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div className="ml-2 flex flex-wrap gap-1.5">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${p.title}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index
                      ? "w-7"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  )}
                  style={
                    i === index ? { backgroundColor: project.accent } : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug + "-preview"}
            initial={{ opacity: 0, scale: 0.97, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98, x: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <PreviewStage project={project} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProjectArchiveCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -6 }}
      className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#080914]/90 p-6"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at 30% 0%, ${project.accent}33, transparent 55%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.28em]"
            style={{ color: project.accent }}
          >
            {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-ink-muted transition group-hover:border-accent/40 group-hover:text-accent"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <h4 className="mt-4 font-display text-xl font-semibold text-ink sm:text-2xl">
          {project.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.tagline}
        </p>
      </div>

      <div className="relative z-10 mt-6">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[9px] text-ink-dim"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-accent transition hover:text-ink"
          >
            Case study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <span className="text-ink-dim">·</span>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition hover:text-ink"
          >
            Live demo
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ background: project.accent }}
      />
    </motion.article>
  );
}

export function Projects() {
  return (
    <CinematicSection id="projects" tone="reel">
      <LightLeak color="rgba(139, 92, 246, 0.16)" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="section-pad relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Projects · Product Premiere"
          title="Production AI products, not demos"
          description="Browse the premiere stage, then explore every live system in the archive — each one shipped and deployed."
        />

        <FeaturedShowcase />

        <div className="mt-16 mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
              Full Archive
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              All live builds
            </h3>
          </div>
          <p className="hidden font-mono text-xs text-ink-dim sm:block">
            {projects.length} products
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectArchiveCard
              key={project.slug}
              project={project}
              index={i}
            />
          ))}
        </div>
      </div>
    </CinematicSection>
  );
}
