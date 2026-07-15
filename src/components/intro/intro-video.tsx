"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Volume2 } from "lucide-react";
import { ParticleField } from "@/components/ui/particle-field";
import { profile } from "@/data/profile";

type IntroVideoProps = {
  onComplete: () => void;
};

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(true);
  const [hasVideo, setHasVideo] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  const finish = () => {
    if (fadeOut) return;
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.muted = true;
    }
    setFadeOut(true);
    setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 900);
  };

  // Fallback cinematic intro if no video asset
  useEffect(() => {
    if (hasVideo) return;
    const t = setTimeout(finish, 3200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasVideo]);

  const startWithSound = async () => {
    const video = videoRef.current;
    if (!video) {
      setStarted(true);
      return;
    }

    try {
      video.muted = false;
      video.volume = 1;
      await video.play();
      setMuted(false);
      setStarted(true);
      // Persist so Hero can keep audio unlocked after intro
      try {
        sessionStorage.setItem("portfolio-audio-unlocked", "1");
      } catch {
        /* ignore */
      }
    } catch {
      // Rare: retry muted then unmute prompt
      try {
        video.muted = true;
        await video.play();
        setStarted(true);
        setMuted(true);
      } catch {
        setStarted(true);
      }
    }
  };

  const toggleMute = async () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      video.volume = 1;
      try {
        await video.play();
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          animate={{ opacity: fadeOut ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-aurora-radial opacity-70" />
          <ParticleField className="absolute inset-0 opacity-40" count={16} />

          <div className="pointer-events-none absolute inset-6 rounded-3xl border border-white/5" />
          <div className="pointer-events-none absolute left-8 top-8 font-mono text-[10px] uppercase tracking-[0.35em] text-accent/70">
            System Boot · AI OS
          </div>
          <div className="pointer-events-none absolute bottom-8 left-8 font-mono text-[10px] text-ink-dim">
            {profile.name.toUpperCase()}
          </div>
          <div className="pointer-events-none absolute bottom-8 right-8 font-mono text-[10px] text-ink-dim">
            PORTFOLIO INTRO
          </div>

          {started && (
            <button
              type="button"
              onClick={finish}
              className="absolute right-5 top-5 z-30 rounded-full border border-white/15 bg-black/40 px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink/90 backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
            >
              Skip Intro
            </button>
          )}

          <motion.div
            className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-none sm:mx-8 sm:rounded-2xl"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {hasVideo ? (
              <video
                ref={videoRef}
                src={profile.introVideo}
                className="h-full w-full object-cover"
                playsInline
                preload="auto"
                // No muted/autoPlay — browsers block sound without a click.
                // Playback starts via startWithSound() after user gesture.
                onEnded={finish}
                onError={() => setHasVideo(false)}
              />
            ) : (
              <div className="flex h-full min-h-[50vh] w-full flex-col items-center justify-center bg-gradient-to-br from-primary/30 via-canvas to-secondary/20 px-6 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">
                  Initializing
                </p>
                <h1 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-6xl">
                  {profile.name}
                </h1>
                <p className="mt-4 max-w-md text-ink-muted">{profile.title}</p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/40" />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,245,255,0.08)]" />

            {/* Enter gate — required for audio (browser autoplay policy) */}
            <AnimatePresence>
              {!started && hasVideo && (
                <motion.div
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#030712]/65 backdrop-blur-[2px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.45 } }}
                >
                  <motion.button
                    type="button"
                    onClick={startWithSound}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative flex flex-col items-center gap-5"
                  >
                    <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-accent/40 bg-gradient-to-br from-primary/40 to-secondary/40 shadow-glow-cyan backdrop-blur-md">
                      <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
                      <Play className="relative h-9 w-9 translate-x-0.5 text-ink" fill="currentColor" />
                    </span>
                    <span className="text-center">
                      <span className="block font-display text-2xl font-semibold text-ink sm:text-3xl">
                        Enter Experience
                      </span>
                      <span className="mt-2 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                        <Volume2 className="h-3.5 w-3.5" />
                        Play with sound
                      </span>
                    </span>
                  </motion.button>

                  <button
                    type="button"
                    onClick={finish}
                    className="mt-10 font-mono text-[11px] uppercase tracking-[0.28em] text-ink-dim transition hover:text-ink"
                  >
                    Skip intro
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Unmute control if browser forced mute */}
            {started && muted && (
              <button
                type="button"
                onClick={toggleMute}
                className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent/40 bg-black/55 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-accent backdrop-blur-md"
              >
                <Volume2 className="h-4 w-4" />
                Tap for sound
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
