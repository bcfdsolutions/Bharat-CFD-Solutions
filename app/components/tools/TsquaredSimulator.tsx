"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileCode2,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";
import HrrChartPanel from "./HrrChartPanel";
import {
  GROWTH_PRESETS,
  buildCsvContent,
  buildFdsRampText,
  clampPositive,
  computeHrrAtTime,
  computeTimeToMax,
  getPresetMeta,
  type GrowthPresetId,
} from "./tsquaredMath";

const QUICK_SCENARIOS: Array<{
  label: string;
  preset: GrowthPresetId;
  maxHrr: number;
  endTime: number;
  fireArea: number;
}> = [
  {
    label: "Car Fire (4 MW)",
    preset: "fast",
    maxHrr: 4000,
    endTime: 600,
    fireArea: 10,
  },
  {
    label: "Retail Atrium (5 MW)",
    preset: "fast",
    maxHrr: 5000,
    endTime: 600,
    fireArea: 12.5,
  },
  {
    label: "Office (2.5 MW)",
    preset: "medium",
    maxHrr: 2500,
    endTime: 900,
    fireArea: 9,
  },
  {
    label: "Warehouse (12 MW)",
    preset: "ultrafast",
    maxHrr: 12000,
    endTime: 600,
    fireArea: 24,
  },
];

const COMPARE_W = 460;
const COMPARE_H = 220;
const COMPARE_PAD = { top: 16, right: 18, bottom: 34, left: 54 };

/**
 * Clean Swiss-editorial T-Squared Fire Growth Calculator aligned with
 * Bharat CFD Solutions' Warm Ivory / Engineering Navy / Muted Copper theme.
 */
export default function TsquaredSimulator() {
  const chartSvgRef = useRef<SVGSVGElement | null>(null);

  const [growthClass, setGrowthClass] = useState<GrowthPresetId>("fast");
  const [customAlphaInput, setCustomAlphaInput] = useState<string>("0.025");
  const [maxHrrInput, setMaxHrrInput] = useState<string>("4000");
  const [endTimeInput, setEndTimeInput] = useState<string>("600");
  const [fireAreaInput, setFireAreaInput] = useState<string>("10");
  const [rampStep, setRampStep] = useState<number>(10);
  const [currentTime, setCurrentTime] = useState<number>(180);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<
    "copy" | "fds" | "csv" | "png" | null
  >(null);

  const parsedCustomAlpha = Number(customAlphaInput);
  const customAlpha = clampPositive(parsedCustomAlpha, 0.0005, 1.5, 0.025);
  const maxHrr = clampPositive(Number(maxHrrInput), 50, 50000, 4000);
  const endTime = clampPositive(Number(endTimeInput), 30, 3600, 600);
  const fireArea = clampPositive(Number(fireAreaInput), 0.25, 1000, 10);

  const presetMeta = getPresetMeta(growthClass, customAlpha);
  const alpha = presetMeta.alpha;
  const timeToMax = computeTimeToMax(maxHrr, alpha);
  const clampedTime = Math.min(Math.max(currentTime, 0), endTime);
  const currentHrr = computeHrrAtTime(clampedTime, alpha, maxHrr);
  const peakHrrpua = maxHrr / fireArea;
  const steadyDuration = Math.max(endTime - timeToMax, 0);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTs = performance.now();
    const speedMultiplier = Math.max(endTime / 12, 16);

    const tick = (now: number) => {
      const dtSec = (now - lastTs) / 1000;
      lastTs = now;

      setCurrentTime((prev) => {
        const next = prev + dtSec * speedMultiplier;
        if (next >= endTime) {
          setIsPlaying(false);
          return endTime;
        }
        return next;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, endTime]);

  const fdsText = useMemo(
    () =>
      buildFdsRampText({
        alpha,
        growthLabel: presetMeta.label,
        maxHrrKw: maxHrr,
        endTimeSec: endTime,
        stepSec: rampStep,
        fireAreaSqm: fireArea,
      }),
    [alpha, presetMeta.label, maxHrr, endTime, rampStep, fireArea]
  );

  const applyScenario = (sc: (typeof QUICK_SCENARIOS)[number]) => {
    setIsPlaying(false);
    setGrowthClass(sc.preset);
    setMaxHrrInput(String(sc.maxHrr));
    setEndTimeInput(String(sc.endTime));
    setFireAreaInput(String(sc.fireArea));
    const meta = getPresetMeta(sc.preset, customAlpha);
    setCurrentTime(
      Math.min(
        Math.round(computeTimeToMax(sc.maxHrr, meta.alpha) * 0.7),
        sc.endTime
      )
    );
  };

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyFds = async () => {
    try {
      await navigator.clipboard.writeText(fdsText);
      setFeedback("copy");
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleDownloadFds = () => {
    triggerDownload(
      fdsText,
      `fds-ramp-${presetMeta.label.toLowerCase()}.fds`,
      "text/plain;charset=utf-8;"
    );
    setFeedback("fds");
  };

  const handleDownloadCsv = () => {
    const csv = buildCsvContent({
      alpha,
      maxHrrKw: maxHrr,
      endTimeSec: endTime,
      stepSec: rampStep,
      fireAreaSqm: fireArea,
    });
    triggerDownload(
      csv,
      `t2-fire-growth-${presetMeta.label.toLowerCase()}.csv`,
      "text/csv;charset=utf-8;"
    );
    setFeedback("csv");
  };

  const handleExportPng = () => {
    const svg = chartSvgRef.current;
    if (!svg) return;

    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", "1520");
    clone.setAttribute("height", "700");

    const svgData = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);
    const img = new window.Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 840;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        return;
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#172B3A";
      ctx.font = "700 26px sans-serif";
      ctx.fillText(
        `Bharat CFD Solutions — T² Design Fire (${presetMeta.label})`,
        48,
        52
      );
      ctx.fillStyle = "#475A66";
      ctx.font = "500 17px monospace";
      ctx.fillText(
        `Q(t) = alpha * t^2 | alpha = ${alpha.toFixed(5)} kW/s^2 | Peak = ${maxHrr.toLocaleString()} kW | Duration = ${endTime} s`,
        48,
        84
      );
      ctx.drawImage(img, 40, 108, 1520, 700);

      canvas.toBlob((pngBlob) => {
        URL.revokeObjectURL(url);
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `t2-hrr-curve-${presetMeta.label.toLowerCase()}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(pngUrl);
        setFeedback("png");
      }, "image/png");
    };

    img.src = url;
  };

  // Multi-curve comparison coordinates
  const comparePw = COMPARE_W - COMPARE_PAD.left - COMPARE_PAD.right;
  const comparePh = COMPARE_H - COMPARE_PAD.top - COMPARE_PAD.bottom;
  const compareYMax = Math.max(maxHrr * 1.12, 500);
  const cxFor = (t: number) =>
    COMPARE_PAD.left + (Math.min(Math.max(t, 0), endTime) / endTime) * comparePw;
  const cyFor = (q: number) =>
    COMPARE_PAD.top +
    comparePh -
    (Math.min(Math.max(q, 0), compareYMax) / compareYMax) * comparePh;

  const buildComparePath = (a: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * endTime;
      const q = computeHrrAtTime(t, a, maxHrr);
      pts.push(
        `${i === 0 ? "M" : "L"} ${cxFor(t).toFixed(1)},${cyFor(q).toFixed(1)}`
      );
    }
    return pts.join(" ");
  };

  return (
    <div className="bg-[#F5F4F0] text-[#172B3A]">
      {/* Band 1: Clean Editorial Page Header */}
      <section className="border-b border-[#172B3A]/12 bg-[#F5F4F0] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                  Engineering Tool · NFPA 92 / SFPE Design Fire
                </p>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]">
                T² Fire Growth <span className="text-[#924B27]">Calculator.</span>
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-[#475A66]">
                Model how heat release rate develops over time (
                <span className="font-mono font-semibold text-[#172B3A]">
                  Q(t) = αt²
                </span>
                ), test growth speeds interactively, and export ready-to-paste
                NIST FDS <code className="font-mono text-sm">RAMP_Q</code> or CSV
                tables.
              </p>
            </div>

            {/* Quick Scenario Pills */}
            <div className="flex flex-wrap items-center gap-2 lg:max-w-md lg:justify-end">
              <span className="w-full font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase lg:text-right">
                Quick Reference Scenarios
              </span>
              {QUICK_SCENARIOS.map((sc) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => applyScenario(sc)}
                  className="border border-[#172B3A]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#924B27] hover:text-[#924B27]"
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Clean Unified Engineering Workbench */}
      <section className="border-b border-[#172B3A]/12 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column (4 cols): Simple 2-Step Configuration */}
            <div className="border border-[#172B3A]/14 bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-4">
              {/* Step 1: Fire Growth Class */}
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                  Step 01 · Growth Speed (α)
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {GROWTH_PRESETS.map((preset) => {
                    const active = growthClass === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setGrowthClass(preset.id)}
                        aria-pressed={active}
                        className={cn(
                          "border p-3 text-left transition-colors",
                          active
                            ? "border-[#172B3A] border-l-[3px] border-l-[#A25832] bg-[#172B3A] text-white"
                            : "border-[#172B3A]/14 bg-white text-[#172B3A] hover:border-[#924B27]"
                        )}
                      >
                        <span className="block font-mono text-[10px] font-bold tracking-[0.12em] uppercase">
                          {preset.label}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block font-mono text-sm font-bold",
                            active ? "text-[#E39C74]" : "text-[#924B27]"
                          )}
                        >
                          {preset.alpha}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-[10.5px]",
                            active ? "text-[#CBD5DD]" : "text-[#475A66]"
                          )}
                        >
                          ~{preset.timeTo1055}s to 1 MW
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Alpha Option */}
                <div
                  onClick={() => setGrowthClass("custom")}
                  className={cn(
                    "mt-2.5 flex cursor-pointer items-center justify-between gap-3 border px-3 py-2.5 transition-colors",
                    growthClass === "custom"
                      ? "border-[#172B3A] border-l-[3px] border-l-[#A25832] bg-[#172B3A] text-white"
                      : "border-[#172B3A]/14 bg-white text-[#172B3A] hover:border-[#924B27]"
                  )}
                >
                  <div>
                    <span className="block font-mono text-[10px] font-bold tracking-[0.12em] uppercase">
                      Custom α
                    </span>
                    <span
                      className={cn(
                        "text-[10.5px]",
                        growthClass === "custom"
                          ? "text-[#CBD5DD]"
                          : "text-[#475A66]"
                      )}
                    >
                      kW/s²
                    </span>
                  </div>
                  <input
                    type="number"
                    aria-label="Custom fire growth coefficient in kW per second squared"
                    step="0.001"
                    min="0.0005"
                    max="1.5"
                    value={customAlphaInput}
                    onFocus={() => setGrowthClass("custom")}
                    onChange={(e) => {
                      setGrowthClass("custom");
                      setCustomAlphaInput(e.target.value);
                    }}
                    onBlur={() => setCustomAlphaInput(String(customAlpha))}
                    className="w-24 border border-[#172B3A]/20 bg-white px-2.5 py-1 text-right font-mono text-xs font-bold text-[#172B3A] focus:border-[#A25832] focus:outline-none"
                  />
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#475A66]">
                  <strong className="text-[#172B3A]">{presetMeta.label}:</strong>{" "}
                  {presetMeta.typicalUse}.
                </p>
              </div>

              {/* Step 2: Peak Size, Duration, Area */}
              <div className="mt-6 space-y-5 border-t border-[#172B3A]/12 pt-5">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                  Step 02 · Design Fire Limits
                </p>

                {/* Peak HRR */}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="bcfd-max-hrr"
                      className="font-semibold text-[#172B3A]"
                    >
                      Peak Heat Release (Q_max)
                    </label>
                    <span className="font-mono font-bold text-[#924B27]">
                      {(maxHrr / 1000).toFixed(2)} MW
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      type="range"
                      aria-label="Peak heat release rate slider"
                      min={250}
                      max={25000}
                      step={250}
                      value={Math.min(maxHrr, 25000)}
                      onChange={(e) => setMaxHrrInput(e.target.value)}
                      className="h-1.5 flex-1 cursor-pointer accent-[#A25832]"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        id="bcfd-max-hrr"
                        type="number"
                        min={50}
                        max={50000}
                        step={100}
                        value={maxHrrInput}
                        onChange={(e) => setMaxHrrInput(e.target.value)}
                        onBlur={() => setMaxHrrInput(String(maxHrr))}
                        className="w-20 border border-[#172B3A]/20 bg-white px-2 py-1 text-right font-mono text-xs font-bold text-[#172B3A] focus:border-[#A25832] focus:outline-none"
                      />
                      <span className="font-mono text-[11px] text-[#475A66]">
                        kW
                      </span>
                    </div>
                  </div>
                </div>

                {/* Simulation Duration */}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="bcfd-end-time"
                      className="font-semibold text-[#172B3A]"
                    >
                      Duration (End Time)
                    </label>
                    <span className="font-mono font-bold text-[#172B3A]">
                      {(endTime / 60).toFixed(1)} min
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      type="range"
                      aria-label="Simulation duration slider"
                      min={60}
                      max={1800}
                      step={30}
                      value={Math.min(endTime, 1800)}
                      onChange={(e) => setEndTimeInput(e.target.value)}
                      className="h-1.5 flex-1 cursor-pointer accent-[#172B3A]"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        id="bcfd-end-time"
                        type="number"
                        min={30}
                        max={3600}
                        step={30}
                        value={endTimeInput}
                        onChange={(e) => setEndTimeInput(e.target.value)}
                        onBlur={() => setEndTimeInput(String(endTime))}
                        className="w-20 border border-[#172B3A]/20 bg-white px-2 py-1 text-right font-mono text-xs font-bold text-[#172B3A] focus:border-[#A25832] focus:outline-none"
                      />
                      <span className="font-mono text-[11px] text-[#475A66]">
                        s
                      </span>
                    </div>
                  </div>
                </div>

                {/* Burner Area */}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="bcfd-fire-area"
                      className="font-semibold text-[#172B3A]"
                    >
                      Burner Area (for HRRPUA)
                    </label>
                    <span className="font-mono font-bold text-[#924B27]">
                      {peakHrrpua.toFixed(0)} kW/m²
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      type="range"
                      aria-label="Burner footprint area slider"
                      min={1}
                      max={50}
                      step={0.5}
                      value={Math.min(fireArea, 50)}
                      onChange={(e) => setFireAreaInput(e.target.value)}
                      className="h-1.5 flex-1 cursor-pointer accent-[#172B3A]"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        id="bcfd-fire-area"
                        type="number"
                        min={0.25}
                        max={1000}
                        step={0.5}
                        value={fireAreaInput}
                        onChange={(e) => setFireAreaInput(e.target.value)}
                        onBlur={() => setFireAreaInput(String(fireArea))}
                        className="w-20 border border-[#172B3A]/20 bg-white px-2 py-1 text-right font-mono text-xs font-bold text-[#172B3A] focus:border-[#A25832] focus:outline-none"
                      />
                      <span className="font-mono text-[11px] text-[#475A66]">
                        m²
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (8 cols): Interactive Graph + Attached Timeline + Key Metrics */}
            <div className="space-y-6 lg:col-span-8">
              <div className="border border-[#172B3A]/14 bg-white p-5 sm:p-6">
                <HrrChartPanel
                  alpha={alpha}
                  growthLabel={presetMeta.label}
                  maxHrr={maxHrr}
                  endTime={endTime}
                  fireArea={fireArea}
                  timeToMax={timeToMax}
                  currentTime={clampedTime}
                  onTimeChange={(t) => {
                    setIsPlaying(false);
                    setCurrentTime(t);
                  }}
                  chartSvgRef={chartSvgRef}
                />

                {/* Attached Timeline Control Bar */}
                <div className="mt-5 border-t border-[#172B3A]/12 bg-[#FAF9F6] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!isPlaying && clampedTime >= endTime - 0.5) {
                            setCurrentTime(0);
                          }
                          setIsPlaying((p) => !p);
                        }}
                        className="inline-flex items-center gap-1.5 bg-[#172B3A] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0F1F2B]"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5 text-[#E39C74]" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 text-[#E39C74]" />
                            Play Growth
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setCurrentTime(0);
                        }}
                        className="inline-flex items-center gap-1.5 border border-[#172B3A]/20 bg-white px-3 py-2 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    </div>

                    <div className="font-mono text-xs text-[#475A66]">
                      Time:{" "}
                      <strong className="text-[#172B3A]">
                        {clampedTime.toFixed(1)} s
                      </strong>{" "}
                      / {endTime.toFixed(0)} s
                      {timeToMax < endTime && (
                        <>
                          {" "}
                          ·{" "}
                          <button
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setCurrentTime(Number(timeToMax.toFixed(1)));
                            }}
                            className="font-semibold text-[#924B27] underline-offset-2 hover:underline"
                          >
                            Peak at {timeToMax.toFixed(1)}s
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <input
                    type="range"
                    aria-label="Scrub elapsed fire time"
                    min={0}
                    max={endTime}
                    step={1}
                    value={clampedTime}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setCurrentTime(Number(e.target.value));
                    }}
                    className="mt-3 h-1.5 w-full cursor-pointer accent-[#A25832]"
                  />
                </div>
              </div>

              {/* Crisp 4-Column Architectural Summary Cells */}
              <div className="grid grid-cols-2 border border-[#172B3A]/14 bg-[#FAF9F6] sm:grid-cols-4">
                <div className="border-b border-r border-[#172B3A]/12 p-4 sm:border-b-0">
                  <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                    Peak HRR
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-[#172B3A]">
                    {maxHrr.toLocaleString()} kW
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475A66]">
                    {(maxHrr / 1000).toFixed(2)} MW
                  </p>
                </div>

                <div className="border-b border-[#172B3A]/12 p-4 sm:border-b-0 sm:border-r">
                  <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                    Time to Peak
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-[#172B3A]">
                    {timeToMax.toFixed(1)} s
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475A66]">
                    {steadyDuration > 0
                      ? `+${steadyDuration.toFixed(0)}s plateau`
                      : "Full window growth"}
                  </p>
                </div>

                <div className="border-r border-[#172B3A]/12 p-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                    HRR at {clampedTime.toFixed(0)}s
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-[#924B27]">
                    {currentHrr.toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}{" "}
                    kW
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475A66]">
                    {((currentHrr / maxHrr) * 100).toFixed(0)}% of peak
                  </p>
                </div>

                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                    Peak HRRPUA
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-[#172B3A]">
                    {peakHrrpua.toFixed(1)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475A66]">
                    kW/m² ({fireArea} m²)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Comparison & FDS / CSV Export */}
      <section className="bg-[#ECEAE3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left (5 cols): Growth Speed Comparison */}
            <div className="border border-[#172B3A]/14 bg-white p-6 lg:col-span-5">
              <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                Comparison at {maxHrr.toLocaleString()} kW
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#172B3A]">
                How Growth Rates Compare
              </h2>

              <svg
                viewBox={`0 0 ${COMPARE_W} ${COMPARE_H}`}
                className="mt-4 w-full overflow-visible"
                aria-label="Comparison chart of Slow, Medium, Fast, and Ultrafast fire growth curves"
              >
                <rect
                  x={COMPARE_PAD.left}
                  y={COMPARE_PAD.top}
                  width={comparePw}
                  height={comparePh}
                  fill="#FAF9F6"
                />
                {[0, 0.5, 1].map((f, idx) => (
                  <g key={`c-y-${idx}`}>
                    <line
                      x1={COMPARE_PAD.left}
                      y1={cyFor(f * maxHrr)}
                      x2={COMPARE_PAD.left + comparePw}
                      y2={cyFor(f * maxHrr)}
                      stroke="#172B3A"
                      strokeOpacity={idx === 0 ? 0.25 : 0.1}
                    />
                    <text
                      x={COMPARE_PAD.left - 8}
                      y={cyFor(f * maxHrr) + 3.5}
                      textAnchor="end"
                      fill="#475A66"
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      {f * maxHrr >= 1000
                        ? `${((f * maxHrr) / 1000).toFixed(1)}MW`
                        : Math.round(f * maxHrr)}
                    </text>
                  </g>
                ))}
                {GROWTH_PRESETS.map((p) => (
                  <path
                    key={p.id}
                    d={buildComparePath(p.alpha)}
                    fill="none"
                    stroke={p.color}
                    strokeWidth={growthClass === p.id ? 2.6 : 1.5}
                    strokeOpacity={growthClass === p.id ? 1 : 0.65}
                  />
                ))}
              </svg>

              <div className="mt-4 divide-y divide-[#172B3A]/10 border-t border-[#172B3A]/10 text-xs">
                {GROWTH_PRESETS.map((p) => {
                  const tReach = computeTimeToMax(maxHrr, p.alpha);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="flex items-center gap-2 font-mono font-bold text-[#172B3A]">
                        <span
                          className="inline-block h-2.5 w-2.5"
                          style={{ backgroundColor: p.color }}
                        />
                        {p.label}
                      </span>
                      <span className="font-mono text-[#475A66]">
                        α = {p.alpha} ·{" "}
                        <strong className="text-[#172B3A]">
                          {tReach.toFixed(1)}s to peak
                        </strong>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right (7 cols): NIST FDS RAMP_Q & Exports */}
            <div className="flex flex-col justify-between border border-[#172B3A] bg-[#0F1F2B] p-6 text-white lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
                      NIST FDS &amp; Data Export
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-white">
                      Generated FDS <code className="font-mono">RAMP_Q</code>{" "}
                      Input
                    </h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="mr-1 font-mono text-[10px] text-[#BAC8D3] uppercase">
                      Step:
                    </span>
                    {[5, 10, 15, 30].map((step) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setRampStep(step)}
                        className={cn(
                          "border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors",
                          rampStep === step
                            ? "border-[#E39C74] bg-[#A25832] text-white"
                            : "border-white/20 bg-[#172B3A] text-[#CBD5DD] hover:border-white/50"
                        )}
                      >
                        {step}s
                      </button>
                    ))}
                  </div>
                </div>

                <pre className="mt-4 max-h-60 overflow-auto border border-white/10 bg-[#0B1720] p-4 font-mono text-[11.5px] leading-relaxed text-[#DCE4EA]">
                  <code>{fdsText}</code>
                </pre>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyFds}
                  className="inline-flex items-center gap-2 bg-[#A25832] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8E4B29]"
                >
                  {feedback === "copy" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied FDS
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy FDS Text
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadFds}
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#172B3A] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#E39C74]"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-[#E39C74]" />
                  {feedback === "fds" ? "Downloaded .FDS" : "Download .FDS"}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#172B3A] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#E39C74]"
                >
                  <Download className="h-3.5 w-3.5 text-[#E39C74]" />
                  {feedback === "csv" ? "Downloaded .CSV" : "Download .CSV"}
                </button>

                <button
                  type="button"
                  onClick={handleExportPng}
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#172B3A] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#E39C74]"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-[#E39C74]" />
                  {feedback === "png" ? "Saved .PNG" : "Export Graph .PNG"}
                </button>
              </div>
            </div>
          </div>

          {/* Concise Disclaimer & CTA Strip */}
          <div className="mt-8 flex flex-col justify-between gap-6 border border-[#172B3A]/14 bg-white p-6 md:flex-row md:items-center">
            <p className="max-w-3xl text-xs leading-relaxed text-[#475A66]">
              <strong className="text-[#172B3A]">Engineering Note:</strong>{" "}
              Calculations follow standard NFPA 92 / SFPE t-squared growth curves{" "}
              <span className="font-mono">Q(t) = αt²</span> for preliminary
              sizing. Final project design fires (sprinkler capping, soot yield,
              radiation &amp; 3D smoke control) should be verified in full FDS
              modelling.
            </p>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "navy",
                size: "md",
                className: "group shrink-0",
              })}
            >
              Discuss FDS Project
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
