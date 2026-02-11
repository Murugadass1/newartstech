import * as React from "react";
import { useReducedMotion } from "framer-motion";

const FiberCanvas = React.lazy(() => import("./Scenes"));

type LazyCanvasProps = {
  variant: "hero" | "globe" | "devices";
  className?: string;
  "data-testid"?: string;
};

export function LazyCanvas({ variant, className, "data-testid": testId }: LazyCanvasProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div
        data-testid={testId}
        className={className}
        aria-hidden="true"
      />
    );
  }

  return (
    <React.Suspense
      fallback={
        <div
          data-testid={`${testId ?? "three"}-fallback`}
          className={className}
        />
      }
    >
      <FiberCanvas variant={variant} className={className} data-testid={testId} />
    </React.Suspense>
  );
}
