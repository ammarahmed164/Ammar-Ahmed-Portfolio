"use client";

import { cn } from "@/lib/utils";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute -left-1/4 top-0 h-[55vh] w-[70vw] rounded-full bg-primary/25 blur-[120px]" />
      <div className="absolute -right-1/4 top-1/4 h-[45vh] w-[55vw] rounded-full bg-secondary/20 blur-[110px]" />
      <div className="absolute bottom-0 left-1/3 h-[40vh] w-[50vw] rounded-full bg-accent/10 blur-[100px]" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
