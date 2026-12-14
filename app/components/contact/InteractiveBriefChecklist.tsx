"use client";

import { useState } from "react";
import { Check, Compass, FileText, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

const briefChecklist = [
  {
    icon: FileText,
    title: "Architectural Geometry / CAD Plans",
    detail: "Floor layouts, section heights, façade openings & atrium geometry.",
  },
  {
    icon: Flame,
    title: "Fire or HVAC Design Basis",
    detail: "Design fire scenarios, vent/jet-fan schedules or thermal targets.",
  },
  {
    icon: Compass,
    title: "Applicable Standards & Review Notes",
    detail: "NBC India, NFPA 92, ASHRAE or authority review criteria.",
  },
];

/**
 * Interactive scoping prep checklist for the Contact page brief guide.
 */
export default function InteractiveBriefChecklist() {
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);

  const toggleItem = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const completedCount = checked.filter(Boolean).length;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-[10px] font-mono tracking-[0.12em] text-[#BAC8D3] uppercase">
        <span>Click items to check off before sending</span>
        <span className="text-[#E39C74]">
          {completedCount} / {briefChecklist.length} Ready
        </span>
      </div>

      <ul className="space-y-3">
        {briefChecklist.map((item, idx) => {
          const Icon = item.icon;
          const isChecked = checked[idx];

          return (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-pressed={isChecked}
                className={cn(
                  "group flex w-full items-start gap-3 border p-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E39C74]",
                  isChecked
                    ? "border-[#E39C74]/50 bg-[#1B3347]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border transition-all duration-200",
                    isChecked
                      ? "border-[#E39C74] bg-[#A25832] text-white"
                      : "border-white/15 bg-[#1D3549] text-[#E39C74] group-hover:border-[#E39C74]/60"
                  )}
                >
                  {isChecked ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-xs font-semibold transition-colors",
                      isChecked ? "text-[#E39C74]" : "text-white"
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#BAC8D3]">
                    {item.detail}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
