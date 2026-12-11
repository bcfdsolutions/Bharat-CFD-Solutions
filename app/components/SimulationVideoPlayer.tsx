"use client";

import { useRef, useState } from "react";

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
  overlayGradient = "linear-gradient(135deg,#0d1b2a 0%,#1a2e42 100%)",
  svgVariant = "standard",
  strokeColor = "#e8670a",
  infoTitle,
  tags,
  initialDuration = "3:42",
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

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const remaining = video.duration - video.currentTime;
    if (!Number.isNaN(remaining)) {
      const m = Math.floor(remaining / 60);
      const s = Math.floor(remaining % 60);
      setDurationText(`${m}:${s < 10 ? "0" : ""}${s}`);
    }
  };

  const handleError = () => {
    setStarted(false);
    setDurationText("Error loading");
  };

  return (
    <div className="video-card">
      <div className="video-card-header">
        <div className="video-icon-wrap">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <h3>{headerTitle}</h3>
      </div>

      <div className="video-thumb">
        <video
          ref={videoRef}
          src={videoSrc}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: started ? "block" : "none",
          }}
          playsInline
          muted
          loop
          onTimeUpdate={handleTimeUpdate}
          onError={handleError}
        />

        {/* Poster / overlay shown before play */}
        {!started && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: overlayGradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className="video-bg-pattern" />
            {svgVariant === "metro" ? (
              <svg
                viewBox="0 0 600 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  opacity: 0.3,
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
              >
                <path
                  d="M0,150 Q100,50 200,130 Q300,210 400,80 Q500,0 600,100"
                  stroke={strokeColor}
                  strokeWidth="2"
                  fill="none"
                  opacity="0.7"
                />
                <path
                  d="M0,170 Q150,90 300,150 Q450,220 600,120"
                  stroke={strokeColor}
                  strokeWidth="1.2"
                  fill="none"
                  opacity="0.4"
                />
                <rect
                  x="220"
                  y="20"
                  width="160"
                  height="160"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1.5"
                />
                <text
                  x="300"
                  y="112"
                  textAnchor="middle"
                  fontSize="11"
                  fill="rgba(255,255,255,0.35)"
                  fontFamily="sans-serif"
                >
                  {overlayLabel}
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 600 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  opacity: 0.35,
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
              >
                <path
                  d="M0,100 Q150,40 300,100 Q450,160 600,100"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M0,80 Q150,20 300,80 Q450,140 600,80"
                  stroke={strokeColor}
                  strokeWidth="1"
                  fill="none"
                  opacity="0.4"
                />
                <path
                  d="M0,120 Q150,60 300,120 Q450,180 600,120"
                  stroke={strokeColor}
                  strokeWidth="1"
                  fill="none"
                  opacity="0.4"
                />
                <path
                  d="M0,60 Q150,100 300,60 Q450,20 600,60"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="0.8"
                  fill="none"
                />
                <path
                  d="M0,140 Q150,100 300,140 Q450,180 600,140"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="0.8"
                  fill="none"
                />
                <rect
                  x="220"
                  y="20"
                  width="160"
                  height="160"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.5"
                />
                <text
                  x="300"
                  y="110"
                  textAnchor="middle"
                  fontSize="11"
                  fill="rgba(255,255,255,0.4)"
                  fontFamily="sans-serif"
                >
                  {overlayLabel}
                </text>
              </svg>
            )}

            <div className="play-btn" onClick={handleStart}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Pause button shown while playing */}
        {started && (
          <div
            onClick={handleTogglePause}
            style={{
              position: "absolute",
              bottom: "10px",
              right: "48px",
              zIndex: 5,
              background: "rgba(0,0,0,0.55)",
              borderRadius: "5px",
              padding: "4px 10px",
              cursor: "pointer",
            }}
          >
            {paused ? (
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "14px", height: "14px", fill: "white", verticalAlign: "middle" }}
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "14px", height: "14px", fill: "white", verticalAlign: "middle" }}
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            )}
          </div>
        )}

        <div className="video-duration">{durationText}</div>
      </div>

      <div className="video-info">
        <h4>{infoTitle}</h4>
        <div className="video-tags">
          {tags.map((tag) => (
            <span className="video-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
