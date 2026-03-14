import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Building2, CalendarHeart, Eye, EyeOff, ShieldCheck } from "lucide-react";

type Persona = "corporate" | "events";

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

export default function SignIn() {
  const location = useLocation();
  const initialPersona = (new URLSearchParams(location.search).get("persona") as Persona) || "corporate";
  const [persona, setPersona] = useState<Persona>(initialPersona);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const theme = useMemo(() => {
    if (persona === "corporate") {
      return {
        bg: "bg-slate-950",
        panel:
          "bg-[radial-gradient(900px_circle_at_20%_20%,rgba(59,130,246,0.25),transparent_55%),radial-gradient(700px_circle_at_85%_15%,rgba(16,185,129,0.20),transparent_55%)]",
        accentRing: "focus:ring-sky-400/40",
        chipActive: "bg-white text-slate-950",
        chip: "text-white/80 hover:bg-white/10",
      };
    }
    return {
      bg: "bg-[#071A17]",
      panel:
        "bg-[radial-gradient(900px_circle_at_20%_20%,rgba(255,153,0,0.25),transparent_55%),radial-gradient(700px_circle_at_85%_15%,rgba(34,197,94,0.20),transparent_55%),radial-gradient(700px_circle_at_70%_90%,rgba(236,72,153,0.16),transparent_55%)]",
      accentRing: "focus:ring-orange-400/40",
      chipActive: "bg-white text-slate-950",
      chip: "text-white/80 hover:bg-white/10",
    };
  }, [persona]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    try {
      const response = await fetch("http://localhost:3000/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          'email': email,
          'hashWord': password,
        }),
      });

    const data = await response.json();
    // console.log(data);

    if (!data.ok) {
      // throw new Error(data.message || "Login failed");
      alert(data.message);
    }
    else {
      if (data.signin) {
        alert(`Signing in as ${email} (${persona})`);
      }
      else {
        alert(data.message);
      }
    }

    // Save token (example)
    // localStorage.setItem("token", data.token);

    // Redirect
    // window.location.href = "/dashboard";

  } catch (err: any) {
    alert(err.message);
  }
    
    // alert(`Signing in as ${email} (${persona})`);
  }

  return (
    <div className={cn("min-h-screen", theme.bg)}>
      <div className={cn("min-h-screen", theme.panel)}>
        <div className="mx-auto grid min-h-screen max-w-6xl items-stretch gap-6 px-6 py-10 md:grid-cols-12">
          {/* Left brand panel */}
          <div className="md:col-span-6">
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white font-semibold">
                  C
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Caterly</div>
                  <div className="text-xs text-white/60">Catering customized to your place</div>
                </div>
              </Link>

              <div className="mt-10">
                <div className="text-sm font-semibold text-white/70">Sign in to continue</div>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                  {persona === "corporate"
                    ? "Manage corporate lunch programs"
                    : "Plan weddings & events with confidence"}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {persona === "corporate"
                    ? "Headcount, recurring schedules, invoices, and vendor tracking—one dashboard."
                    : "Menus, guest count changes, live counter coordination, and day-of tracking—simplified."}
                </p>

                <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/5 p-1">
                  <button
                    onClick={() => setPersona("corporate")}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                      persona === "corporate" ? theme.chipActive : theme.chip
                    )}
                  >
                    <Building2 className="h-4 w-4" /> Corporate
                  </button>
                  <button
                    onClick={() => setPersona("events")}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                      persona === "events" ? theme.chipActive : theme.chip
                    )}
                  >
                    <CalendarHeart className="h-4 w-4" /> Events
                  </button>
                </div>

                <div className="mt-8 space-y-3 text-sm text-white/75">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4" />
                    Verified vendors + operational tracking
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4" />
                    Transparent pricing and customization
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4" />
                    WhatsApp-first communication
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="md:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="text-sm font-semibold text-white">Welcome back</div>
              <div className="mt-1 text-sm text-white/70">Sign in with your Caterly account.</div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-xs text-white/70">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                    placeholder="you@company.com"
                    className={cn(
                      "mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none ring-1 ring-transparent focus:ring-2",
                      theme.accentRing
                    )}
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">Password</label>
                  <div className="relative mt-2">
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type={showPw ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      className={cn(
                        "w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 pr-12 text-sm text-white placeholder:text-white/40 outline-none ring-1 ring-transparent focus:ring-2",
                        theme.accentRing
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white/60 hover:bg-white/10"
                      aria-label="Toggle password visibility"
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                    <label className="inline-flex items-center gap-2">
                      <input type="checkbox" className="accent-white" />
                      Remember me
                    </label>
                    <button type="button" className="hover:text-white">
                      Forgot password?
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-white/90"
                >
                  Sign in
                </button>

                <button
                  type="button"
                  className="w-full rounded-2xl border border-white/20 bg-transparent px-5 py-3 text-sm text-white hover:bg-white/10"
                  onClick={() => alert("Hook this to Google OAuth later")}
                >
                  Continue with Google
                </button>

                <div className="text-center text-xs text-white/60">
                  New here?{" "}
                  <Link to={`/get-started?persona=${persona}`} className="text-white hover:underline">
                    Get started
                  </Link>
                </div>
              </form>
            </div>

            <div className="mt-4 text-center text-xs text-white/50">
              By signing in, you agree to Caterly Terms & Privacy.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
