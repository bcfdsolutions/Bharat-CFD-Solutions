"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface PaneConfig {
  imageSrc: string;
  imageAlt: string;
  imageFilter?: string;
  badgeText: string;
  badgeVariant: "good" | "bad";
  infoTitle: string;
  infoDescription: string;
  infoVariant: "good" | "bad";
}

interface BeforeAfterSliderProps {
  headerBadge: string;
  leftPane: PaneConfig;
  rightPane: PaneConfig;
  footerText: string;
}

export default function BeforeAfterSlider({
  headerBadge,
  leftPane,
  rightPane,
  footerText,
}: BeforeAfterSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);

  const updatePosition = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = Math.min(Math.max((clientX - rect.left) / rect.width, 0.02), 0.98);
    setPercent(Number((p * 100).toFixed(2)));
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const handleMouseMove = (e: MouseEvent) => updatePosition(e.clientX);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePosition(e.touches[0].clientX);
    };
    const stopDrag = () => setDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", stopDrag);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [dragging, updatePosition]);

  const badgeStyle = (variant: "good" | "bad") =>
    variant === "good"
      ? { background: "rgba(26,122,68,0.9)", color: "#7effc2" }
      : { background: "rgba(180,50,20,0.9)", color: "#ffb49a" };

  return (
    <div className="compare-card">
      <div className="compare-card-header">
        <h3>CFD Simulation Comparison</h3>
        <span className="compare-badge">{headerBadge}</span>
      </div>

      {/* Drag-to-reveal comparison slider */}
      <div
        ref={sliderRef}
        onMouseDown={(e) => {
          setDragging(true);
          setHintVisible(false);
          updatePosition(e.clientX);
        }}
        onTouchStart={(e) => {
          setDragging(true);
          setHintVisible(false);
          if (e.touches[0]) updatePosition(e.touches[0].clientX);
        }}
        style={{
          position: "relative",
          width: "100%",
          height: "320px",
          overflow: "hidden",
          cursor: "ew-resize",
          userSelect: "none",
          background: "#0d1b2a",
        }}
      >
        {/* RIGHT / AFTER (full width, bottom layer) */}
        <div style={{ position: "absolute", inset: 0 }}>
          <img
            src={rightPane.imageSrc}
            alt={rightPane.imageAlt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: rightPane.imageFilter,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "14px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "20px",
              ...badgeStyle(rightPane.badgeVariant),
            }}
          >
            {rightPane.badgeText}
          </div>
        </div>

        {/* LEFT / BEFORE (clipped, top layer) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${percent}%`,
            overflow: "hidden",
          }}
        >
          <img
            src={leftPane.imageSrc}
            alt={leftPane.imageAlt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: leftPane.imageFilter,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "12px",
              left: "14px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "20px",
              ...badgeStyle(leftPane.badgeVariant),
            }}
          >
            {leftPane.badgeText}
          </div>
        </div>

        {/* Divider line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${percent}%`,
            width: "3px",
            background: "white",
            transform: "translateX(-50%)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />

        {/* Handle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${percent}%`,
            transform: "translate(-50%,-50%)",
            zIndex: 11,
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "#e8670a",
            border: "3px solid white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            style={{
              width: "18px",
              height: "18px",
              fill: "none",
              stroke: "white",
              strokeWidth: 2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline points="8,5 3,12 8,19" />
            <polyline points="16,5 21,12 16,19" />
          </svg>
        </div>

        {/* Hint */}
        {hintVisible && (
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(0,0,0,0.65)",
              color: "rgba(255,255,255,0.9)",
              fontSize: "11px",
              fontWeight: 600,
              padding: "4px 14px",
              borderRadius: "20px",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              letterSpacing: "0.5px",
            }}
          >
            &larr; Drag to compare &rarr;
          </div>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          borderTop: "1px solid var(--gray-mid)",
        }}
      >
        <div
          className={`compare-info ${leftPane.infoVariant}`}
          style={{ borderRight: "1px solid var(--gray-mid)" }}
        >
          <h4>{leftPane.infoTitle}</h4>
          <p>{leftPane.infoDescription}</p>
        </div>
        <div className={`compare-info ${rightPane.infoVariant}`}>
          <h4>{rightPane.infoTitle}</h4>
          <p>{rightPane.infoDescription}</p>
        </div>
      </div>
      <div className="compare-divider">{footerText}</div>
    </div>
  );
}
