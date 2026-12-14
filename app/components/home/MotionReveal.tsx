import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export default function MotionReveal({
  children,
  className,
  delay = 0,
}: MotionRevealProps) {
  return (
    <div
      className={cn("bcfd-motion-reveal", className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
