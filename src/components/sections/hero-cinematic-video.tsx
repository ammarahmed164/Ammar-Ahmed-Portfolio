"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type HeroCinematicVideoProps = {
  className?: string;
  revealed?: boolean;
};

export function HeroCinematicVideo({
  className,
  revealed = true,
}: HeroCinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !revealed || !wrap) return;

    let ticking = false;
    const onTime = () => {
      if (ticking || !video.duration) return;
      ticking = true;
      requestAnimationFrame(() => {
        setProgress(video.currentTime / video.duration);
        ticking = false;
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    io.observe(wrap);
    video.addEventListener("timeupdate", onTime);

    return () => {
      io.disconnect();
      video.removeEventListener("timeupdate", onTime);
      video.pause();
    };
  }, [revealed]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = async () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <div
      ref={wrapRef}
      className={cn(
        "group relative h-full w-full overflow-hidden rounded-[1.75rem]",
        className
      )}
    >
      <div className="pointer-events-none absolute -inset-[1px] rounded-[1.8rem] bg-[conic-gradient(from_120deg,#8B5CF6,#00F5FF,#3B82F6,#8B5CF6)] opacity-60" />

      <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-canvas">
        <video
          ref={videoRef}
          src={profile.introVideo}
          className="absolute inset-0 h-full w-full scale-105 object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setReady(true)}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-[#030712]/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030712]/70 via-transparent to-[#030712]/35" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />

        <div className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l border-t border-accent/50" />
        <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r border-t border-accent/50" />
        <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b border-l border-accent/50" />
        <div className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b border-r border-accent/50" />

        <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/90">
              Portfolio Reel
            </p>
          </div>
          <p className="hidden font-mono text-[10px] text-ink-dim sm:block">
            {profile.name.toUpperCase()}
          </p>
        </div>

        <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm text-ink/90 sm:text-base">
              AI-Driven Craft · In Motion
            </p>
            <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-ink backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-ink backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {!ready && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-canvas">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
