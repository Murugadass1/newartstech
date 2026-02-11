import { Link } from "wouter";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { GlowButton } from "@/components/GlowButton";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "framer-motion";

type NavItem = { label: string; href: string; testId: string };

function scrollToHash(hashHref: string) {
  const id = hashHref.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function NavBar() {
  const { theme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const items: NavItem[] = useMemo(
    () => [
      { label: "About", href: "#about", testId: "link-nav-about" },
      { label: "Services", href: "#services", testId: "link-nav-services" },
      { label: "Portfolio", href: "#portfolio", testId: "link-nav-portfolio" },
      { label: "Contact", href: "#contact", testId: "link-nav-contact" },
    ],
    [],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className="fixed top-0 inset-x-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: -10 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "grain-overlay glass rounded-2xl",
            "px-4 sm:px-5 py-3",
            "flex items-center justify-between gap-4",
            scrolled ? "shadow-xl shadow-black/30" : "shadow-lg shadow-black/20",
          )}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 rounded-xl px-2 py-1"
              data-testid="button-nav-home"
            >
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-primary/35 via-card/30 to-accent/30 border border-white/10 shadow-lg shadow-black/30 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_30%_20%,hsl(var(--primary)/0.45),transparent_60%)]" />
                <div className="absolute -bottom-4 -right-4 h-10 w-10 rounded-full bg-accent/25 blur-xl" />
                <div className="absolute top-1.5 left-1.5 h-2 w-2 rounded-full bg-primary shadow-[0_0_0_6px_hsl(var(--primary)/0.12)]" />
              </div>
              <div className="leading-tight text-left">
                <div
                  className="text-sm sm:text-base font-semibold tracking-tight"
                  data-testid="text-nav-brand"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  ARTS Tech
                </div>
                <div className="text-xs text-muted-foreground -mt-0.5">
                  Poonamallee, Chennai
                </div>
              </div>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {items.map((it) => (
              <button
                key={it.href}
                type="button"
                onClick={() => scrollToHash(it.href)}
                data-testid={it.testId}
                className={cn(
                  "px-3 py-2 rounded-xl text-sm font-semibold",
                  "text-muted-foreground hover:text-foreground",
                  "hover:bg-card/40 transition-all duration-300 ease-out",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                )}
              >
                {it.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className={cn(
                "relative h-10 w-10 rounded-xl border border-border/70 bg-card/35",
                "hover:bg-card/55 hover:border-border transition-all duration-300 ease-out",
                "shadow-lg shadow-black/20",
                "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
              )}
              aria-label="Toggle theme"
            >
              <Sun className="h-4.5 w-4.5 text-muted-foreground absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="h-4.5 w-4.5 text-muted-foreground absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>

            <div className="hidden sm:block">
              <GlowButton
                size="sm"
                variant="secondary"
                onClick={() => scrollToHash("#contact")}
                data-testid="button-nav-cta"
              >
                Let’s talk <ArrowUpRight className="h-4 w-4 opacity-80" />
              </GlowButton>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              data-testid="button-nav-mobile"
              className={cn(
                "md:hidden relative h-10 w-10 rounded-xl border border-border/70 bg-card/35",
                "hover:bg-card/55 hover:border-border transition-all duration-300 ease-out",
                "shadow-lg shadow-black/20",
                "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
              )}
              aria-label="Open menu"
            >
              {open ? <X className="h-5 w-5 mx-auto" /> : <Menu className="h-5 w-5 mx-auto" />}
            </button>
          </div>
        </motion.div>

        {/* Mobile sheet */}
        <motion.div
          initial={false}
          animate={open ? "open" : "closed"}
          variants={{
            open: { height: "auto", opacity: 1 },
            closed: { height: 0, opacity: 0 },
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden overflow-hidden"
        >
          <div className="mt-3 glass rounded-2xl p-3">
            <div className="flex flex-col gap-1">
              {items.map((it) => (
                <button
                  key={it.href}
                  type="button"
                  onClick={() => {
                    scrollToHash(it.href);
                    setOpen(false);
                  }}
                  data-testid={`${it.testId}-mobile`}
                  className={cn(
                    "w-full text-left px-3 py-3 rounded-xl text-sm font-semibold",
                    "text-muted-foreground hover:text-foreground hover:bg-card/40",
                    "transition-all duration-300",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                  )}
                >
                  {it.label}
                </button>
              ))}
              <div className="pt-1">
                <Link
                  href="/"
                  className="hidden"
                  data-testid="link-hidden"
                >
                  hidden
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
