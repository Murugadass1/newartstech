import * as React from "react";
import { cn } from "@/lib/utils";

type GlowButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function GlowButton({
  className,
  variant = "primary",
  size = "md",
  ...props
}: GlowButtonProps) {
  const sizes =
    size === "sm"
      ? "px-4 py-2 text-sm rounded-xl"
      : size === "lg"
        ? "px-7 py-3.5 text-base rounded-2xl"
        : "px-5 py-2.5 text-sm md:text-base rounded-2xl";

  const variants: Record<string, string> = {
    primary:
      "bg-gradient-to-r from-primary/95 via-primary/80 to-accent/85 text-primary-foreground shadow-glow border border-white/10 hover:shadow-xl hover:shadow-primary/25",
    secondary:
      "bg-card/55 text-foreground border border-border/70 hover:border-border hover:bg-card/70 shadow-lg shadow-black/20",
    ghost:
      "bg-transparent text-foreground border border-border/50 hover:border-border hover:bg-card/30",
  };

  return (
    <button
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 font-semibold tracking-tight",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5 active:translate-y-0",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
        "btn-tilt",
        sizes,
        variants[variant],
        className,
      )}
    >
      <span className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(60%_120%_at_50%_0%,hsl(var(--primary)/0.35),transparent_55%)]" />
      <span className="relative z-10">{props.children}</span>
    </button>
  );
}
