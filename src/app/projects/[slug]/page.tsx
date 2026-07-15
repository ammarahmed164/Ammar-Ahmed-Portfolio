import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: `${project.title} | Ammar Ahmed`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <main className="min-h-screen bg-canvas text-ink">
      {/* Hero Banner */}
      <section
        className="relative overflow-hidden border-b border-white/5 pb-20 pt-28"
        style={{
          background: `radial-gradient(ellipse at 20% 0%, ${project.accent}33, transparent 55%), #030712`,
        }}
      >
        <div className="section-pad relative z-10 mx-auto max-w-5xl">
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>

          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {project.category}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-2 text-xl text-primary-soft">{project.subtitle}</p>
          <p className="mt-5 max-w-2xl text-ink-muted">{project.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                Live Website
              </a>
            </Button>
            {project.githubUrl && (
              <Button asChild variant="secondary">
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
            )}
          </div>

          {project.metrics && (
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl glass p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-dim">
                    {m.label}
                  </p>
                  <p className="mt-1 font-display text-lg text-ink">{m.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="section-pad mx-auto max-w-5xl space-y-16 py-16">
        <Block title="Overview" body={project.overview} />
        <Block title="Problem" body={project.problem} />
        <Block title="Solution" body={project.solution} />

        <section>
          <h2 className="font-display text-2xl font-semibold">Architecture</h2>
          <ul className="mt-4 space-y-3">
            {project.architecture.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-ink-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold">Key Features</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.features.map((f) => (
              <div
                key={f}
                className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm text-ink"
              >
                {f}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-ink-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold">
            Challenges & Solutions
          </h2>
          <div className="mt-4 space-y-4">
            {project.challenges.map((c) => (
              <div key={c.challenge} className="rounded-2xl glass p-5">
                <p className="text-sm font-medium text-primary-soft">
                  Challenge
                </p>
                <p className="mt-1 text-ink-muted">{c.challenge}</p>
                <p className="mt-4 text-sm font-medium text-accent">Solution</p>
                <p className="mt-1 text-ink-muted">{c.solution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Screenshots / demo preview placeholder */}
        <section>
          <h2 className="font-display text-2xl font-semibold">Live Demo Preview</h2>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block overflow-hidden rounded-2xl border border-white/10 transition hover:border-accent/40"
          >
            <div
              className="flex aspect-video items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${project.accent}33, #030712 60%)`,
              }}
            >
              <div className="text-center">
                <p className="font-display text-xl text-ink">Open Live Product</p>
                <p className="mt-2 font-mono text-xs text-ink-dim">
                  {project.liveUrl}
                </p>
              </div>
            </div>
          </a>
          <p className="mt-3 text-sm text-ink-dim">
            Add screenshots to{" "}
            <code className="text-accent">
              public/images/projects/{project.slug}/
            </code>{" "}
            for richer case study visuals.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold">
            Future Improvements
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-muted">
            {project.future.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <nav className="flex items-center justify-between border-t border-white/10 pt-10">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex max-w-[45%] flex-col gap-1 text-left"
            >
              <span className="flex items-center gap-1 text-xs text-ink-dim">
                <ArrowLeft className="h-3 w-3" /> Previous
              </span>
              <span className="font-display text-ink group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex max-w-[45%] flex-col gap-1 text-right"
            >
              <span className="flex items-center justify-end gap-1 text-xs text-ink-dim">
                Next <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-display text-ink group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </main>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-4 leading-relaxed text-ink-muted">{body}</p>
    </section>
  );
}
