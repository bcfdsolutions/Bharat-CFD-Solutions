"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { computeHrrAtTime } from "./tsquaredMath";

interface HrrChartPanelProps {
  alpha: number;
  growthLabel: string;
  maxHrr: number;
  endTime: number;
  fireArea: number;
  timeToMax: number;
  currentTime: number;
  onTimeChange: (nextTime: number) => void;
  chartSvgRef: RefObject<SVGSVGElement | null>;
}

const VIEW_W = 760;
const VIEW_H = 350;
const PAD = { top: 28, right: 28, bottom: 50, left: 72 };
const PLOT_W = VIEW_W - PAD.left - PAD.right;
const PLOT_H = VIEW_H - PAD.top - PAD.bottom;

/**
 * Clean Swiss-editorial HRR vs Time SVG scientific plot matching Bharat CFD's
 * navy, warm-ivory, and muted-copper design system.
 */
export default function HrrChartPanel({
  alpha,
  growthLabel,
  maxHrr,
  endTime,
  fireArea,
  timeToMax,
  currentTime,
  onTimeChange,
  chartSvgRef,
}: HrrChartPanelProps) {
  const curvePathRef = useRef<SVGPathElement>(null);
  const [dragging, setDragging] = useState(false);
  const [hoverData, setHoverData] = useState<{
    time: number;
    hrr: number;
    svgX: number;
    svgY: number;
  } | null>(null);

  const safeEnd = Math.max(endTime, 10);
  const yCeiling = Math.max(maxHrr * 1.15, 500);

  const xForTime = useCallback(
    (t: number) =>
      PAD.left + (Math.min(Math.max(t, 0), safeEnd) / safeEnd) * PLOT_W,
    [safeEnd]
  );

  const yForHrr = useCallback(
    (q: number) =>
      PAD.top +
      PLOT_H -
      (Math.min(Math.max(q, 0), yCeiling) / yCeiling) * PLOT_H,
    [yCeiling]
  );

  const { lineD, areaD } = useMemo(() => {
    const samples = 96;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * safeEnd;
      const q = computeHrrAtTime(t, alpha, maxHrr);
      pts.push([xForTime(t), yForHrr(q)]);
    }

    if (timeToMax > 0 && timeToMax < safeEnd) {
      pts.push([xForTime(timeToMax), yForHrr(maxHrr)]);
      pts.sort((a, b) => a[0] - b[0]);
    }

    const line = pts
      .map(
        ([x, y], idx) =>
          `${idx === 0 ? "M" : "L"} ${x.toFixed(2)},${y.toFixed(2)}`
      )
      .join(" ");
    const baseY = (PAD.top + PLOT_H).toFixed(2);
    const area = `${line} L ${xForTime(safeEnd).toFixed(2)},${baseY} L ${xForTime(0).toFixed(2)},${baseY} Z`;
    return { lineD: line, areaD: area };
  }, [alpha, maxHrr, safeEnd, timeToMax, xForTime, yForHrr]);

  useEffect(() => {
    const pathEl = curvePathRef.current;
    if (!pathEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const length = pathEl.getTotalLength();
    gsap.fromTo(
      pathEl,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
        onComplete: () => {
          pathEl.style.strokeDasharray = "none";
          pathEl.style.strokeDashoffset = "0";
        },
      }
    );
  }, [alpha, maxHrr, endTime]);

  const timeFromClientX = useCallback(
    (clientX: number) => {
      const svg = chartSvgRef.current;
      if (!svg) return 0;
      const rect = svg.getBoundingClientRect();
      const scaleX = VIEW_W / rect.width;
      const svgX = (clientX - rect.left) * scaleX;
      const ratio = (svgX - PAD.left) / PLOT_W;
      return Math.min(Math.max(ratio, 0), 1) * safeEnd;
    },
    [chartSvgRef, safeEnd]
  );

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => onTimeChange(timeFromClientX(e.clientX));
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) onTimeChange(timeFromClientX(e.touches[0].clientX));
    };
    const onUp = () => setDragging(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging, onTimeChange, timeFromClientX]);

  const currentHrr = computeHrrAtTime(currentTime, alpha, maxHrr);
  const currentX = xForTime(currentTime);
  const currentY = yForHrr(currentHrr);
  const maxRefY = yForHrr(maxHrr);
  const hasTmaxInside = timeToMax > 0 && timeToMax <= safeEnd;
  const tMaxX = xForTime(timeToMax);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => {
    const val = frac * maxHrr;
    return { val, y: yForHrr(val) };
  });

  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => {
    const val = frac * safeEnd;
    return { val, x: xForTime(val) };
  });

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#172B3A]/12 pb-4">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
            HRR Curve · {growthLabel} (α = {alpha.toFixed(5)} kW/s²)
          </p>
          <p className="mt-1 text-xs text-[#475A66]">
            Fire grows proportionally to the square of time:{" "}
            <strong className="font-mono text-[#172B3A]">Q(t) = αt²</strong>
          </p>
        </div>

        <div className="border border-[#172B3A]/14 bg-[#FAF9F6] px-3.5 py-2 text-right">
          <span className="block font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
            At t = {currentTime.toFixed(1)} s
          </span>
          <span className="font-mono text-base font-bold text-[#172B3A]">
            {currentHrr.toLocaleString(undefined, { maximumFractionDigits: 0 })}{" "}
            <span className="text-xs font-semibold text-[#924B27]">kW</span>
          </span>
        </div>
      </div>

      <div className="relative mt-4">
        <svg
          ref={chartSvgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          onMouseDown={(e) => {
            setDragging(true);
            onTimeChange(timeFromClientX(e.clientX));
          }}
          onTouchStart={(e) => {
            setDragging(true);
            if (e.touches[0]) {
              onTimeChange(timeFromClientX(e.touches[0].clientX));
            }
          }}
          onMouseMove={(e) => {
            const t = timeFromClientX(e.clientX);
            const hrr = computeHrrAtTime(t, alpha, maxHrr);
            setHoverData({
              time: t,
              hrr,
              svgX: xForTime(t),
              svgY: yForHrr(hrr),
            });
          }}
          onMouseLeave={() => setHoverData(null)}
          role="application"
          aria-label="Interactive Heat Release Rate versus Time graph. Click or drag horizontally to inspect time steps."
          className="w-full cursor-crosshair select-none overflow-visible"
        >
          <defs>
            <linearGradient id="bcfdAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A25832" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#A25832" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          <rect
            x={PAD.left}
            y={PAD.top}
            width={PLOT_W}
            height={PLOT_H}
            fill="#FAF9F6"
          />

          {yTicks.map((tick, idx) => (
            <g key={`y-${idx}`}>
              <line
                x1={PAD.left}
                y1={tick.y}
                x2={PAD.left + PLOT_W}
                y2={tick.y}
                stroke="#172B3A"
                strokeOpacity={idx === 0 ? 0.28 : 0.08}
                strokeWidth={idx === 0 ? 1.2 : 1}
              />
              <text
                x={PAD.left - 10}
                y={tick.y + 4}
                textAnchor="end"
                fill="#475A66"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {tick.val >= 1000
                  ? `${(tick.val / 1000).toFixed(1)} MW`
                  : `${Math.round(tick.val)}`}
              </text>
            </g>
          ))}

          {xTicks.map((tick, idx) => (
            <g key={`x-${idx}`}>
              <line
                x1={tick.x}
                y1={PAD.top}
                x2={tick.x}
                y2={PAD.top + PLOT_H}
                stroke="#172B3A"
                strokeOpacity={idx === 0 ? 0.28 : 0.08}
                strokeWidth={idx === 0 ? 1.2 : 1}
              />
              <text
                x={tick.x}
                y={PAD.top + PLOT_H + 18}
                textAnchor="middle"
                fill="#475A66"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {Math.round(tick.val)}s
              </text>
            </g>
          ))}

          <text
            x={PAD.left + PLOT_W / 2}
            y={VIEW_H - 8}
            textAnchor="middle"
            fill="#172B3A"
            fontSize="11"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Elapsed Time t (seconds)
          </text>
          <text
            x={16}
            y={PAD.top + PLOT_H / 2}
            textAnchor="middle"
            fill="#172B3A"
            fontSize="11"
            fontWeight="600"
            fontFamily="sans-serif"
            transform={`rotate(-90 16 ${PAD.top + PLOT_H / 2})`}
          >
            Heat Release Rate Q (kW / MW)
          </text>

          {/* Peak HRR Reference Line */}
          <line
            x1={PAD.left}
            y1={maxRefY}
            x2={PAD.left + PLOT_W}
            y2={maxRefY}
            stroke="#924B27"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="6 5"
          />
          <rect
            x={PAD.left + PLOT_W - 138}
            y={maxRefY - 19}
            width="134"
            height="16"
            fill="#FFFFFF"
            stroke="#172B3A"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <text
            x={PAD.left + PLOT_W - 71}
            y={maxRefY - 7.5}
            textAnchor="middle"
            fill="#924B27"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Q_max: {maxHrr.toLocaleString()} kW
          </text>

          {/* Peak Time Vertical Marker */}
          {hasTmaxInside && (
            <g>
              <line
                x1={tMaxX}
                y1={maxRefY}
                x2={tMaxX}
                y2={PAD.top + PLOT_H}
                stroke="#172B3A"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx={tMaxX}
                cy={maxRefY}
                r="4"
                fill="#FFFFFF"
                stroke="#172B3A"
                strokeWidth="2"
              />
              <rect
                x={Math.min(tMaxX - 36, PAD.left + PLOT_W - 88)}
                y={PAD.top + 6}
                width="82"
                height="16"
                fill="#172B3A"
              />
              <text
                x={Math.min(tMaxX + 5, PAD.left + PLOT_W - 47)}
                y={PAD.top + 17}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                t_max: {timeToMax.toFixed(1)}s
              </text>
            </g>
          )}

          {/* Quadratic Curve & Fill */}
          <path d={areaD} fill="url(#bcfdAreaFill)" />
          <path
            ref={curvePathRef}
            d={lineD}
            fill="none"
            stroke="#A25832"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover Preview */}
          {hoverData && !dragging && (
            <g className="pointer-events-none">
              <line
                x1={hoverData.svgX}
                y1={PAD.top}
                x2={hoverData.svgX}
                y2={PAD.top + PLOT_H}
                stroke="#172B3A"
                strokeOpacity="0.2"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={hoverData.svgX}
                cy={hoverData.svgY}
                r="3.5"
                fill="#172B3A"
              />
            </g>
          )}

          {/* Active Time Marker */}
          <g className="cursor-ew-resize">
            <line
              x1={currentX}
              y1={PAD.top}
              x2={currentX}
              y2={PAD.top + PLOT_H}
              stroke="#172B3A"
              strokeWidth="1.5"
            />
            <circle
              cx={currentX}
              cy={currentY}
              r="6.5"
              fill="#A25832"
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
            <rect
              x={currentX - 22}
              y={PAD.top - 9}
              width="44"
              height="15"
              fill="#172B3A"
            />
            <text
              x={currentX}
              y={PAD.top + 1.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="700"
              fontFamily="monospace"
            >
              {currentTime.toFixed(0)}s
            </text>
          </g>
        </svg>

        {hoverData && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 z-20 border border-[#172B3A]/15 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] shadow-sm"
            style={{
              left: `${Math.min(Math.max((hoverData.svgX / VIEW_W) * 100, 12), 70)}%`,
            }}
          >
            <span className="font-bold text-[#172B3A]">
              t={hoverData.time.toFixed(1)}s ·{" "}
              <span className="text-[#924B27]">
                {hoverData.hrr.toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}{" "}
                kW
              </span>
            </span>{" "}
            <span className="text-[#475A66]">
              (F={maxHrr > 0 ? (hoverData.hrr / maxHrr).toFixed(2) : "0.00"} ·{" "}
              {fireArea > 0 ? (hoverData.hrr / fireArea).toFixed(0) : "0"}{" "}
              kW/m²)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
