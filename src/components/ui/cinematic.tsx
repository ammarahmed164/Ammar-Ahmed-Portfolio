"use client";

import { cn } from "@/lib/utils";

type CinematicSectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "journey" | "orbit" | "reel" | "midnight";
};

const tones: Record<NonNullable<CinematicSectionProps["tone"]>, string> = {
  default: "bg-transparent",
  journey:
    "bg-[linear-gradient(165deg,#12080a_0%,#1a0f14_40%,#0c1218_100%)]",
  orbit:
    "bg-[linear-gradient(200deg,#03071a_0%,#071428_45%,#04101f_100%)]",
  reel:
    "bg-[linear-gradient(180deg,#050510_0%,#0a0618_50%,#030712_100%)]",
  midnight: "bg-[#020617]",
};

/** Static cinematic section — no continuous scroll transforms (perf). */
export function CinematicSection({
  id,
  children,
  className,
  tone = "default",
}: CinematicSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-24 md:py-32",
        tones[tone],
        className
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/** Very light grain — no mix-blend (that tanks GPU). */
export function FilmGrain({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-[60] opacity-[0.03]",
        className
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 128 128' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

/** Static ambient glow — no Framer infinite loop. */
export function LightLeak({
  color = "rgba(139,92,246,0.18)",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute -left-1/4 top-0 h-[55%] w-[65%] rounded-full blur-[100px] opacity-50"
        style={{ background: color }}
      />
    </div>
  );
}
