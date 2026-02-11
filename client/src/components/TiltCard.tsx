import * as React from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = React.PropsWithChildren<{
  className?: string;
  glare?: boolean;
  "data-testid"?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
}>;

export function TiltCard({
  className,
  children,
  glare = true,
  "data-testid": testId,
  onClick,
  role,
  tabIndex,
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    const rotateY = (px - 0.5) * 10;
    const rotateX = -(py - 0.5) * 10;

    el.style.transform = `translateY(-2px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    if (glare) {
      el.style.setProperty("--glare-x", `${px * 100}%`);
      el.style.setProperty("--glare-y", `${py * 100}%`);
    }
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(0px) rotateX(0deg) rotateY(0deg)";
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  }

  return (
    <div className="perspective-1200">
      <div
        ref={ref}
        data-testid={testId}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role={role}
        tabIndex={tabIndex}
        className={cn(
          "relative rounded-3xl glass grain-overlay overflow-hidden",
          "transition-transform duration-300 ease-out",
          "will-change-transform",
          onClick ? "cursor-pointer" : "",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
          className,
        )}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {glare ? (
          <div
            className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(600px 220px at var(--glare-x, 50%) var(--glare-y, 30%), hsl(var(--primary) / 0.25), transparent 60%)",
            }}
          />
        ) : null}
        {children}
      </div>
    </div>
  );
}
