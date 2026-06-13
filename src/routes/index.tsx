import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShareOn — Your brand. Automated." },
      { name: "description", content: "AI personal branding agent that turns your documents and ideas into videos, posts, and published content across every platform." },
    ],
  }),
  component: Landing,
});

function Reveal({ children, delay = 0, as: As = "div", className = "" }: { children: ReactNode; delay?: number; as?: any; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.animationDelay = `${delay}ms`;
            e.target.classList.add("animate-float-up");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <As ref={ref} className={`opacity-0 ${className}`}>
      {children}
    </As>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Pricing />
      <Integrations />
      <FinalCta />
      <Footer />
    </div>
  );
}

/* ============ NAV ============ */
function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="glass rounded-full px-5 md:px-7 py-3 flex items-center justify-between">
          <a href="#top" className="font-display text-2xl tracking-tight text-linen">
            Share<span className="italic text-lobster">On</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-linen/70">
            <a href="#features" className="hover:text-linen transition">Features</a>
            <a href="#how" className="hover:text-linen transition">How It Works</a>
            <a href="#pricing" className="hover:text-linen transition">Pricing</a>
            <a href="#testimonials" className="hover:text-linen transition">Testimonials</a>
          </nav>
          <a
            href="#pricing"
            className="shimmer-btn inline-flex items-center rounded-full bg-lobster text-linen px-5 py-2.5 text-sm font-medium hover:opacity-95 transition"
          >
            Start for Free
          </a>
        </div>
      </div>
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative pt-40 md:pt-48 pb-24 md:pb-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70 animate-pulse-glow"
        style={{ background: "var(--gradient-glow)" }}
      />
      <div className="absolute -z-10 top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
           style={{ background: "radial-gradient(circle, oklch(0.7 0.15 320 / 0.18), transparent 60%)" }} />

      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex justify-center mb-8">
          <span className="glass rounded-full px-4 py-1.5 text-xs tracking-widest uppercase text-linen/70">
            ✦ AI Personal Branding Agent
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] text-center text-linen">
            Your brand.
            <br />
            <span className="text-gradient italic">Automated.</span>
          </h1>
        </Reveal>

        <Reveal delay={250} className="mx-auto max-w-2xl mt-8 text-center">
          <p className="italic font-medium text-lg md:text-xl text-linen/75 leading-relaxed">
            ShareOn is your AI branding co-pilot — turning your documents, expertise,
            and raw ideas into polished videos, posts, and published content across
            every platform you care about.
          </p>
        </Reveal>

        <Reveal delay={400} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#pricing" className="shimmer-btn rounded-full bg-lobster text-linen px-7 py-3.5 text-sm font-semibold tracking-wide">
            Get Started Free
          </a>
          <a href="#how" className="rounded-full border border-linen/25 text-linen px-7 py-3.5 text-sm font-semibold hover:bg-linen/5 transition">
            Watch Demo →
          </a>
        </Reveal>

        <Reveal delay={550} className="mt-20">
          <HeroOrbit />
        </Reveal>

        <Reveal delay={700} className="mt-16 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-linen/50 mb-4">
            ✦ Trusted by 10,000+ creators, coaches & founders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-linen/60 text-sm">
            {["LinkedIn", "YouTube", "TikTok", "Instagram", "X"].map((p) => (
              <span key={p} className="font-medium tracking-wide">{p}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HeroOrbit() {
  const platforms = [
    { label: "in", angle: 0 },
    { label: "▶", angle: 72 },
    { label: "♪", angle: 144 },
    { label: "◎", angle: 216 },
    { label: "𝕏", angle: 288 },
  ];
  return (
    <div className="relative mx-auto w-full max-w-3xl aspect-[16/10]">
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl"
           style={{ background: "radial-gradient(ellipse at center, oklch(0.62 0.18 18 / 0.35), transparent 60%)" }} />
      {/* Card mockup */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 glass rounded-3xl p-6 md:p-8 w-[280px] md:w-[340px] shadow-[var(--shadow-glow)]">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-lobster" />
          <span className="w-2.5 h-2.5 rounded-full bg-almond/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-linen/30" />
          <span className="ml-auto text-[10px] tracking-widest uppercase text-linen/50">brand.voice</span>
        </div>
        <div className="space-y-2">
          <div className="h-2.5 rounded-full bg-linen/15 w-3/4" />
          <div className="h-2.5 rounded-full bg-linen/10 w-full" />
          <div className="h-2.5 rounded-full bg-linen/10 w-5/6" />
          <div className="h-2.5 rounded-full bg-linen/10 w-2/3" />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-linen/60">Generated · 0.4s</span>
          <span className="rounded-full bg-lobster/20 text-lobster text-[10px] px-2.5 py-1 font-semibold tracking-wide">PUBLISH</span>
        </div>
      </div>

      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <div className="w-[70%] aspect-square rounded-full border border-linen/10" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <div className="w-[95%] aspect-square rounded-full border border-linen/5" />
      </div>

      {/* Platform nodes */}
      {platforms.map((p, i) => {
        const r = 42; // percent
        const x = 50 + r * Math.cos((p.angle - 90) * (Math.PI / 180));
        const y = 50 + r * Math.sin((p.angle - 90) * (Math.PI / 180));
        return (
          <div
            key={i}
            className="absolute glass w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-linen text-sm font-semibold"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
          >
            {p.label}
          </div>
        );
      })}
    </div>
  );
}

/* ============ PROBLEM ============ */
function Problem() {
  const items = [
    { icon: "🕐", title: "Hours lost", body: "Writing posts, scripting videos, repurposing content manually." },
    { icon: "🧠", title: "Blank page anxiety", body: "Not knowing what to post or how to say it." },
    { icon: "📉", title: "Inconsistent voice", body: "Every post sounds different because you're always improvising." },
  ];
  return (
    <section className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl text-center max-w-3xl mx-auto">
            Creating content is a full-time job. <span className="italic text-almond">Until now.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100}>
              <div className="glass rounded-3xl p-8 h-full hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl mb-5">{it.icon}</div>
                <h3 className="font-display text-2xl mb-3 text-linen">{it.title}</h3>
                <p className="text-linen/65 leading-relaxed">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <p className="mt-16 text-center italic font-medium text-2xl md:text-3xl text-lobster">
            ShareOn solves all three.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ HOW IT WORKS ============ */
function HowItWorks() {
  const steps = [
    { n: "01", t: "Upload Your Knowledge", d: "Drop in PDFs, decks, recordings, or type your ideas. ShareOn reads everything." },
    { n: "02", t: "Train Your Brand Voice", d: "Our AI learns your tone, style, and expertise — so content always sounds like you." },
    { n: "03", t: "Generate Content", d: "Get LinkedIn posts, scripts, short-form videos, and full content calendars — instantly." },
    { n: "04", t: "Publish Everywhere", d: "Schedule and publish to LinkedIn, YouTube, TikTok, Instagram, and X in one click." },
  ];
  return (
    <section id="how" className="py-24 md:py-32 bg-linen text-midnight relative">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-wine/70 mb-4">The Process</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-4xl md:text-6xl max-w-2xl">
            From idea to published. <span className="italic text-lobster">In minutes.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative">
                <div className="font-display text-6xl text-lobster/90">{s.n}</div>
                <div className="mt-4 h-px bg-wine/20" />
                <h3 className="font-display text-2xl mt-5 text-midnight">{s.t}</h3>
                <p className="mt-3 text-wine/80 leading-relaxed text-sm">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FEATURES ============ */
function Features() {
  const feats = [
    { icon: "🎙️", t: "Brand Voice AI", d: "Learns your unique voice from past content. Every post sounds authentically you." },
    { icon: "🎬", t: "Document to Video", d: "Upload a PDF or blog. Get a publish-ready video with AI avatar and voiceover." },
    { icon: "🧑‍💻", t: "Avatar Studio", d: "Create your AI video avatar. No camera. No studio. Just you, scaled infinitely." },
    { icon: "📅", t: "Content Calendar", d: "Auto-generated monthly calendars based on your niche, goals, and posting frequency." },
    { icon: "🚀", t: "Multi-Platform Publishing", d: "Publish to LinkedIn, YouTube, TikTok, Meta, and X — all from one dashboard." },
    { icon: "📊", t: "Analytics", d: "Track what's working across every platform in a single unified view." },
  ];
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl text-center max-w-3xl mx-auto">
            Everything a creator needs. <span className="italic text-almond">Nothing they don't.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {feats.map((f, i) => (
            <Reveal key={f.t} delay={i * 80}>
              <div className="relative glass rounded-3xl p-8 h-full overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-lobster to-transparent opacity-60" />
                <div className="text-3xl text-lobster mb-5">{f.icon}</div>
                <h3 className="font-display text-2xl text-linen mb-3">{f.t}</h3>
                <p className="text-almond/75 leading-relaxed text-sm">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const quotes = [
    { q: "I went from posting once a month to 5x a week — without burning out. ShareOn just gets my voice. It's like having a ghostwriter who's actually me.", n: "Riya Kapoor", r: "Business Coach · 42K LinkedIn followers" },
    { q: "I uploaded my entire consulting framework as a PDF. Within 10 minutes, I had a full month of content. This is witchcraft.", n: "Arjun Mehta", r: "Startup Founder & Educator" },
    { q: "The Brand Voice AI is the real deal. My audience kept asking if I hired a copywriter. I didn't — I just upgraded to ShareOn.", n: "Sofia Fernandez", r: "Marketing Consultant · 80K followers" },
    { q: "I teach finance online. ShareOn turned my lecture notes into short videos I could post on TikTok and YouTube. My reach doubled in 6 weeks.", n: "Marcus Hill", r: "Financial Educator & Creator" },
    { q: "As a one-person agency, I can't afford to spend 3 hours a day on content. ShareOn does in 10 minutes what used to take me a full afternoon.", n: "Priya Nair", r: "Personal Branding Consultant" },
  ];
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-linen text-midnight">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl max-w-3xl">
            Creators who stopped guessing <span className="italic text-lobster">and started growing.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mt-16 overflow-hidden">
        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] px-6">
          {[...quotes, ...quotes].map((t, i) => (
            <article key={i} className="glass-light rounded-3xl p-8 w-[360px] md:w-[420px] shrink-0">
              <div className="font-display text-6xl leading-none text-lobster">"</div>
              <p className="mt-2 text-midnight/90 leading-relaxed">{t.q}</p>
              <div className="mt-6 pt-6 border-t border-wine/15">
                <p className="font-semibold text-wine">{t.n}</p>
                <p className="text-sm text-wine/65">{t.r}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ PRICING ============ */
function Pricing() {
  const plans = [
    {
      name: "Spark", price: "Free", icon: "🌱", cta: "Start for Free", highlight: false,
      features: ["3 contents per month", "Brand Voice AI (basic)", "1 project", "Community support"],
    },
    {
      name: "Creator", price: "$29", per: "/month", icon: "⚡", cta: "Get Creator", highlight: true,
      features: ["30 contents per month", "Publish to all platforms", "Brand Voice AI (full)", "Content Calendar", "5 projects", "Email support"],
    },
    {
      name: "Pro", price: "$119", per: "/month", icon: "🚀", cta: "Go Pro", highlight: false,
      features: ["Unlimited content generation", "Unlimited publishing", "Avatar Studio access", "Document-to-Video (unlimited)", "Analytics dashboard", "Priority support"],
    },
  ];
  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-linen/50 mb-4">Pricing</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-4xl md:text-6xl">
            Pick your <span className="italic text-gradient">lane.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 italic text-linen/70">Start free. Scale when you're ready.</p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`relative h-full rounded-3xl p-8 text-left transition-all duration-300 hover:-translate-y-1 ${
                  p.highlight
                    ? "glass border-lobster/60 md:scale-[1.04] shadow-[var(--shadow-glow)]"
                    : "glass"
                }`}
                style={p.highlight ? { borderWidth: "1.5px" } : undefined}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-lobster text-linen text-[10px] tracking-[0.2em] uppercase px-3 py-1 font-semibold">
                    Most Popular
                  </span>
                )}
                <div className="text-3xl">{p.icon}</div>
                <h3 className="font-display text-3xl mt-3 text-linen">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl text-linen">{p.price}</span>
                  {p.per && <span className="text-linen/60 text-sm">{p.per}</span>}
                </div>
                <ul className="mt-6 space-y-3 text-sm text-linen/75">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="text-lobster mt-0.5">✦</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mt-8 block text-center rounded-full px-5 py-3 text-sm font-semibold transition shimmer-btn ${
                    p.highlight
                      ? "bg-lobster text-linen"
                      : "border border-linen/25 text-linen hover:bg-linen/5"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <p className="mt-12 text-sm text-linen/55">
            ✦ No credit card required on Spark · Cancel anytime · 7-day free trial on paid plans
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ INTEGRATIONS ============ */
function Integrations() {
  const logos = ["LinkedIn", "YouTube", "TikTok", "Instagram", "Meta", "X"];
  return (
    <section className="py-20 border-y border-linen/10">
      <Reveal>
        <h3 className="font-display text-2xl md:text-3xl text-center text-linen/80 mb-10">
          Publish everywhere <span className="italic text-almond">your audience lives.</span>
        </h3>
      </Reveal>
      <div className="overflow-hidden">
        <div className="flex gap-16 w-max animate-marquee">
          {[...logos, ...logos, ...logos].map((l, i) => (
            <span
              key={i}
              className="font-display text-3xl md:text-4xl text-linen/35 hover:text-linen transition tracking-wide"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FINAL CTA ============ */
function FinalCta() {
  return (
    <section className="py-32 md:py-40 relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 animate-pulse-glow"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.62 0.18 18 / 0.35), transparent 65%)" }}
      />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] text-linen">
            Start building
            <br />
            <span className="italic text-gradient">your brand</span>
            <br />
            today.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 mx-auto max-w-xl italic text-linen/70 text-lg">
            Stop waiting for the perfect moment. Your audience is out there. ShareOn
            gets you in front of them — consistently, authentically, effortlessly.
          </p>
        </Reveal>
        <Reveal delay={350} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#pricing" className="shimmer-btn rounded-full bg-lobster text-linen px-8 py-4 text-base font-semibold">
            Get Started Free
          </a>
          <a href="#" className="rounded-full border border-linen/25 text-linen px-8 py-4 text-base font-semibold hover:bg-linen/5 transition">
            Book a Demo
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="border-t border-linen/10 py-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
        <a href="#top" className="font-display text-2xl text-linen">
          Share<span className="italic text-lobster">On</span>
        </a>
        <nav className="flex flex-wrap gap-6 text-sm text-linen/65">
          {["Features", "Pricing", "Blog", "Careers", "Privacy", "Terms"].map((l) => (
            <a key={l} href="#" className="hover:text-linen transition">{l}</a>
          ))}
        </nav>
        <div className="flex gap-4 text-linen/65 text-sm">
          {["in", "𝕏", "◎", "▶"].map((s, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-linen transition">{s}</a>
          ))}
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-linen/40">© 2025 ShareOn Inc. All rights reserved.</p>
    </footer>
  );
}
