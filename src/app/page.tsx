"use client";

import { useState, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import { IntroVideo } from "@/components/intro/intro-video";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Hero } from "@/components/sections/hero";
import { motion } from "framer-motion";

const About = dynamic(
  () => import("@/components/sections/about").then((m) => m.About),
  { ssr: false }
);
const SkillsGalaxy = dynamic(
  () =>
    import("@/components/sections/skills-galaxy").then((m) => m.SkillsGalaxy),
  { ssr: false }
);
const Expertise = dynamic(
  () => import("@/components/sections/expertise").then((m) => m.Expertise),
  { ssr: false }
);
const Projects = dynamic(
  () => import("@/components/sections/projects").then((m) => m.Projects),
  { ssr: false }
);
const TechWall = dynamic(
  () => import("@/components/sections/tech-wall").then((m) => m.TechWall),
  { ssr: false }
);
const Workflow = dynamic(
  () => import("@/components/sections/workflow").then((m) => m.Workflow),
  { ssr: false }
);
const Achievements = dynamic(
  () =>
    import("@/components/sections/achievements").then((m) => m.Achievements),
  { ssr: false }
);
const Contact = dynamic(
  () => import("@/components/sections/contact").then((m) => m.Contact),
  { ssr: false }
);
const Footer = dynamic(
  () => import("@/components/layout/footer").then((m) => m.Footer),
  { ssr: false }
);
const AIAssistant = dynamic(
  () =>
    import("@/components/sections/ai-assistant").then((m) => m.AIAssistant),
  { ssr: false }
);

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    requestAnimationFrame(() => {
      setTimeout(() => setRevealed(true), 40);
    });
  }, []);

  return (
    <>
      {!introDone && <IntroVideo onComplete={handleIntroComplete} />}

      <SmoothScroll>
        <Navbar visible={introDone} />
        <motion.main
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-screen"
        >
          <Hero revealed={revealed} />
          {revealed && (
            <Suspense fallback={null}>
              <About />
              <SkillsGalaxy />
              <Expertise />
              <Projects />
              <TechWall />
              <Workflow />
              <Achievements />
              <Contact />
              <Footer />
              <AIAssistant />
            </Suspense>
          )}
        </motion.main>
      </SmoothScroll>
    </>
  );
}
