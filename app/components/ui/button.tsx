import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "copper" | "navy" | "outline-light" | "outline-dark" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function buttonClasses({
  variant = "copper",
  size = "md",
  className,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-semibold tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A25832] disabled:pointer-events-none disabled:opacity-50",
    variant === "copper" &&
      "bg-[#A25832] text-white hover:bg-[#8E4B29] border border-transparent",
    variant === "navy" &&
      "bg-[#172B3A] text-white hover:bg-[#0F1F2B] border border-transparent",
    variant === "outline-light" &&
      "border border-white/35 bg-transparent text-white hover:border-white/75 hover:bg-white/5",
    variant === "outline-dark" &&
      "border border-[#172B3A]/25 bg-transparent text-[#172B3A] hover:border-[#172B3A] hover:bg-[#172B3A]/5",
    variant === "ghost" &&
      "bg-transparent text-[#172B3A] hover:bg-[#172B3A]/5",
    size === "sm" && "px-4 py-2 text-xs",
    size === "md" && "px-5 py-3 text-[13px]",
    size === "lg" && "px-6 py-3.5 text-sm",
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "copper", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  )
);
Button.displayName = "Button";
