"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#workflow", label: "Workflow" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ["hero", "about", "skills", "expertise", "projects", "workflow", "contact"];
      let current = "#hero";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 120) current = `#${id}`;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
        >
          <div
            className={cn(
              "relative mx-auto flex h-14 max-w-6xl items-center justify-between overflow-hidden rounded-2xl border px-4 transition-all duration-500 sm:h-16 sm:px-6",
              scrolled
                ? "border-cyan-400/25 bg-[#06101f]/90 shadow-[0_8px_40px_rgba(0,0,0,0.45),0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl"
                : "border-white/10 bg-gradient-to-r from-[#0a1628]/85 via-[#0d1b2a]/80 to-[#12101f]/85 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-lg"
            )}
          >
            {/* Accent beam */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            <div className="pointer-events-none absolute -left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-2xl" />
            <div className="pointer-events-none absolute -right-8 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-violet-500/15 blur-2xl" />

            <Link
              href="#hero"
              onClick={() => setActive("#hero")}
              className="relative z-10 flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/30 ring-1 ring-cyan-400/30">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                {profile.name.split(" ")[0]}
                <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  .
                </span>
              </span>
            </Link>

            <nav className="relative z-10 hidden items-center gap-1 lg:flex">
              {links.map((link) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-sm transition-colors",
                      isActive
                        ? "text-cyan-200"
                        : "text-slate-400 hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl bg-white/[0.06] ring-1 ring-cyan-400/25"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="relative z-10 flex items-center gap-2">
              <a
                href="#contact"
                className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-sm font-medium text-white shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:brightness-110 sm:inline-flex"
              >
                Hire Me
              </a>

              <button
                type="button"
                className="rounded-xl p-2 text-ink ring-1 ring-white/10 transition hover:bg-white/5 lg:hidden"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                className="mx-auto mt-2 max-w-6xl overflow-hidden lg:hidden"
              >
                <div className="rounded-2xl border border-cyan-400/20 bg-[#06101f]/95 p-3 shadow-xl backdrop-blur-xl">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        setOpen(false);
                        setActive(link.href);
                      }}
                      className={cn(
                        "block rounded-xl px-3 py-3 text-sm transition",
                        active === link.href
                          ? "bg-cyan-400/10 text-cyan-200"
                          : "text-slate-400 hover:bg-white/5 hover:text-ink"
                      )}
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-2 block rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-3 py-3 text-center text-sm font-medium text-white sm:hidden"
                  >
                    Hire Me
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
