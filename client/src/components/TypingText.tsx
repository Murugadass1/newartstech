import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type TypingTextProps = {
  phrases: string[];
  className?: string;
  cursorClassName?: string;
  speedMs?: number;
  pauseMs?: number;
  deleteMs?: number;
  "data-testid"?: string;
};

export function TypingText({
  phrases,
  className,
  cursorClassName,
  speedMs = 26,
  pauseMs = 1200,
  deleteMs = 14,
  "data-testid": testId,
}: TypingTextProps) {
  const reduce = useReducedMotion();
  const safePhrases = useMemo(() => (phrases.length ? phrases : ["Build. Ship. Scale."]), [phrases]);

  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);
  const [dir, setDir] = useState<"fwd" | "del">("fwd");

  useEffect(() => {
    if (reduce) return;

    const phrase = safePhrases[i % safePhrases.length];

    if (dir === "fwd" && sub === phrase.length) {
      const t = window.setTimeout(() => setDir("del"), pauseMs);
      return () => window.clearTimeout(t);
    }

    if (dir === "del" && sub === 0) {
      setDir("fwd");
      setI((v) => (v + 1) % safePhrases.length);
      return;
    }

    const t = window.setTimeout(
      () => setSub((v) => v + (dir === "fwd" ? 1 : -1)),
      dir === "fwd" ? speedMs : deleteMs,
    );

    return () => window.clearTimeout(t);
  }, [reduce, safePhrases, i, sub, dir, speedMs, pauseMs, deleteMs]);

  const phrase = safePhrases[i % safePhrases.length];
  const text = reduce ? safePhrases[0] : phrase.slice(0, sub);

  return (
    <span className={className} data-testid={testId}>
      {text}
      <motion.span
        aria-hidden="true"
        className={cursorClassName ?? "inline-block w-[0.7ch] ml-0.5 text-primary"}
        animate={reduce ? undefined : { opacity: [0.15, 1, 0.15] }}
        transition={reduce ? undefined : { duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
      >
        |
      </motion.span>
    </span>
  );
}
