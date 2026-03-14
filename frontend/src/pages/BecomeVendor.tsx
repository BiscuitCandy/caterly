import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Building2,
  UtensilsCrossed,
  ClipboardCheck,
  Truck,
  BadgeCheck,
  Users,
  ChefHat,
  FileText,
} from "lucide-react";

// function cn(...xs: Array<string | false | null | undefined>) {
//   return xs.filter(Boolean).join(" ");
// }

const cities = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Mumbai",
  "Delhi NCR",
  "Pune",
  "Kolkata",
];

export default function BecomeVendor() {
  const [form, setForm] = useState({
    businessName: "",
    contactPerson: "",
    phone: "",
    email: "",
    city: cities[0],
    vendorType: "",
    cuisines: "",
    dailyCapacity: "",
    eventCapacity: "",
    hasFssai: false,
    hasDeliverySupport: false,
    notes: "",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const payload = {
        name: form.businessName,
        city: form.city,
        contactName: form.contactPerson,
        contactNo: form.phone,
        contactEmail: form.email,
        vendorType: form.vendorType,
        cuisines: form.cuisines,
        dailyCapacity: Number(form.dailyCapacity),
        eventCapacity: Number(form.eventCapacity),
        hasFssai: form.hasFssai,
        hasDeliverySupport: form.hasDeliverySupport,
        notes: form.notes,
      };

      const res = await fetch("http://localhost:3000/api/vendor/handlerequest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to submit application");
      }

      const data = await res.json();
      console.log(data);
      alert("Application submitted successfully");

      setForm({
        businessName: "",
        contactPerson: "",
        phone: "",
        email: "",
        city: cities[0],
        vendorType: "",
        cuisines: "",
        dailyCapacity: "",
        eventCapacity: "",
        hasFssai: false,
        hasDeliverySupport: false,
        notes: "",
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    "mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none ring-1 ring-transparent focus:ring-2 focus:ring-emerald-400/40";

  return (
   <div className="min-h-screen bg-[#0F172A]">
    <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(59,130,246,0.25),transparent_60%),radial-gradient(900px_circle_at_85%_10%,rgba(239,68,68,0.25),transparent_60%),radial-gradient(700px_circle_at_70%_90%,rgba(139,92,246,0.20),transparent_60%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-6">
        <header className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <div className="text-sm font-semibold text-white">Caterly</div>
              <div className="text-xs text-white/60">Vendor partner network</div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              Back to home
            </Link>
            <Link
              to="/signin"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-white/90"
            >
              Sign in
            </Link>
          </div>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <Store className="h-4 w-4" />
                Vendor onboarding
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Become a Caterly vendor.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
                Join Caterly to receive qualified bulk meal box and event catering
                leads, streamline order operations, and grow with corporate and
                celebration demand across your city.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#vendor-form"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-white/90"
                >
                  Apply now <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#requirements"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-transparent px-5 py-3 text-sm text-white hover:bg-white/10"
                >
                  See requirements
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">Lead types</div>
                  <div className="mt-1 text-xl font-semibold text-white">
                    Corporate + events
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">Billing support</div>
                  <div className="mt-1 text-xl font-semibold text-white">
                    Structured workflows
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">Onboarding</div>
                  <div className="mt-1 text-xl font-semibold text-white">
                    Verification first
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  FSSAI-ready
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Packaging compliance
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Sample tasting approval
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Hygiene checks
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="text-sm font-semibold text-white/70">Why vendors join</div>
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-1 h-5 w-5 text-white" />
                    <div>
                      <div className="font-semibold text-white">Recurring office demand</div>
                      <div className="mt-1 text-sm text-white/65">
                        Get access to daily and weekly corporate meal box programs.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <Users className="mt-1 h-5 w-5 text-white" />
                    <div>
                      <div className="font-semibold text-white">High-intent event leads</div>
                      <div className="mt-1 text-sm text-white/65">
                        Weddings, parties, college events, and private catering requests.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <ClipboardCheck className="mt-1 h-5 w-5 text-white" />
                    <div>
                      <div className="font-semibold text-white">Operational clarity</div>
                      <div className="mt-1 text-sm text-white/65">
                        Structured menu setup, order flow, and service accountability.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <BadgeCheck className="mt-1 h-5 w-5 text-white" />
                    <div>
                      <div className="font-semibold text-white">Featured growth</div>
                      <div className="mt-1 text-sm text-white/65">
                        Stand out with verified profile visibility and trusted listings.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="text-sm font-semibold text-white/70">Who can apply</div>
            <h2 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
              Built for serious food operators.
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {[
                {
                  icon: ChefHat,
                  title: "Caterers",
                  desc: "Large-format food service for weddings, parties, and private events.",
                },
                {
                  icon: UtensilsCrossed,
                  title: "Cloud kitchens",
                  desc: "Efficient kitchen operations ready for bulk meal preparation.",
                },
                {
                  icon: Building2,
                  title: "Corporate meal providers",
                  desc: "Vendors capable of handling recurring office lunch programs.",
                },
                {
                  icon: Truck,
                  title: "Delivery-capable vendors",
                  desc: "Partners who can pack, dispatch, and deliver reliably.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-black/20 p-5"
                  >
                    <Icon className="h-5 w-5 text-white" />
                    <div className="mt-3 text-base font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="mt-1 text-sm leading-relaxed text-white/65">
                      {item.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="requirements" className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="text-sm font-semibold text-white/70">Requirements</div>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              What you need before onboarding
            </h3>

            <div className="mt-6 space-y-4">
              {[
                "Valid FSSAI registration and basic business compliance",
                "Ability to maintain hygiene and quality standards",
                "Packaging suitable for bulk meal boxes or event dispatch",
                "Operational capacity based on your service category",
                "Willingness to provide samples for tasting approval",
                "Availability for kitchen inspection when required",
              ].map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-400" />
                  <div className="text-sm text-white/75">{text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="text-sm font-semibold text-white/70">How it works</div>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              Onboarding in 5 steps
            </h3>

            <div className="mt-6 space-y-5">
              {[
                ["1", "Apply online", "Share business details, city, cuisines, and capacity."],
                ["2", "Verification", "We review certifications, operations, and delivery readiness."],
                ["3", "Sample review", "Taste tests or menu quality review before listing approval."],
                ["4", "Menu setup", "Upload menu, pricing, packaging, and service categories."],
                ["5", "Go live", "Start receiving qualified bulk orders and event opportunities."],
              ].map(([step, title, desc]) => (
                <div key={step} className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-semibold text-white">
                    {step}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{title}</div>
                    <div className="mt-1 text-sm text-white/65">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vendor-form" className="mt-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-white/70">Vendor application</div>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                Apply to join Caterly
              </h2>
              <p className="max-w-2xl text-sm text-white/65">
                Fill in your business details. We’ll review your application and reach
                out with next steps.
              </p>
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs text-white/70">Business name</label>
                  <input
                    className={inputClass}
                    value={form.businessName}
                    onChange={(e) => update("businessName", e.target.value)}
                    placeholder="Example: Royal Feast Caterers"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Contact person</label>
                  <input
                    className={inputClass}
                    value={form.contactPerson}
                    onChange={(e) => update("contactPerson", e.target.value)}
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Phone</label>
                  <input
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+91 xxxxxxxxxx"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Email</label>
                  <input
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@business.com"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">City</label>
                  <select
                    className={inputClass}
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                  >
                    {cities.map((city) => (
                      <option key={city} value={city} className="bg-slate-900">
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70">Vendor type</label>
                  <select
                    className={inputClass}
                    value={form.vendorType}
                    onChange={(e) => update("vendorType", e.target.value)}
                  >
                    <option value="" className="bg-slate-900">
                      Select vendor type
                    </option>
                    <option value="caterer" className="bg-slate-900">
                      Caterer
                    </option>
                    <option value="cloud-kitchen" className="bg-slate-900">
                      Cloud kitchen
                    </option>
                    <option value="corporate-meal-provider" className="bg-slate-900">
                      Corporate meal provider
                    </option>
                    <option value="event-specialist" className="bg-slate-900">
                      Event specialist
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70">Cuisine types</label>
                  <input
                    className={inputClass}
                    value={form.cuisines}
                    onChange={(e) => update("cuisines", e.target.value)}
                    placeholder="North Indian, South Indian, Mughlai, Jain..."
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Daily meal box capacity</label>
                  <input
                    className={inputClass}
                    value={form.dailyCapacity}
                    onChange={(e) => update("dailyCapacity", e.target.value)}
                    placeholder="Example: 300 boxes/day"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Event capacity</label>
                  <input
                    className={inputClass}
                    value={form.eventCapacity}
                    onChange={(e) => update("eventCapacity", e.target.value)}
                    placeholder="Example: 500 guests"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Certifications / documents</label>
                  <input
                    className={inputClass}
                    placeholder="FSSAI, GST, kitchen license..."
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/80">
                  <input
                    type="checkbox"
                    checked={form.hasFssai}
                    onChange={(e) => update("hasFssai", e.target.checked)}
                    className="accent-white"
                  />
                  We have valid FSSAI registration
                </label>

                <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/80">
                  <input
                    type="checkbox"
                    checked={form.hasDeliverySupport}
                    onChange={(e) => update("hasDeliverySupport", e.target.checked)}
                    className="accent-white"
                  />
                  We can support packaging / dispatch / delivery
                </label>
              </div>

              <div>
                <label className="text-xs text-white/70">Additional notes</label>
                <textarea
                  rows={5}
                  className={inputClass}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Tell us about specialties, sample support, kitchen scale, event experience, or anything else relevant."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-white/90"
                >
                  Submit application <ArrowRight className="h-4 w-4" />
                </button>

                <div className="inline-flex items-center gap-2 text-sm text-white/55">
                  <ShieldCheck className="h-4 w-4" />
                  Your details are used only for onboarding review
                </div>
              </div>
            </form>
          </div>
        </section>

        <section className="mt-16 pb-16">
          <div className="rounded-3xl border border-white/10 bg-black/20 p-8 text-center">
            <FileText className="mx-auto h-6 w-6 text-white/80" />
            <h3 className="mt-4 text-2xl font-semibold text-white">
              Ready to grow with Caterly?
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-white/65">
              Apply today and get discovered for meal box programs, events, and
              high-volume catering opportunities.
            </p>
            <a
              href="#vendor-form"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-white/90"
            >
              Become a vendor <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
