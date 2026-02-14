import { NavBar } from "@/components/NavBar";
import { Seo } from "@/components/Seo";
import { Section } from "@/components/Section";
import { GlowButton } from "@/components/GlowButton";
import { TiltCard } from "@/components/TiltCard";
import { LazyCanvas } from "@/components/Three/LazyCanvas";
import { TypingText } from "@/components/TypingText";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { useToast } from "@/hooks/use-toast";
import { api } from "@shared/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { api as routesApi } from "@shared/routes";
import { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { useForm } from "react-hook-form";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Smartphone,
  Cloud,
  Lightbulb,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const services = [
  {
    key: "web",
    title: "Web Development",
    icon: Code2,
    desc: "Fast, SEO-ready websites and dashboards with premium UI, performance budgets, and polished motion.",
    chips: ["React", "TypeScript", "Tailwind", "SEO"],
    testId: "card-service-webdev",
  },
  {
    key: "mobile",
    title: "Mobile Application Development",
    icon: Smartphone,
    desc: "Pixel-perfect mobile apps with smooth interactions, offline-friendly flows, and scalable architecture.",
    chips: ["Android", "iOS", "Cross‑platform", "UX"],
    testId: "card-service-mobile",
  },
  {
    key: "consulting",
    title: "IT Consulting",
    icon: Lightbulb,
    desc: "Clear technical direction: audits, roadmaps, architecture decisions, and delivery planning for real outcomes.",
    chips: ["Strategy", "Architecture", "Audit", "Delivery"],
    testId: "card-service-consulting",
  },
  {
    key: "uiux",
    title: "UI/UX Design",
    icon: Sparkles,
    desc: "Premium interface design with a focus on usability, glassmorphism, and motion choreography.",
    chips: ["Figma", "Design System", "Prototyping", "UX"],
    testId: "card-service-uiux",
  },
  {
    key: "cloud",
    title: "Cloud Solutions",
    icon: Cloud,
    desc: "Cloud-native builds and migrations with reliable deployments, monitoring, and cost-aware scaling.",
    chips: ["Deploy", "Scale", "Observability", "Security"],
    testId: "card-service-cloud",
  },
] as const;

const portfolio = [
  {
    title: "LMS & Educational Platforms",
    desc: "Scalable Learning Management Systems with interactive courses, student tracking, and gamified experiences.",
    tags: ["LMS", "Education", "Scalable", "Interactivity"],
    testId: "card-portfolio-lms",
  },
  {
    title: "Blockchain Payment Solutions",
    desc: "Secure, decentralized transaction systems using blockchain technology for transparent and fast feel-less payments.",
    tags: ["Blockchain", "Web3", "Crypto", "Fintech"],
    testId: "card-portfolio-blockchain",
  },
  {
    title: "AI Skin Cancer Detection",
    desc: "High-precision computer vision models for early skin cancer screening and dermatological analysis.",
    tags: ["AI", "Healthcare", "Computer Vision", "Detection"],
    testId: "card-portfolio-ai-healthcare",
  },
] as const;

function scrollToId(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [reduce]);

  const { toast } = useToast();
  const create = useCreateContactMessage();

  const formSchema = useMemo(() => routesApi.contact.create.input, []);
  type FormValues = typeof routesApi.contact.create.input._type;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "Web Development",
      message: "",
    },
    mode: "onChange",
  });

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const glow = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  const [activeService, setActiveService] = useState<(typeof services)[number]["title"]>(
    "Web Development",
  );

  useEffect(() => {
    // Ensure default dark class for the premium aesthetic; next-themes will manage afterwards.
    document.documentElement.classList.add("dark");
  }, []);

  async function onSubmit(values: FormValues) {
    try {
      await create.mutateAsync(values);
      toast({
        title: "Message sent",
        description: "We’ll get back to you shortly. Thanks for reaching out to ARTS Tech.",
      });
      form.reset({
        name: "",
        email: "",
        phone: "",
        service: values.service,
        message: "",
      });
    } catch (e) {
      toast({
        title: "Couldn’t send message",
        description: e instanceof Error ? e.message : "Something went wrong.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-screen bg-atmosphere">
      <Seo
        title="ARTS Tech — Premium Web, Mobile & Cloud Solutions (Chennai)"
        description="ARTS Tech is an innovative IT company in Poonamallee, Chennai — Web Development, Mobile Apps, IT Consulting, and Cloud Solutions."
        canonicalPath="/"
      />

      <NavBar />

      {/* HERO */}
      <header
        ref={heroRef}
        className="relative pt-28 sm:pt-32 md:pt-36 min-h-[100svh] overflow-hidden"
        data-testid="section-hero"
      >
        <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
        <motion.div
          className="absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{
            opacity: glow,
            background:
              "radial-gradient(circle at 30% 30%, hsl(var(--primary)/0.25), transparent 55%), radial-gradient(circle at 70% 60%, hsl(var(--accent)/0.16), transparent 60%)",
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 18 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-3xl p-6 sm:p-8 md:p-9 grain-overlay shadow-glow"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/30 px-3 py-1 text-xs font-semibold text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span data-testid="text-hero-badge">New & Innovative IT Studio</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/20 px-3 py-1 text-xs font-semibold text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span data-testid="text-hero-location">Poonamallee, Chennai</span>
                  </div>
                </div>

                <h1
                  className="mt-5 text-4xl sm:text-5xl md:text-6xl leading-[1.02]"
                  data-testid="text-hero-title"
                >
                  <span className="text-shimmer">ARTS Tech</span>
                  <span className="block mt-2 text-foreground/90">
                    we build{" "}
                    <TypingText
                      phrases={[
                        "premium websites.",
                        "mobile apps that feel effortless.",
                        "cloud systems that scale.",
                        "tech that wins trust.",
                      ]}
                      className="text-primary"
                      cursorClassName="text-primary"
                      data-testid="text-hero-typing"
                    />
                  </span>
                </h1>

                <p
                  className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
                  data-testid="text-hero-subtitle"
                >
                  A newly started IT company with a high bar for craft: strong visuals,
                  clean architecture, and fast delivery. From landing pages to cloud deployments —
                  we ship work that looks expensive and performs like it.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <GlowButton
                    onClick={() => scrollToId("contact")}
                    data-testid="button-cta-primary"
                    size="lg"
                    variant="primary"
                  >
                    Start a project <ArrowRight className="h-4.5 w-4.5 opacity-90" />
                  </GlowButton>

                  <GlowButton
                    onClick={() => scrollToId("services")}
                    data-testid="button-cta-secondary"
                    size="lg"
                    variant="secondary"
                  >
                    Explore services
                  </GlowButton>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { k: "perf", label: "Performance", v: "Fast-loading builds" },
                    { k: "design", label: "Design", v: "Premium UI + motion" },
                    { k: "scale", label: "Scale", v: "Cloud-ready systems" },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-2xl border border-border/60 bg-card/25 p-4 hover:bg-card/35 transition-all duration-300"
                      data-testid={`metric-hero-${m.k}`}
                    >
                      <div className="text-xs font-semibold text-muted-foreground">{m.label}</div>
                      <div className="mt-1 text-sm font-semibold text-foreground">{m.v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 20 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <motion.div style={{ y: y1 }}>
                  <div className="relative rounded-3xl glass overflow-hidden grain-overlay shadow-glow">
                    <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,hsl(var(--primary)/0.22),transparent_60%)]" />
                    <LazyCanvas
                      variant="hero"
                      className="h-[360px] sm:h-[420px] md:h-[480px] w-full"
                      data-testid="canvas-hero"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                      <div className="glass-soft rounded-2xl p-4 border border-border/60">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs text-muted-foreground font-semibold">
                              Tech craft, not templates
                            </div>
                            <div className="mt-1 text-sm font-semibold">
                              3D + Motion + Performance
                            </div>
                          </div>
                          <div className="relative">
                            <div className="h-9 w-9 rounded-xl border border-white/10 bg-gradient-to-br from-primary/35 to-accent/25 shadow-lg shadow-black/30" />
                            <div className="absolute inset-0 rounded-xl border border-white/10" />
                            <div className="absolute -inset-2 rounded-2xl border border-primary/20 opacity-60" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div style={{ y: y2 }} className="hidden md:block">
                  <div className="absolute -bottom-8 -left-8 w-52 rounded-3xl glass p-4 border border-border/60 shadow-xl shadow-black/30">
                    <div className="text-xs font-semibold text-muted-foreground">Response time</div>
                    <div className="mt-1 text-xl font-semibold text-foreground">Quick</div>
                    <div className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      We reply fast and communicate clearly — from first message to delivery.
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hairline opacity-70" />
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <Section
        id="about"
        eyebrow="About ARTS Tech"
        title="Small team. High standards. Clean execution."
        description="We’re a newly started, innovative IT company in Chennai — building modern web experiences, mobile apps, and cloud solutions with a premium feel."
        data-testid="section-about"
        rightSlot={
          <div className="flex flex-wrap lg:justify-end gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-card/30 border border-border/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Design-led engineering
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-card/30 border border-border/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
              Performance budgets
            </div>
          </div>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <div className="rounded-3xl glass overflow-hidden grain-overlay shadow-xl shadow-black/35">
              <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,hsl(var(--accent)/0.16),transparent_60%)]" />
              <LazyCanvas
                variant="globe"
                className="h-[320px] sm:h-[360px] w-full"
                data-testid="canvas-globe"
              />
              <div className="p-5">
                <div className="text-xs font-semibold text-muted-foreground">
                  A global mindset, local reliability
                </div>
                <div className="mt-1 text-sm font-semibold">
                  Chennai-based, client-ready anywhere.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Premium interface craft",
                  desc: "Glassmorphism, depth, motion choreography — with usability and accessibility built in.",
                  testId: "card-about-craft",
                },
                {
                  title: "Engineering you can extend",
                  desc: "Typed codebases, predictable APIs, and patterns that scale from MVP to product.",
                  testId: "card-about-engineering",
                },
                {
                  title: "Clear consulting",
                  desc: "We help you pick the right approach: build vs. buy, architecture options, and trade-offs.",
                  testId: "card-about-consulting",
                },
                {
                  title: "Cloud clarity",
                  desc: "Deployments, environments, monitoring, and cost-aware scaling — without the chaos.",
                  testId: "card-about-cloud",
                },
              ].map((c, idx) => (
                <motion.div
                  key={c.testId}
                  initial={reduce ? undefined : { opacity: 0, y: 12 }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="p-5 sm:p-6 h-full" data-testid={c.testId}>
                    <div className="text-lg font-semibold">{c.title}</div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                    <div className="mt-4 h-1.5 w-12 rounded-full bg-gradient-to-r from-primary/70 to-accent/70" />
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES */}
      <Section
        id="services"
        eyebrow="Services"
        title="What we deliver"
        description="Four core services, designed as modular building blocks: pick one, or combine for a full product build."
        data-testid="section-services"
        rightSlot={
          <GlowButton
            variant="secondary"
            onClick={() => scrollToId("contact")}
            data-testid="button-services-cta"
          >
            Request a quote <ArrowRight className="h-4 w-4" />
          </GlowButton>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((s, idx) => {
                const Icon = s.icon;
                const active = activeService === s.title;
                return (
                  <motion.div
                    key={s.key}
                    initial={reduce ? undefined : { opacity: 0, y: 12 }}
                    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.75, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TiltCard
                      data-testid={s.testId}
                      className={cn(
                        "p-5 sm:p-6",
                        active ? "border-primary/40" : "",
                      )}
                      onClick={() => setActiveService(s.title)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "h-11 w-11 rounded-2xl border border-white/10",
                              "bg-gradient-to-br from-primary/25 via-card/30 to-accent/20",
                              "shadow-lg shadow-black/30",
                              "grid place-items-center",
                            )}
                          >
                            <Icon className="h-5 w-5 text-foreground/90" />
                          </div>
                          <div>
                            <div className="text-base font-semibold">{s.title}</div>
                            <div className="text-xs text-muted-foreground font-semibold mt-0.5">
                              Premium build • Modern stack
                            </div>
                          </div>
                        </div>
                        <div className="text-muted-foreground">
                          <ArrowRight className={cn("h-4.5 w-4.5 transition-transform duration-300", active ? "translate-x-0.5 text-primary" : "")} />
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {s.chips.map((c) => (
                          <span
                            key={c}
                            className="rounded-full border border-border/60 bg-card/25 px-2.5 py-1 text-xs font-semibold text-muted-foreground"
                            data-testid={`chip-service-${s.key}-${c.replaceAll(" ", "").toLowerCase()}`}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass rounded-3xl p-6 sm:p-7 grain-overlay shadow-xl shadow-black/35 sticky top-28">
              <div className="text-xs font-semibold text-muted-foreground">Selected service</div>
              <div className="mt-1 text-2xl font-semibold" data-testid="text-services-active">
                {activeService}
              </div>
              <div className="mt-4 rounded-2xl border border-border/60 bg-card/25 p-4">
                <div className="text-sm font-semibold">Typical delivery includes</div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Discovery + clear scope",
                    "Design polish (glass + depth + motion)",
                    "Implementation with performance focus",
                    "QA, launch, and support",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <GlowButton
                  variant="primary"
                  onClick={() => scrollToId("contact")}
                  data-testid="button-services-start"
                >
                  Get started <ArrowRight className="h-4 w-4" />
                </GlowButton>
                <GlowButton
                  variant="ghost"
                  onClick={() => window.open(`mailto:artstechnologia@gmail.com`, "_blank")}
                  data-testid="button-services-email"
                >
                  Email us <ExternalLink className="h-4 w-4 opacity-80" />
                </GlowButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* PORTFOLIO */}
      <Section
        id="portfolio"
        eyebrow="Portfolio"
        title="A feel for the work"
        description="Interactive mockups, premium motion, and clean information design — built to sell and scale."
        data-testid="section-portfolio"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5">
            <div className="rounded-3xl glass overflow-hidden grain-overlay shadow-xl shadow-black/35">
              <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,hsl(var(--primary)/0.18),transparent_60%)]" />
              <LazyCanvas
                variant="devices"
                className="h-[320px] sm:h-[360px] w-full"
                data-testid="canvas-devices"
              />
              <div className="p-5">
                <div className="text-xs font-semibold text-muted-foreground">3D mockups</div>
                <div className="mt-1 text-sm font-semibold">Laptop + Mobile product previews</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolio.map((p, idx) => (
                <motion.div
                  key={p.testId}
                  initial={reduce ? undefined : { opacity: 0, y: 12 }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="p-5 sm:p-6 h-full" data-testid={p.testId}>
                    <div className="text-lg font-semibold">{p.title}</div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-card/30 border border-border/60 px-2.5 py-1 text-xs font-semibold text-muted-foreground"
                          data-testid={`chip-portfolio-${p.testId}-${t.toLowerCase()}`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              ))}

              <div className="sm:col-span-2">
                <div className="glass rounded-3xl p-6 sm:p-7 grain-overlay shadow-xl shadow-black/35">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground">Want a similar build?</div>
                      <div className="mt-1 text-2xl font-semibold">Let’s design your next release.</div>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                        Tell us what you’re building — we’ll recommend a clean scope and a plan that fits your timeline.
                      </p>
                    </div>
                    <GlowButton
                      onClick={() => scrollToId("contact")}
                      data-testid="button-portfolio-cta"
                      size="lg"
                    >
                      Contact ARTS Tech <ArrowRight className="h-4.5 w-4.5" />
                    </GlowButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section
        id="contact"
        eyebrow="Contact"
        title="Let’s build something exceptional"
        description="Send a message — we’ll reply quickly. Or reach us directly via phone/email."
        data-testid="section-contact"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-3xl p-6 sm:p-8 grain-overlay shadow-xl shadow-black/35"
            >
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground" htmlFor="name">
                      Name
                    </label>
                    <Input
                      id="name"
                      data-testid="input-contact-name"
                      placeholder="Your full name"
                      className="mt-1.5 h-12 rounded-2xl bg-background/20 border-border/70 focus-visible:ring-primary/20"
                      {...form.register("name")}
                    />
                    {form.formState.errors.name?.message ? (
                      <p className="mt-1.5 text-xs text-destructive">
                        {String(form.formState.errors.name.message)}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground" htmlFor="email">
                      Email
                    </label>
                    <Input
                      id="email"
                      data-testid="input-contact-email"
                      placeholder="you@company.com"
                      className="mt-1.5 h-12 rounded-2xl bg-background/20 border-border/70 focus-visible:ring-primary/20"
                      {...form.register("email")}
                    />
                    {form.formState.errors.email?.message ? (
                      <p className="mt-1.5 text-xs text-destructive">
                        {String(form.formState.errors.email.message)}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground" htmlFor="phone">
                      Phone
                    </label>
                    <Input
                      id="phone"
                      data-testid="input-contact-phone"
                      placeholder="+91 ..."
                      className="mt-1.5 h-12 rounded-2xl bg-background/20 border-border/70 focus-visible:ring-primary/20"
                      {...form.register("phone")}
                    />
                    {form.formState.errors.phone?.message ? (
                      <p className="mt-1.5 text-xs text-destructive">
                        {String(form.formState.errors.phone.message)}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground">
                      Service
                    </label>
                    <div className="mt-1.5">
                      <Select
                        value={form.watch("service")}
                        onValueChange={(v) => form.setValue("service", v, { shouldValidate: true })}
                      >
                        <SelectTrigger
                          className="h-12 rounded-2xl bg-background/20 border-border/70 focus:ring-4 focus:ring-primary/10"
                          data-testid="select-contact-service"
                        >
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-popover-border">
                          {services.map((s) => (
                            <SelectItem
                              key={s.title}
                              value={s.title}
                              data-testid={`select-item-service-${s.key}`}
                            >
                              {s.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {form.formState.errors.service?.message ? (
                      <p className="mt-1.5 text-xs text-destructive">
                        {String(form.formState.errors.service.message)}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground" htmlFor="message">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    data-testid="input-contact-message"
                    placeholder="Tell us what you want to build, your timeline, and any links…"
                    className="mt-1.5 min-h-[140px] rounded-2xl bg-background/20 border-border/70 focus-visible:ring-primary/20"
                    {...form.register("message")}
                  />
                  {form.formState.errors.message?.message ? (
                    <p className="mt-1.5 text-xs text-destructive">
                      {String(form.formState.errors.message.message)}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-1">
                  <div className="text-xs text-muted-foreground">
                    By sending, you agree to be contacted about your request.
                  </div>
                  <GlowButton
                    type="submit"
                    data-testid="button-contact-submit"
                    disabled={create.isPending}
                  >
                    {create.isPending ? "Sending..." : "Send message"}
                    <ArrowRight className="h-4 w-4" />
                  </GlowButton>
                </div>

                <div className="pt-4">
                  <div className="rounded-2xl border border-border/60 bg-card/25 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold">API Endpoint</div>
                      <div className="text-xs font-semibold text-muted-foreground">
                        {api.contact.create.method} {api.contact.create.path}
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Validated with shared Zod schema via <code className="text-foreground/80">@shared/routes</code>.
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="glass rounded-3xl p-6 sm:p-7 grain-overlay shadow-xl shadow-black/35">
              <div className="text-xs font-semibold text-muted-foreground">Direct</div>
              <div className="mt-3 space-y-3">
                <button
                  type="button"
                  onClick={() => window.open("mailto:artstechnologia@gmail.com", "_blank")}
                  data-testid="button-contact-email-direct"
                  className={cn(
                    "w-full flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card/25 px-4 py-3",
                    "hover:bg-card/35 hover:border-border transition-all duration-300",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/25 to-accent/20 border border-white/10 grid place-items-center">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold">Email</div>
                      <div className="text-xs text-muted-foreground">artstechnologia@gmail.com</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </button>

                <button
                  type="button"
                  onClick={() => window.open("tel:+917010657314", "_blank")}
                  data-testid="button-contact-phone-direct"
                  className={cn(
                    "w-full flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card/25 px-4 py-3",
                    "hover:bg-card/35 hover:border-border transition-all duration-300",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/25 to-accent/20 border border-white/10 grid place-items-center">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold">Mobile</div>
                      <div className="text-xs text-muted-foreground">+91 7010657314</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </button>

                <div
                  className="rounded-2xl border border-border/60 bg-card/25 px-4 py-3"
                  data-testid="card-contact-location"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/25 to-accent/20 border border-white/10 grid place-items-center">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Location</div>
                      <div className="text-xs text-muted-foreground">Poonamallee, Chennai</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl overflow-hidden border border-border/60 shadow-lg shadow-black/25">
                <iframe
                  data-testid="iframe-google-map"
                  title="ARTS Tech - Poonamallee, Chennai map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[260px]"
                  src="https://www.google.com/maps?q=Poonamallee%2C%20Chennai&output=embed"
                />
              </div>
            </div>

            <div className="glass rounded-3xl p-6 sm:p-7 grain-overlay shadow-xl shadow-black/35">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">What happens next?</div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    We review your message, suggest a clean scope, and share a quick plan.
                    If needed, we’ll hop on a short call.
                  </p>
                </div>
                <div className="h-10 w-10 rounded-2xl border border-white/10 bg-gradient-to-br from-accent/20 to-primary/20 grid place-items-center">
                  <Sparkles className="h-5 w-5 text-foreground/90" />
                </div>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <GlowButton
                  variant="secondary"
                  onClick={() => {
                    form.setValue("service", "Web Development", { shouldValidate: true });
                    scrollToId("contact");
                  }}
                  data-testid="button-contact-preset-web"
                >
                  Web build
                </GlowButton>
                <GlowButton
                  variant="secondary"
                  onClick={() => {
                    form.setValue("service", "Cloud Solutions", { shouldValidate: true });
                    scrollToId("contact");
                  }}
                  data-testid="button-contact-preset-cloud"
                >
                  Cloud help
                </GlowButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="pb-14 pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hairline opacity-70" />
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold" data-testid="text-footer-brand">
                ARTS Tech
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Web Development • Mobile Apps • IT Consulting • Cloud Solutions
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "about", label: "About", tid: "link-footer-about" },
                { id: "services", label: "Services", tid: "link-footer-services" },
                { id: "portfolio", label: "Portfolio", tid: "link-footer-portfolio" },
                { id: "contact", label: "Contact", tid: "link-footer-contact" },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollToId(l.id)}
                  data-testid={l.tid}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-card/30 transition-all duration-300"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 text-xs text-muted-foreground">
            <span data-testid="text-footer-copy">
              © {new Date().getFullYear()} ARTS Tech — Poonamallee, Chennai.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
