export type GrowthPresetId =
  | "slow"
  | "medium"
  | "fast"
  | "ultrafast"
  | "custom";

export interface GrowthPreset {
  id: Exclude<GrowthPresetId, "custom">;
  label: string;
  alpha: number;
  timeTo1055: number;
  color: string;
  tintBg: string;
  borderColor: string;
  typicalUse: string;
  behaviourNote: string;
}

export const GROWTH_PRESETS: GrowthPreset[] = [
  {
    id: "slow",
    label: "SLOW",
    alpha: 0.00293,
    timeTo1055: 600,
    color: "#475A66",
    tintBg: "#F5F4F0",
    borderColor: "#CBD5DD",
    typicalUse: "Sparse low-combustibility storage & lightly furnished spaces",
    behaviourNote: "Gradual thermal buildup (~600 s to 1,055 kW); extended egress margin.",
  },
  {
    id: "medium",
    label: "MEDIUM",
    alpha: 0.01172,
    timeTo1055: 300,
    color: "#172B3A",
    tintBg: "#F5F4F0",
    borderColor: "#94A3B8",
    typicalUse: "General commercial offices, solid wood & residential spaces",
    behaviourNote: "Moderate growth (~300 s to 1,055 kW); common baseline for commercial codes.",
  },
  {
    id: "fast",
    label: "FAST",
    alpha: 0.0469,
    timeTo1055: 150,
    color: "#A25832",
    tintBg: "#FAF9F6",
    borderColor: "#E39C74",
    typicalUse: "Retail spaces, luggage, passenger vehicles & stacked pallets",
    behaviourNote: "Rapid plume rise (~150 s to 1,055 kW); high early smoke production.",
  },
  {
    id: "ultrafast",
    label: "ULTRAFAST",
    alpha: 0.1876,
    timeTo1055: 75,
    color: "#9A3412",
    tintBg: "#FAF9F6",
    borderColor: "#C2410C",
    typicalUse: "High-rack plastic storage, foam & flammable liquids",
    behaviourNote: "Severe acceleration (~75 s to 1,055 kW); demands fast detection & extraction.",
  },
];

export const CUSTOM_COLOR = "#293B46";

export interface FirePoint {
  time: number;
  hrr: number;
  fraction: number;
  hrrpua: number;
  phase: "Incipient" | "T² Growth" | "Steady Peak";
}

export function getPresetMeta(id: GrowthPresetId, customAlpha: number) {
  if (id === "custom") {
    const safeAlpha = clampPositive(customAlpha, 0.0001, 2.0, 0.025);
    return {
      id: "custom" as const,
      label: "CUSTOM",
      alpha: safeAlpha,
      timeTo1055: Math.sqrt(1055 / safeAlpha),
      color: CUSTOM_COLOR,
      tintBg: "#F5F3FF",
      borderColor: "#DDD6FE",
      typicalUse: "Project-specific HRR test curve or non-standard fuel geometry",
      behaviourNote: "User-defined fire growth coefficient from QDR or calorimeter test data.",
    };
  }
  return (
    GROWTH_PRESETS.find((item) => item.id === id) ?? GROWTH_PRESETS[2]
  );
}

export function clampPositive(
  val: number,
  min: number,
  max: number,
  fallback: number
): number {
  if (!Number.isFinite(val)) return fallback;
  return Math.min(Math.max(val, min), max);
}

/**
 * Computes time (seconds) required for Q(t) = alpha * t^2 to reach peak HRR.
 */
export function computeTimeToMax(maxHrrKw: number, alpha: number): number {
  if (maxHrrKw <= 0 || alpha <= 0) return 0;
  return Math.sqrt(maxHrrKw / alpha);
}

/**
 * Instantaneous HRR (kW) capped at peak design HRR.
 */
export function computeHrrAtTime(
  timeSec: number,
  alpha: number,
  maxHrrKw: number
): number {
  if (timeSec <= 0 || alpha <= 0 || maxHrrKw <= 0) return 0;
  return Math.min(alpha * timeSec * timeSec, maxHrrKw);
}

/**
 * Generates discrete HRR time-series points including exact t=0, t_max, and t_end.
 */
export function buildFireSeries({
  alpha,
  maxHrrKw,
  endTimeSec,
  stepSec,
  fireAreaSqm,
}: {
  alpha: number;
  maxHrrKw: number;
  endTimeSec: number;
  stepSec: number;
  fireAreaSqm: number;
}): FirePoint[] {
  const safeStep = clampPositive(stepSec, 1, 120, 10);
  const safeEnd = clampPositive(endTimeSec, 10, 3600, 300);
  const safeArea = clampPositive(fireAreaSqm, 0.25, 1000, 4);
  const tMax = computeTimeToMax(maxHrrKw, alpha);

  const times = new Set<number>([0, safeEnd]);
  for (let t = safeStep; t < safeEnd; t += safeStep) {
    times.add(Number(t.toFixed(2)));
  }
  if (tMax > 0 && tMax < safeEnd) {
    times.add(Number(tMax.toFixed(2)));
  }

  return Array.from(times)
    .sort((a, b) => a - b)
    .map((time) => {
      const hrr = computeHrrAtTime(time, alpha, maxHrrKw);
      const fraction = maxHrrKw > 0 ? Math.min(hrr / maxHrrKw, 1) : 0;
      const phase: FirePoint["phase"] =
        time === 0
          ? "Incipient"
          : tMax > 0 && time >= Number(tMax.toFixed(2))
            ? "Steady Peak"
            : "T² Growth";

      return {
        time,
        hrr: Number(hrr.toFixed(2)),
        fraction: Number(fraction.toFixed(4)),
        hrrpua: Number((hrr / safeArea).toFixed(2)),
        phase,
      };
    });
}

/**
 * Formats NIST FDS &SURF + &RAMP input lines matching exact calculator parameters.
 */
export function buildFdsRampText({
  alpha,
  growthLabel,
  maxHrrKw,
  endTimeSec,
  stepSec,
  fireAreaSqm,
}: {
  alpha: number;
  growthLabel: string;
  maxHrrKw: number;
  endTimeSec: number;
  stepSec: number;
  fireAreaSqm: number;
}): string {
  const safeArea = clampPositive(fireAreaSqm, 0.25, 1000, 4);
  const peakHrrpua = maxHrrKw / safeArea;
  const tMax = computeTimeToMax(maxHrrKw, alpha);
  const series = buildFireSeries({
    alpha,
    maxHrrKw,
    endTimeSec,
    stepSec,
    fireAreaSqm: safeArea,
  });

  const header = [
    `! ------------------------------------------------------------`,
    `! Bharat CFD Solutions — T-Squared Design Fire RAMP_Q Output`,
    `! Growth Class : ${growthLabel} (alpha = ${alpha.toFixed(5)} kW/s^2)`,
    `! Peak HRR     : ${maxHrrKw.toFixed(1)} kW (${(maxHrrKw / 1000).toFixed(2)} MW)`,
    `! Time to Peak : ${tMax.toFixed(1)} s | End Time: ${endTimeSec.toFixed(0)} s`,
    `! Burner Area  : ${safeArea.toFixed(2)} m^2 | Peak HRRPUA: ${peakHrrpua.toFixed(2)} kW/m^2`,
    `! ------------------------------------------------------------`,
    `&SURF ID='FIRE_BURNER',`,
    `      HRRPUA=${peakHrrpua.toFixed(2)},`,
    `      RAMP_Q='FIRE_RAMP',`,
    `      COLOR='RED' /`,
    ``,
  ];

  const rampLines = series.map(
    (pt) =>
      `&RAMP ID='FIRE_RAMP', T=${pt.time.toFixed(1).padStart(6, " ")}, F=${pt.fraction.toFixed(4)} /`
  );

  return [...header, ...rampLines].join("\n");
}

/**
 * Formats downloadable CSV content matching exact calculator curves and HRRPUA.
 */
export function buildCsvContent({
  alpha,
  maxHrrKw,
  endTimeSec,
  stepSec,
  fireAreaSqm,
}: {
  alpha: number;
  maxHrrKw: number;
  endTimeSec: number;
  stepSec: number;
  fireAreaSqm: number;
}): string {
  const series = buildFireSeries({
    alpha,
    maxHrrKw,
    endTimeSec,
    stepSec,
    fireAreaSqm,
  });

  const rows = [
    "Time_s,HRR_kW,HRR_MW,FDS_Fraction_F,HRRPUA_kWm2,Growth_Alpha_kWs2,Phase",
    ...series.map((pt) =>
      [
        pt.time.toFixed(2),
        pt.hrr.toFixed(2),
        (pt.hrr / 1000).toFixed(4),
        pt.fraction.toFixed(4),
        pt.hrrpua.toFixed(2),
        alpha.toFixed(5),
        pt.phase,
      ].join(",")
    ),
  ];

  return rows.join("\n");
}

export function formatTimeDisplay(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0.0 s";
  if (seconds < 60) return `${seconds.toFixed(1)} s`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds - mins * 60;
  return `${seconds.toFixed(1)} s (${mins}m ${rem.toFixed(0)}s)`;
}
