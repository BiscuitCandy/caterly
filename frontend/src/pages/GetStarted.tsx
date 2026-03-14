import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CalendarHeart,
  Check,
  ChevronDown,
  IndianRupee,
  MapPin,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

type Persona = "corporate" | "events";

const cities = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Mumbai",
  "Delhi NCR",
  "Pune",
  "Kolkata",
];

const cuisines = [
  "North Indian",
  "South Indian",
  "Andhra",
  "Hyderabadi",
  "Mughlai",
  "Chinese",
  "Continental",
  "Desserts",
  "Live Counters",
  "Street Food",
  "Jain",
  "Satvik",
];

const mealTypes = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snacks",
  "Full Day Catering",
];

const serviceStyles = [
  "Meal Boxes",
  "Buffet",
  "Live Counters",
  "Plated Service",
  "Mixed Setup",
];

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

export default function GetStarted() {
  const location = useLocation();
  const initialPersona =
    (new URLSearchParams(location.search).get("persona") as Persona) || "corporate";

  const [persona, setPersona] = useState<Persona>(initialPersona);
  const [city, setCity] = useState("Hyderabad");
  const [eventType, setEventType] = useState(
    initialPersona === "events" ? "Wedding" : "Office Lunch Program"
  );
  const [date, setDate] = useState("");
  const [guestCount, setGuestCount] = useState(100);
  const [budget, setBudget] = useState(350);
  const [mealType, setMealType] = useState("Lunch");
  const [serviceStyle, setServiceStyle] = useState(
    initialPersona === "corporate" ? "Meal Boxes" : "Buffet"
  );
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([
    initialPersona === "corporate" ? "South Indian" : "North Indian",
  ]);
  const [notes, setNotes] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const theme = useMemo(() => {
    if (persona === "corporate") {
      return {
        pageBg: "bg-[#0B1220]",
        glow:
          "bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(59,130,246,0.20),transparent_60%),radial-gradient(900px_circle_at_85%_10%,rgba(16,185,129,0.16),transparent_60%)]",
        activeTab: "bg-white text-slate-950",
        inactiveTab: "text-white/80 hover:bg-white/10",
        ring: "focus:ring-sky-400/40",
        primaryBtn: "bg-white text-slate-950 hover:bg-white/90",
        highlight: "text-sky-300",
        badge: "Corporate quote builder",
      };
    }

    return {
      pageBg: "bg-[#160B12]",
      glow:
        "bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(249,115,22,0.22),transparent_60%),radial-gradient(900px_circle_at_85%_10%,rgba(236,72,153,0.16),transparent_60%),radial-gradient(700px_circle_at_70%_90%,rgba(34,197,94,0.14),transparent_60%)]",
      activeTab: "bg-white text-slate-950",
      inactiveTab: "text-white/80 hover:bg-white/10",
      ring: "focus:ring-orange-400/40",
      primaryBtn: "bg-white text-slate-950 hover:bg-white/90",
      highlight: "text-orange-300",
      badge: "Event quote builder",
    };
  }, [persona]);

  const estimatedTotal = guestCount * budget;

  function toggleCuisine(cuisine: string) {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine)
        ? prev.filter((c) => c !== cuisine)
        : [...prev, cuisine]
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    alert("Quote request submitted");
  }

  const inputClass = cn(
    "mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none ring-1 ring-transparent focus:ring-2",
    theme.ring
  );

  return (
    <div className={cn("min-h-screen", theme.pageBg)}>
      <div className={cn("pointer-events-none fixed inset-0", theme.glow)} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-6">
        <header className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <div className="text-sm font-semibold text-white">Caterly</div>
              <div className="text-xs text-white/60">Premium quote experience</div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/signin"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              Sign in
            </Link>
          </div>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <Sparkles className="h-4 w-4" />
                {theme.badge}
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Get a premium Caterly quote.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
                Tell us your event or office catering requirements, and we’ll match
                you with the best setup, vendors, and pricing — with a clean,
                premium experience from day one.
              </p>

              <div className="mt-7 inline-flex rounded-2xl border border-white/10 bg-white/5 p-1">
                <button
                  onClick={() => {
                    setPersona("corporate");
                    setEventType("Office Lunch Program");
                    setServiceStyle("Meal Boxes");
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-4 py-2 text-sm transition",
                    persona === "corporate" ? theme.activeTab : theme.inactiveTab
                  )}
                >
                  <Building2 className="h-4 w-4" />
                  Corporate
                </button>

                <button
                  onClick={() => {
                    setPersona("events");
                    setEventType("Wedding");
                    setServiceStyle("Buffet");
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-4 py-2 text-sm transition",
                    persona === "events" ? theme.activeTab : theme.inactiveTab
                  )}
                >
                  <CalendarHeart className="h-4 w-4" />
                  Events
                </button>
              </div>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm font-semibold text-white/70">
                  Basic requirements
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs text-white/70">
                      {persona === "corporate" ? "Program type" : "Event type"}
                    </label>
                    <div className="relative">
                      <input
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className={inputClass}
                        placeholder={
                          persona === "corporate"
                            ? "Office Lunch Program"
                            : "Wedding / Reception / Party"
                        }
                      />
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-white/40" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">City</label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={cn(inputClass, "appearance-none pl-11")}
                      >
                        {cities.map((c) => (
                          <option key={c} value={c} className="bg-slate-900">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">
                      {persona === "corporate" ? "Start date" : "Event date"}
                    </label>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={cn(inputClass, "pl-11")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">
                      {persona === "corporate" ? "People per day" : "Guest count"}
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        type="number"
                        min={10}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className={cn(inputClass, "pl-11")}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm font-semibold text-white/70">
                  Food & service preferences
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs text-white/70">Meal type</label>
                    <select
                      value={mealType}
                      onChange={(e) => setMealType(e.target.value)}
                      className={cn(inputClass, "appearance-none")}
                    >
                      {mealTypes.map((item) => (
                        <option key={item} value={item} className="bg-slate-900">
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">Service style</label>
                    <select
                      value={serviceStyle}
                      onChange={(e) => setServiceStyle(e.target.value)}
                      className={cn(inputClass, "appearance-none")}
                    >
                      {serviceStyles.map((item) => (
                        <option key={item} value={item} className="bg-slate-900">
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-white/70">Cuisine preferences</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cuisines.map((cuisine) => {
                      const active = selectedCuisines.includes(cuisine);
                      return (
                        <button
                          type="button"
                          key={cuisine}
                          onClick={() => toggleCuisine(cuisine)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs transition",
                            active
                              ? "border-white/20 bg-white text-slate-950"
                              : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                          )}
                        >
                          {active && <Check className="mr-1 inline h-3.5 w-3.5" />}
                          {cuisine}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="text-xs text-white/70">
                    Notes / Special requirements
                  </label>
                  <textarea
                    rows={5}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={inputClass}
                    placeholder={
                      persona === "corporate"
                        ? "Example: 3 times a week, veg-heavy, neatly packed meal boxes, on-time delivery before 1 PM..."
                        : "Example: wedding buffet for 250 guests, live dosa counter, sweets section, North + South Indian mix..."
                    }
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm font-semibold text-white/70">
                  Budget & contact
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs text-white/70">
                      Budget per head / box
                    </label>
                    <div className="relative">
                      <IndianRupee className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        type="number"
                        min={50}
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className={cn(inputClass, "pl-11")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">Estimated total</label>
                    <div className="mt-2 flex h-[50px] items-center rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white">
                      <Wallet className="mr-2 h-4 w-4 text-white/50" />
                      ₹ {estimatedTotal.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/70">Contact name</label>
                    <input
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-white/70">Phone number</label>
                    <input
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className={inputClass}
                      placeholder="+91 xxxxxxxxxx"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold",
                  theme.primaryBtn
                )}
              >
                Get my premium quote <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="md:col-span-5">
            <div className="sticky top-6 space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm font-semibold text-white/70">
                  Live quote summary
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-xs text-white/50">Use case</div>
                    <div className="mt-1 text-base font-semibold text-white">
                      {eventType || (persona === "corporate" ? "Office Lunch Program" : "Wedding")}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-xs text-white/50">City & service</div>
                    <div className="mt-1 text-base font-semibold text-white">
                      {city} · {serviceStyle}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-xs text-white/50">
                      {persona === "corporate" ? "People per day" : "Guest count"}
                    </div>
                    <div className="mt-1 text-base font-semibold text-white">
                      {guestCount} people
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-xs text-white/50">Cuisine mix</div>
                    <div className="mt-1 text-base font-semibold text-white">
                      {selectedCuisines.length > 0
                        ? selectedCuisines.join(", ")
                        : "Not selected yet"}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-xs text-white/50">Estimated spend</div>
                  <div className={cn("mt-2 text-3xl font-semibold", theme.highlight)}>
                    ₹ {estimatedTotal.toLocaleString("en-IN")}
                  </div>
                  <div className="mt-1 text-xs text-white/50">
                    Based on current guest count and budget.
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm font-semibold text-white/70">
                  Why this feels premium
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    "Persona-aware quote flow for corporate and events",
                    "Structured inputs for service style, cuisine, and budget",
                    "Instant estimate preview for better decision-making",
                    "Designed to feel like a polished product, not just a form",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <UtensilsCrossed className="mt-0.5 h-4 w-4 text-white/70" />
                      <div className="text-sm text-white/70">{item}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}