"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyBadgeProps {
  value: string;
  label: string;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Compact one-click copy pill with transient check feedback.
 */
export default function CopyBadge({
  value,
  label,
  variant = "dark",
  className,
}: CopyBadgeProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail silently.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A25832]",
        variant === "dark"
          ? copied
            ? "border-emerald-400/50 bg-emerald-950/60 text-emerald-200"
            : "border-white/15 bg-[#10202C] text-[#BAC8D3] hover:border-[#E39C74]/70 hover:text-[#E39C74]"
          : copied
            ? "border-emerald-600/40 bg-emerald-50 text-emerald-800"
            : "border-[#172B3A]/15 bg-white text-[#475A66] hover:border-[#924B27]/60 hover:text-[#924B27]",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
