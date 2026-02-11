import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";

type SectionProps = React.PropsWithChildren<{
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  contentClassName?: string;
  rightSlot?: React.ReactNode;
  "data-testid"?: string;
}>;

export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  contentClassName,
  rightSlot,
  children,
  "data-testid": testId,
}: SectionProps) {
  const reduce = useReducedMotion();
  return (
    <section
      id={id}
      data-testid={testId}
      className={cn(
        "relative py-16 sm:py-20 md:py-24 lg:py-28",
        className,
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {eyebrow ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/35 px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_0_6px_hsl(var(--primary)/0.12)]" />
                  <span>{eyebrow}</span>
                </div>
              ) : null}

              <h2
                className={cn(
                  "mt-4 text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-foreground",
                )}
              >
                {title}
              </h2>
              {description ? (
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  {description}
                </p>
              ) : null}
            </motion.div>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">{rightSlot}</div>
        </div>

        <div className={cn("mt-10 sm:mt-12", contentClassName)}>{children}</div>
      </div>
    </section>
  );
}
