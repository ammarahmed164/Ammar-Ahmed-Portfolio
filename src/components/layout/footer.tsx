"use client";

import { motion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-emerald-400/10 bg-[linear-gradient(165deg,#041410_0%,#06201a_40%,#071428_100%)] py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.18),transparent_50%)]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[280px] w-[280px] rounded-full bg-emerald-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 top-10 h-[260px] w-[260px] rounded-full bg-teal-400/12 blur-[90px]" />

      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-0.5 w-0.5 rounded-full bg-emerald-200/60"
            style={{
              left: `${(i * 41) % 100}%`,
              top: `${(i * 29) % 100}%`,
            }}
            animate={{ opacity: [0.15, 0.8, 0.15], y: [0, -6, 0] }}
            transition={{
              duration: 3 + (i % 4),
              delay: i * 0.08,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="section-pad relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center"
        >
          <motion.span
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-emerald-300"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.98, 1, 0.98] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="h-3 w-3" />
            Crafted with intent
          </motion.span>

          <motion.p
            className="font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            style={{
              backgroundImage:
                "linear-gradient(90deg, #6EE7B7, #2DD4BF, #34D399, #5EEAD4, #A7F3D0, #6EE7B7)",
              backgroundSize: "220% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Designed & Developed by {profile.name}
          </motion.p>

          <motion.div
            className="mt-5 h-[2px] w-48 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #34D399, #2DD4BF, #10B981, transparent)",
            }}
            animate={{
              opacity: [0.35, 1, 0.35],
              scaleX: [0.7, 1, 0.7],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-sm text-emerald-100/70"
        >
          {profile.title}
        </motion.p>
        <p className="font-mono text-xs text-emerald-200/40">
          © {new Date().getFullYear()} · Built with Next.js, Framer Motion & AI
          craft
        </p>

        <motion.a
          href="#hero"
          whileHover={{ y: -3, scale: 1.03 }}
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 transition hover:border-emerald-300/40 hover:bg-emerald-400/15"
        >
          <ArrowUp size={16} />
          Back to Top
        </motion.a>
      </div>
    </footer>
  );
}
