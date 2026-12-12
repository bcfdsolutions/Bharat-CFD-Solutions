"use client";

import { useRef, useState } from "react";
import { Film, Pause, Play, RotateCcw } from "lucide-react";

interface SimulationVideoPlayerProps {
  headerTitle: string;
  videoSrc: string;
  overlayLabel: string;
  overlayGradient?: string;
  svgVariant?: "standard" | "metro";
  strokeColor?: string;
  infoTitle: string;
  tags: string[];
  initialDuration?: string;
}

export default function SimulationVideoPlayer({
  headerTitle,
  videoSrc,
  overlayLabel,
  svgVariant = "standard",
  strokeColor = "#E39C74",
  infoTitle,
  tags,
  initialDuration = "0:00",
}: SimulationVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [durationText, setDurationText] = useState(initialDuration);

  const handleStart = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    setPaused(false);
    video.play().catch(() => {
      setStarted(false);
    });
  };

  const handleTogglePause = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
    setPaused(false);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const remaining = video.duration - video.currentTime;
    if (!Number.isNaN(remaining) && remaining >= 0) {
      const m = Math.floor(remaining / 60);
      const s = Math.floor(remaining % 60);
      setDurationText(`${m}:${s < 10 ? "0" : ""}${s}`);
    }
  };

  const handleError = () => {
    setStarted(false);
    setDurationText("Unavailable");
  };

  return (
    <div className="overflow-hidden border border-[#172B3A]/14 bg-white shadow-[0_12px_32px_rgba(23,43,58,0.05)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#172B3A]/10 bg-[#142636] px-5 py-3.5 text-white sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-[#E39C74]/40 bg-[#1D3549] text-[#E39C74]">
            <Film className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-sm font-semibold text-white sm:text-base">
            {headerTitle}
          </h3>
        </div>
        <span className="hidden font-mono text-[10px] font-bold tracking-[0.12em] text-[#E39C74] uppercase sm:inline">
          FDS · SMOKEVIEW MP4
        </span>
      </div>

      {/* 16:9 Architectural Simulation Viewport */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1F2B]">
        <video
          ref={videoRef}
          src={videoSrc}
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-contain bg-[#0F1F2B] ${
            started ? "block" : "hidden"
          }`}
          playsInline
          muted
          loop
          onLoadedMetadata={() => {
            const v = videoRef.current;
            if (v && !Number.isNaN(v.duration)) {
              const m = Math.floor(v.duration / 60);
              const s = Math.floor(v.duration % 60);
              setDurationText(`${m}:${s < 10 ? "0" : ""}${s}`);
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          onError={handleError}
        />

        {/* Architectural Poster Overlay */}
        {!started && (
          <div className="bcfd-arch-grid absolute inset-0 flex flex-col items-center justify-center bg-[#10202C] p-6">
            {svgVariant === "metro" ? (
              <svg
                viewBox="0 0 600 200"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <path
                  d="M0,150 Q100,50 200,130 Q300,210 400,80 Q500,0 600,100"
                  stroke={strokeColor}
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0,170 Q150,90 300,150 Q450,220 600,120"
                  stroke="#7FB3D5"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 600 200"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <path
                  d="M0,100 Q150,40 300,100 Q450,160 600,100"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M0,130 Q150,70 300,130 Q450,190 600,130"
                  stroke="#7FB3D5"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
            )}

            <span className="relative z-10 mb-4 border border-white/18 bg-[#172B3A]/90 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
              {overlayLabel} · TRANSIENT SIMULATION
            </span>

            <button
              type="button"
              onClick={handleStart}
              aria-label={`Play ${headerTitle}`}
              className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-[#A25832] text-white shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-105 hover:bg-[#8E4B29] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E39C74]"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </button>

            <span className="relative z-10 mt-3 text-xs font-medium text-[#CBD5DD]">
              Click to stream transient CFD animation
            </span>
          </div>
        )}

        {/* Playback Controls */}
        {started && (
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePause}
              aria-label={paused ? "Resume video" : "Pause video"}
              className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#10202C]/85 text-white transition-colors hover:border-[#E39C74]"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart video"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#10202C]/85 text-white transition-colors hover:border-[#E39C74]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 right-3 z-20 border border-white/20 bg-[#10202C]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
          {durationText}
        </div>
      </div>

      {/* Caption & Tags */}
      <div className="flex flex-col justify-between gap-4 border-t border-[#172B3A]/10 bg-[#FAF9F6] p-5 sm:flex-row sm:items-center sm:px-6">
        <h4 className="text-sm font-semibold text-[#172B3A] sm:text-base">
          {infoTitle}
        </h4>
        <div className="flex flex-wrap gap-1.5 sm:shrink-0">
          {tags.map((tag) => (
            <span
              className="border border-[#172B3A]/14 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#293B46]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
