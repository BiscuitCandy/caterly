import React, { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  CalendarHeart,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Timer,
  Truck,
  Wallet,
  MessageCircle,
  ArrowRight,
  Star,
} from "lucide-react";

const tabs = [
  {
    key: "corporate",
    label: "Corporate Lunch Boxes",
    icon: Building2,
    headline: "Effortless office lunch, done right.",
    subhead:
      "Recurring or one-off meal box programs with transparent pricing, verified kitchens, and on-time delivery.",
    ctaPrimary: "Get a corporate quote",
    ctaSecondary: "See meal box options",
  },
  {
    key: "events",
    label: "Events & Weddings",
    icon: CalendarHeart,
    headline: "Authentic Indian catering for unforgettable celebrations.",
    subhead:
      "Festival-ready menus, live counters, cultural dietary filters, and real-time event coordination—without the chaos.",
    ctaPrimary: "Plan my event",
    ctaSecondary: "Explore event menus",
  },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const fadeSlide = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 24, filter: "blur(6px)" }),
  animate: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.35 },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -24,
    filter: "blur(6px)",
    transition: { duration: 0.25 },
  }),
};

function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 shadow-[0_0_20px_rgba(255,255,255,0.03)]">
      {children}
    </span>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
      <div className="text-sm text-white/70">{k}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {v}
      </div>
    </div>
  );
}

function Feature({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/[0.09] hover:shadow-[0_0_24px_rgba(255,255,255,0.05)]">
      <div className="flex items-start gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-2">
          <Icon className="h-5 w-5 text-white/90" />
        </div>
        <div>
          <div className="text-base font-semibold text-white">{title}</div>
          <div className="mt-1 text-sm leading-relaxed text-white/70">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}

function Testimonial({
  name,
  role,
  quote,
}: {
  name: string;
  role: string;
  quote: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_24px_rgba(255,255,255,0.05)]">
      <div className="flex items-center gap-1 text-white/70">
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/80">“{quote}”</p>
      <div className="mt-4 text-sm font-semibold text-white">{name}</div>
      <div className="text-xs text-white/60">{role}</div>
    </div>
  );
}

const floatingFoodsCorporate = [
  { id: 1, emoji: "🍱", left: "6%", top: "12%", size: "text-3xl", duration: 8, delay: 0 },
  { id: 2, emoji: "🥗", left: "14%", top: "26%", size: "text-2xl", duration: 10, delay: 1 },
  { id: 3, emoji: "🥪", left: "22%", top: "68%", size: "text-3xl", duration: 9, delay: 0.5 },
  { id: 4, emoji: "☕", left: "32%", top: "18%", size: "text-2xl", duration: 11, delay: 1.2 },
  { id: 5, emoji: "🍎", left: "41%", top: "80%", size: "text-2xl", duration: 12, delay: 0.8 },
  { id: 6, emoji: "🥙", left: "52%", top: "10%", size: "text-3xl", duration: 8.5, delay: 0.4 },
  { id: 7, emoji: "🍵", left: "60%", top: "24%", size: "text-2xl", duration: 9.8, delay: 1.5 },
  { id: 8, emoji: "🥐", left: "69%", top: "76%", size: "text-2xl", duration: 10.5, delay: 0.3 },
  { id: 9, emoji: "🍪", left: "78%", top: "15%", size: "text-2xl", duration: 11.2, delay: 0.9 },
  { id: 10, emoji: "🧃", left: "86%", top: "32%", size: "text-2xl", duration: 8.8, delay: 1.7 },
  { id: 11, emoji: "🥡", left: "90%", top: "64%", size: "text-3xl", duration: 12, delay: 0.6 },
  { id: 12, emoji: "🍴", left: "10%", top: "84%", size: "text-xl", duration: 9.5, delay: 1.1 },
  { id: 13, emoji: "🥬", left: "26%", top: "8%", size: "text-2xl", duration: 10.2, delay: 0.2 },
  { id: 14, emoji: "🍋", left: "73%", top: "50%", size: "text-xl", duration: 11.6, delay: 1.4 },
];

const floatingFoodsEvents = [
  { id: 1, emoji: "🍛", left: "6%", top: "14%", size: "text-3xl", duration: 8, delay: 0 },
  { id: 2, emoji: "🫓", left: "14%", top: "30%", size: "text-3xl", duration: 11, delay: 0.7 },
  { id: 3, emoji: "🍢", left: "22%", top: "72%", size: "text-3xl", duration: 9, delay: 1.1 },
  { id: 4, emoji: "🍨", left: "32%", top: "16%", size: "text-2xl", duration: 10, delay: 0.4 },
  { id: 5, emoji: "🧁", left: "40%", top: "84%", size: "text-2xl", duration: 12, delay: 1.3 },
  { id: 6, emoji: "🥘", left: "48%", top: "8%", size: "text-3xl", duration: 9.5, delay: 0.6 },
  { id: 7, emoji: "🍮", left: "58%", top: "24%", size: "text-2xl", duration: 10.5, delay: 1.2 },
  { id: 8, emoji: "🍡", left: "66%", top: "78%", size: "text-2xl", duration: 11.4, delay: 0.5 },
  { id: 9, emoji: "🥮", left: "75%", top: "18%", size: "text-2xl", duration: 8.8, delay: 1.6 },
  { id: 10, emoji: "🍹", left: "84%", top: "36%", size: "text-2xl", duration: 9.7, delay: 0.8 },
  { id: 11, emoji: "🍚", left: "90%", top: "66%", size: "text-3xl", duration: 12, delay: 0.3 },
  { id: 12, emoji: "🪔", left: "12%", top: "86%", size: "text-xl", duration: 10.2, delay: 1.1 },
  { id: 13, emoji: "🍲", left: "28%", top: "10%", size: "text-3xl", duration: 11.5, delay: 0.4 },
  { id: 14, emoji: "🍥", left: "72%", top: "54%", size: "text-xl", duration: 9.9, delay: 1.5 },
  { id: 15, emoji: "🌶️", left: "52%", top: "88%", size: "text-xl", duration: 10.8, delay: 0.9 },
];

function FloatingFoodIcons({ tab }: { tab: "corporate" | "events" }) {
  const items = tab === "corporate" ? floatingFoodsCorporate : floatingFoodsEvents;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <motion.div
          key={`${tab}-${item.id}`}
          className={`absolute ${item.size} select-none opacity-25 md:opacity-30 drop-shadow-[0_0_14px_rgba(255,255,255,0.10)]`}
          style={{ left: item.left, top: item.top }}
          animate={{
            y: [0, -18, 10, -8, 0],
            x: [0, 8, -6, 4, 0],
            rotate: [0, 6, -5, 3, 0],
            scale: [1, 1.05, 0.95, 1.02, 1],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
function HeroParticles({ tab }: { tab: "corporate" | "events" }) {
  const particles =
    tab === "corporate"
      ? [
          { id: 1, left: "14%", top: "18%", size: 8, color: "rgba(59,130,246,0.45)", duration: 6 },
          { id: 2, left: "72%", top: "22%", size: 10, color: "rgba(16,185,129,0.35)", duration: 8 },
          { id: 3, left: "30%", top: "62%", size: 6, color: "rgba(255,255,255,0.25)", duration: 7 },
          { id: 4, left: "82%", top: "68%", size: 12, color: "rgba(59,130,246,0.25)", duration: 9 },
          { id: 5, left: "54%", top: "14%", size: 7, color: "rgba(255,255,255,0.22)", duration: 7.5 },
          { id: 6, left: "18%", top: "78%", size: 10, color: "rgba(16,185,129,0.22)", duration: 8.5 },
        ]
      : [
          { id: 1, left: "14%", top: "18%", size: 8, color: "rgba(249,115,22,0.45)", duration: 6 },
          { id: 2, left: "72%", top: "22%", size: 10, color: "rgba(34,197,94,0.30)", duration: 8 },
          { id: 3, left: "30%", top: "62%", size: 6, color: "rgba(255,255,255,0.25)", duration: 7 },
          { id: 4, left: "82%", top: "68%", size: 12, color: "rgba(236,72,153,0.25)", duration: 9 },
          { id: 5, left: "54%", top: "14%", size: 7, color: "rgba(255,255,255,0.20)", duration: 7.5 },
          { id: 6, left: "18%", top: "78%", size: 10, color: "rgba(249,115,22,0.20)", duration: 8.5 },
        ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={`${tab}-particle-${p.id}`}
          className="absolute rounded-full blur-sm"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 20px ${p.color}`,
          }}
          animate={{
            y: [0, -10, 8, 0],
            x: [0, 6, -4, 0],
            opacity: [0.45, 0.9, 0.5, 0.45],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
function HeroRing({ tab }: { tab: "corporate" | "events" }) {
  const ringColor =
    tab === "corporate"
      ? "from-sky-400/20 via-white/10 to-emerald-400/20"
      : "from-orange-400/20 via-white/10 to-pink-400/20";

  const innerGlow =
    tab === "corporate"
      ? "bg-sky-400/10"
      : "bg-orange-400/10";

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.div
        className={classNames(
          "absolute h-[70%] w-[70%] rounded-full border border-white/10 bg-gradient-to-br",
          ringColor
        )}
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{
          boxShadow: "0 0 50px rgba(255,255,255,0.06)",
        }}
      />
      <motion.div
        className="absolute h-[52%] w-[52%] rounded-full border border-white/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          boxShadow: "0 0 35px rgba(255,255,255,0.04)",
        }}
      />
      <div className={classNames("absolute h-[40%] w-[40%] rounded-full blur-3xl", innerGlow)} />
    </div>
  );
}
function TrustedMarquee({ tab }: { tab: "corporate" | "events" }) {
  const items =
    tab === "corporate"
      ? [
          "Trusted by office admins",
          "Recurring lunch programs",
          "On-time meal box delivery",
          "Verified kitchens",
          "Invoice-ready workflows",
          "WhatsApp coordination",
        ]
      : [
          "Trusted for weddings",
          "Loved for festive menus",
          "Live counters supported",
          "Guest-count flexibility",
          "Reliable event execution",
          "Celebration-ready catering",
        ];

  const repeated = [...items, ...items];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <motion.div
        className="flex min-w-max gap-3 px-4 py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="whitespace-nowrap rounded-full border border-white/10 bg-black/20 px-4 py-1.5 text-xs text-white/70"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function CaterlyLanding() {
  const [tab, setTab] = useState<TabKey>("corporate");
  const [dir, setDir] = useState(1);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const heroRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const active = useMemo(() => tabs.find((t) => t.key === tab)!, [tab]);

  const theme = useMemo(() => {
    if (tab === "corporate") {
      return {
        bg: "bg-slate-950",
        glow:
          "bg-[radial-gradient(1200px_circle_at_20%_20%,rgba(59,130,246,0.25),transparent_55%),radial-gradient(900px_circle_at_90%_10%,rgba(16,185,129,0.20),transparent_50%),radial-gradient(700px_circle_at_70%_90%,rgba(148,163,184,0.12),transparent_60%)]",
        badge: "Professional · Predictable · On-time",
        heroImg: "url('/assets/corporate-panda.png')",
        ring: "ring-sky-400/30",
        btn: "bg-white text-slate-950 hover:bg-white/90",
        btnAlt:
          "bg-transparent text-white border border-white/20 hover:bg-white/10",
      };
    }

    return {
      bg: "bg-[#071A17]",
      glow:
        "bg-[radial-gradient(1200px_circle_at_20%_20%,rgba(255,153,0,0.25),transparent_55%),radial-gradient(900px_circle_at_85%_15%,rgba(34,197,94,0.22),transparent_55%),radial-gradient(700px_circle_at_70%_90%,rgba(236,72,153,0.18),transparent_55%)]",
      badge: "Authentic · Festive · Full-service",
      heroImg: "url('/assets/events-panda.png')",
      ring: "ring-orange-400/30",
      btn: "bg-white text-slate-950 hover:bg-white/90",
      btnAlt:
        "bg-transparent text-white border border-white/20 hover:bg-white/10",
    };
  }, [tab]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (tab !== "events") return;

    const fire = (particleRatio: number, opts: any) => {
      confetti({
        ...opts,
        origin: { x: 0.5, y: 1 },
        particleCount: Math.floor(220 * particleRatio),
      });
    };

    const colors = ["#22c55e", "#f97316", "#f59e0b", "#ec4899", "#ffffff"];

    fire(0.25, { spread: 70, startVelocity: 55, scalar: 1.0, colors });
    fire(0.2, { spread: 90, startVelocity: 45, scalar: 0.95, colors });
    fire(0.15, { spread: 110, startVelocity: 35, scalar: 0.9, colors });

    const t = window.setTimeout(() => {
      fire(0.15, { spread: 120, startVelocity: 40, scalar: 0.85, colors });
    }, 180);

    return () => window.clearTimeout(t);
  }, [tab]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setCursor({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });

      if (heroRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 18;
        const y = (e.clientY / window.innerHeight - 0.5) * 18;
        heroRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  function switchTab(next: TabKey) {
    if (next === tab) return;
    setDir(next === "events" ? 1 : -1);
    setTab(next);
  }

  return (
    <div className={classNames("relative min-h-screen overflow-hidden", theme.bg)}>
      <motion.div
        className={classNames("pointer-events-none fixed inset-0", theme.glow)}
        key={tab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />
      <div
        className="pointer-events-none fixed inset-0 opacity-100"
        style={{
          background: `radial-gradient(circle at ${cursor.x}% ${cursor.y}%, rgba(255,255,255,0.07), transparent 26%)`,
        }}
      />
      <FloatingFoodIcons tab={tab} />

      {/* Top Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div>
          <div className="text-sm font-semibold text-white">Caterly</div>
          <div className="text-xs text-white/60">
            Catering customized to your place
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#how">
              How it works
            </a>
            <a className="hover:text-white" href="#features">
              Features
            </a>
            <a className="hover:text-white" href="#vendors">
              For vendors
            </a>
            <a className="hover:text-white" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to={`/signin?persona=${tab}`}
              className={classNames("rounded-xl px-4 py-2 text-sm", theme.btnAlt)}
            >
              Sign in
            </Link>
            <Link
              to={`/get-started?persona=${tab}`}
              className={classNames(
                "rounded-xl px-4 py-2 text-sm font-semibold shadow-[0_0_25px_rgba(255,255,255,0.12)]",
                theme.btn
              )}
            >
              Get started
            </Link>
          </div>

          <Link to="/" className="shrink-0">
            <img
              src="/caterly-logo.png"
              alt="Caterly Logo"
              className="h-10 w-auto select-none transition hover:scale-[1.02]"
              draggable={false}
            />
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Pill>
                <Sparkles className="h-4 w-4" />
                {theme.badge}
              </Pill>
              <Pill>
                <ShieldCheck className="h-4 w-4" />
                Verified vendors
              </Pill>
              <Pill>
                <Timer className="h-4 w-4" />
                Real-time tracking
              </Pill>
            </div>

            <div
              className={classNames(
                "inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 ring-1",
                theme.ring
              )}
            >
              {tabs.map((t) => {
                const Icon = t.icon;
                const activeTab = t.key === tab;
                return (
                  <button
                    key={t.key}
                    onClick={() => switchTab(t.key)}
                    className={classNames(
                      "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                      activeTab
                        ? "bg-white text-slate-950"
                        : "text-white/80 hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{t.label}</span>
                    <span className="sm:hidden">
                      {t.key === "corporate" ? "Corporate" : "Events"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-12">
            
          <Reveal className="md:col-span-7">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={tab}
                custom={dir}
                variants={fadeSlide}
                initial="initial"
                animate="animate"
                exit="exit"
                className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(255,255,255,0.04)] md:p-10"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  <CheckCircle2 className="h-4 w-4" />
                  Transparent pricing · Custom menus · Service accountability
                </div>

                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  {active.headline}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                  {active.subhead}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to={`/get-started?persona=${tab}`}
                    className={classNames(
                      "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-[0_0_25px_rgba(255,255,255,0.10)]",
                      theme.btn
                    )}
                  >
                    {active.ctaPrimary} <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    className={classNames(
                      "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm",
                      theme.btnAlt
                    )}
                  >
                    {active.ctaSecondary}
                  </button>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <Stat
                    k={tab === "corporate" ? "Typical delivery window" : "Event support"}
                    v={tab === "corporate" ? "30–45 min" : "Dedicated exec"}
                  />
                  <Stat
                    k={tab === "corporate" ? "Billing" : "Payments"}
                    v={tab === "corporate" ? "Monthly invoices" : "UPI / split"}
                  />
                  <Stat
                    k={tab === "corporate" ? "Programs" : "Menus"}
                    v={tab === "corporate" ? "Weekly / daily" : "Regional"}
                  />
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-white/60">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <SlidersHorizontal className="h-4 w-4" />
                    Jain · Satvik · No onion/garlic · Kids-friendly
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp updates
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal className="md:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(255,255,255,0.04)]">
  <HeroParticles tab={tab} />
  <HeroRing tab={tab} />

  <div
    ref={heroRef}
    className="absolute inset-0 bg-cover bg-center opacity-85 transition-transform duration-200"
    style={{ backgroundImage: theme.heroImg }}
  />

  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/20 to-black/40" />
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.22)_100%)]" />

  <div className="relative z-10 flex h-full flex-col justify-end p-7">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                  <div className="text-sm font-semibold text-white">
                    {tab === "corporate" ? "A smoother lunch ops stack" : "A calmer event day"}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-white/70">
                    {tab === "corporate"
                      ? "Set headcount, choose menus, and get predictable delivery—without daily coordination."
                      : "Lock menus early, adjust guest count anytime, and track prep → dispatch → delivery in real time."}
                  </div>

                  <div className="mt-4 grid gap-2">
                    <div className="flex items-center gap-3 text-sm text-white/80">
                      <ShieldCheck className="h-4 w-4" /> Vendor verification & hygiene checks
                    </div>
                    <div className="flex items-center gap-3 text-sm text-white/80">
                      <Truck className="h-4 w-4" /> Track: Placed → Confirmed → Preparing → Dispatched → Delivered
                    </div>
                    <div className="flex items-center gap-3 text-sm text-white/80">
                      <Wallet className="h-4 w-4" /> Deposits, UPI, and split payments
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-xs text-white/60">
                  Tip: add your real photos to{" "}
                  <span className="text-white/80">/public/assets</span>.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how" className="relative z-10 mx-auto mt-16 max-w-6xl px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-sm font-semibold text-white/70">How it works</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                From browsing to delivery—structured, trackable, reliable.
              </h2>
            </div>
            <div className="hidden text-sm text-white/60 md:block">
              Built for India-first workflows
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <div className="text-sm font-semibold text-white">1) Pick menus & headcount</div>
              <div className="mt-2 text-sm text-white/70">
                Curated menus from verified vendors. Change guest count anytime and see pricing update.
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <div className="text-sm font-semibold text-white">2) Customize & confirm</div>
              <div className="mt-2 text-sm text-white/70">
                Dietary filters (Jain, Satvik, no onion/garlic, kids-friendly) and clear cost breakdowns.
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <div className="text-sm font-semibold text-white">3) Track every step</div>
              <div className="mt-2 text-sm text-white/70">
                Real-time status updates and WhatsApp communication for smoother coordination.
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="features" className="relative z-10 mx-auto mt-16 max-w-6xl px-6">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(255,255,255,0.04)] md:p-10">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-sm font-semibold text-white/70">Why Caterly</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Built to remove price opacity and coordination chaos.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                  Caterly brings structure to bulk food ordering with transparent pricing, customization,
                  vendor accountability, and operational clarity.
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <Feature
                icon={SlidersHorizontal}
                title="Dynamic pricing"
                desc="Update headcount and instantly see per-plate / per-box pricing changes."
              />
              <Feature
                icon={ShieldCheck}
                title="Verified vendors"
                desc="Vendor verification and hygiene checks so you can order with confidence."
              />
              <Feature
                icon={Timer}
                title="Real-time tracking"
                desc="Track order stages: placed → confirmed → preparing → dispatched → delivered."
              />
              <Feature
                icon={MessageCircle}
                title="WhatsApp-first communication"
                desc="India-first flow for updates, coordination, and support."
              />
              <Feature
                icon={Wallet}
                title="UPI & split payments"
                desc="Perfect for office parties, college events, and group contributions."
              />
              <Feature
                icon={CheckCircle2}
                title="Service accountability"
                desc="Structured lifecycle with assigned support for event-day monitoring."
              />
            </div>
          </div>
        </Reveal>
      </section>

      <section id="vendors" className="relative z-10 mx-auto mt-16 max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(255,255,255,0.04)] md:p-10">
                <h3 className="text-xl font-semibold text-white">Are you a caterer / cloud kitchen?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Join Caterly to get qualified bulk leads, predictable operations, and tools to manage menus,
                  capacity, and confirmations.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/become-vendor"
                    className={classNames(
                      "rounded-2xl px-5 py-3 text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.08)]",
                      theme.btn
                    )}
                  >
                    Become a vendor <ArrowRight className="ml-2 inline h-4 w-4" />
                  </Link>
                  <button className={classNames("rounded-2xl px-5 py-3 text-sm", theme.btnAlt)}>
                    Vendor requirements
                  </button>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <div className="text-xs text-white/60">Requirements</div>
                    <div className="mt-1 text-sm font-semibold text-white">FSSAI + hygiene</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <div className="text-xs text-white/60">Tools</div>
                    <div className="mt-1 text-sm font-semibold text-white">Menu + capacity</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <div className="text-xs text-white/60">Growth</div>
                    <div className="mt-1 text-sm font-semibold text-white">Featured listings</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(255,255,255,0.04)] md:p-10">
                <div className="text-sm font-semibold text-white/70">Social proof</div>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  Teams & hosts love predictable catering.
                </h3>
                <div className="mt-6 grid gap-4">
                  <Testimonial
                    name="Operations Manager"
                    role="Corporate lunch program"
                    quote="We set our weekly headcount once and Caterly handled the rest—menus, delivery, and updates."
                  />
                  <Testimonial
                    name="Wedding Host"
                    role="200+ guests"
                    quote="Menu customization was super easy, and tracking kept us calm on the big day."
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="faq" className="relative z-10 mx-auto mt-16 max-w-6xl px-6 pb-20">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(255,255,255,0.04)] md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">FAQ</h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <div className="text-sm font-semibold text-white">
                  Do prices change when headcount changes?
                </div>
                <div className="mt-2 text-sm text-white/70">
                  Yes—Caterly uses dynamic per-plate/per-box pricing so you can adjust counts and see updated totals instantly.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <div className="text-sm font-semibold text-white">
                  How do you ensure vendor reliability?
                </div>
                <div className="mt-2 text-sm text-white/70">
                  Verified onboarding and service accountability (plus tracking and support) help reduce delays and inconsistencies.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <div className="text-sm font-semibold text-white">
                  Can we pay via UPI or split payments?
                </div>
                <div className="mt-2 text-sm text-white/70">
                  Yes—UPI and split payments are supported for group events and office parties.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.09] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <div className="text-sm font-semibold text-white">
                  Do you support corporate contracts?
                </div>
                <div className="mt-2 text-sm text-white/70">
                  Yes—monthly catering partnerships and corporate billing workflows are supported.
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-6 md:flex-row md:items-center">
              <div>
                <div className="text-sm font-semibold text-white">Ready to try Caterly?</div>
                <div className="mt-1 text-sm text-white/70">
                  Tell us your city, headcount, and preferences—we’ll handle the rest.
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                <Link
                  to={`/get-started?persona=${tab}`}
                  className={classNames(
                    "rounded-2xl px-5 py-3 text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.08)]",
                    theme.btn
                  )}
                >
                  Get a quote <ArrowRight className="ml-2 inline h-4 w-4" />
                </Link>

                <button className={classNames("rounded-2xl px-5 py-3 text-sm", theme.btnAlt)}>
                  Contact sales
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col items-start justify-between gap-4 text-xs text-white/50 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Caterly. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-white" href="#">
              Privacy
            </a>
            <a className="hover:text-white" href="#">
              Terms
            </a>
            <a className="hover:text-white" href="#">
              Support
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}