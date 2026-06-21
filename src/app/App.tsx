import { useState } from "react";
import {
  Fish,
  Bell,
  Star,
  MapPin,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Mail,
  Sparkles,
  Clock,
  RefreshCw,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const UPCOMING = [
  { waterbody: "Blue Ridge Reservoir",    state: "AZ", species: "Rainbow Trout",   qty: 3000, date: "Tue, Jun 23", daysOut: 3, status: "Confirmed" },
  { waterbody: "Shenandoah R. S. Fork",   state: "VA", species: "Brown Trout",     qty: 1200, date: "Tue, Jun 23", daysOut: 3, status: "Confirmed" },
  { waterbody: "Quabbin Reservoir",       state: "MA", species: "Steelhead",       qty: 2200, date: "Fri, Jun 26", daysOut: 6, status: "Confirmed" },
  { waterbody: "Poudre River — Canyon",   state: "CO", species: "Rainbow Trout",   qty: 2400, date: "Mon, Jun 29", daysOut: 9, status: "Scheduled" },
  { waterbody: "Carvins Cove Reservoir",  state: "VA", species: "Walleye",         qty: 5000, date: "Wed, Jun 25", daysOut: 5, status: "Confirmed" },
  { waterbody: "Pyramid Lake",            state: "NV", species: "Rainbow Trout",   qty: 6000, date: "Thu, Jul 2",  daysOut: 12, status: "Scheduled" },
];

const SPECIES_COLORS: Record<string, { text: string; bg: string; dot: string }> = {
  "Rainbow Trout":    { text: "text-sky-700",     bg: "bg-sky-50",     dot: "#0ea5e9" },
  "Brown Trout":      { text: "text-amber-700",   bg: "bg-amber-50",   dot: "#d97706" },
  "Brook Trout":      { text: "text-emerald-700", bg: "bg-emerald-50", dot: "#059669" },
  "Walleye":          { text: "text-orange-700",  bg: "bg-orange-50",  dot: "#ea580c" },
  "Largemouth Bass":  { text: "text-lime-700",    bg: "bg-lime-50",    dot: "#65a30d" },
  "Channel Catfish":  { text: "text-purple-700",  bg: "bg-purple-50",  dot: "#7c3aed" },
  "Tiger Muskie":     { text: "text-rose-700",    bg: "bg-rose-50",    dot: "#e11d48" },
  "Steelhead":        { text: "text-blue-700",    bg: "bg-blue-50",    dot: "#2563eb" },
};

const STATES = [
  "AK","AL","AR","AZ","CA","CO","CT","DE","FL","GA",
  "IA","ID","IL","IN","KS","KY","MA","MD","ME","MI",
  "MN","MO","MT","NC","NH","NJ","NM","NV","NY","OH",
  "OK","OR","PA","SC","TN","TX","UT","VA","VT","WA",
  "WI","WV","WY",
];

const STEPS = [
  {
    num: "01",
    icon: <Star size={22} />,
    title: "Favorite your waters",
    body: "Search any lake, river, or reservoir across 43 states and tap the star. We'll watch it for you.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    num: "02",
    icon: <RefreshCw size={22} />,
    title: "We track every agency",
    body: "FishStockr ingests stocking schedules directly from state fish & wildlife agencies every morning.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    num: "03",
    icon: <Bell size={22} />,
    title: "Get notified first",
    body: "When a stocking is confirmed for your waterbody, we send you an email — before the weekend crowd shows up.",
    color: "bg-indigo-100 text-indigo-600",
  },
];

const TESTIMONIALS = [
  {
    quote: "Got an alert Tuesday night that Blue Ridge was getting 3,000 rainbows Wednesday morning. Took the day off. Best decision I've made all year.",
    name: "Marcus T.",
    location: "Flagstaff, AZ",
    species: "🎣 Rainbow Trout",
  },
  {
    quote: "I used to drive an hour to the Shenandoah and come back empty. Now I only go when I know it's been stocked. Total game changer.",
    name: "Priya S.",
    location: "Harrisonburg, VA",
    species: "🐟 Brown Trout",
  },
  {
    quote: "As a dad taking two kids fishing, I need a sure thing. FishStockr tells me exactly when and where to go. Kids think I'm a legend.",
    name: "Dave K.",
    location: "Worcester, MA",
    species: "🎣 Steelhead",
  },
];

const FEATURES = [
  { icon: <MapPin size={18} />, title: "43 States Covered",    body: "More state agencies than any other service, updated daily." },
  { icon: <Bell size={18} />,   title: "Same-Day Alerts",      body: "Email notifications within hours of a stocking confirmation." },
  { icon: <Star size={18} />,   title: "Unlimited Favorites",  body: "Watch every waterbody you care about, no caps." },
  { icon: <Fish size={18} />,   title: "8 Species Tracked",    body: "Trout, bass, walleye, catfish, muskie, steelhead and more." },
  { icon: <Clock size={18} />,  title: "14-Day Outlook",       body: "See scheduled and confirmed stockings two weeks out." },
  { icon: <Sparkles size={18} />, title: "Free to Start",      body: "Core alerts are free. No credit card required to sign up." },
];

// ─── Components ───────────────────────────────────────────────────────────────

function NavBar({ mobileOpen, setMobileOpen }: { mobileOpen: boolean; setMobileOpen: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border shadow-sm shadow-blue-900/5">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-blue-600/30">
            <Fish size={16} className="text-white" />
          </div>
          <span className="font-bold text-xl text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: "-0.03em" }}>
            FishStockr
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          {["Features", "States", "Alerts", "Pricing"].map(l => (
            <a key={l} href="#" className="hover:text-foreground transition-colors">{l}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sign in</a>
          <a
            href="#signup"
            className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary/90 transition-colors shadow-md shadow-blue-600/25"
          >
            Get alerts free
          </a>
        </div>

        <button className="md:hidden text-muted-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-5 py-4 space-y-3">
          {["Features", "States", "Alerts", "Pricing"].map(l => (
            <a key={l} href="#" className="block text-sm font-medium text-foreground py-1">{l}</a>
          ))}
          <a href="#signup" className="block bg-primary text-white text-sm font-semibold text-center py-2.5 rounded-xl mt-2">
            Get alerts free
          </a>
        </div>
      )}
    </header>
  );
}

function Hero({ email, setEmail, submitted, onSubmit }: {
  email: string; setEmail: (v: string) => void; submitted: boolean; onSubmit: () => void;
}) {
  return (
    <section className="relative overflow-hidden">
      {/* Background photo with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1551722696-d20b4cb374e2?w=1600&h=900&fit=crop&auto=format"
          alt="Fly fishing on a mountain river at dawn"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/85 via-blue-900/75 to-sky-800/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 pt-24 pb-32 lg:pt-32 lg:pb-40">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Stocking data updated daily from 80+ agencies
          </div>

          <h1 className="text-white mb-5 leading-[1.1]">
            Know exactly when<br />
            <span className="text-sky-300">your lake gets stocked.</span>
          </h1>

          <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-xl">
            FishStockr tracks fish stocking schedules across 43 states and alerts you
            the moment your favorite waterbody is on the list — so you can be there first.
          </p>

          {/* Signup form */}
          <div id="signup">
            {submitted ? (
              <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-5 py-4 text-white max-w-md">
                <CheckCircle size={20} className="text-sky-300 shrink-0" />
                <div>
                  <div className="font-semibold text-sm">You're on the list!</div>
                  <div className="text-blue-200 text-sm">We'll alert you when your waters get stocked.</div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={e => { e.preventDefault(); onSubmit(); }}
                className="flex flex-col sm:flex-row gap-2.5 max-w-md"
              >
                <div className="flex-1 relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-300" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-white/15 backdrop-blur-sm border border-white/25 text-white placeholder:text-blue-300 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-sky-400 hover:bg-sky-300 text-blue-950 font-bold px-5 py-3 rounded-xl text-sm transition-colors whitespace-nowrap shadow-lg shadow-sky-400/30 flex items-center justify-center gap-1.5"
                >
                  Start free <ArrowRight size={15} />
                </button>
              </form>
            )}
            <p className="text-blue-300/70 text-xs mt-2.5 ml-0.5">No credit card · Unsubscribe anytime</p>
          </div>
        </div>
      </div>

      {/* Stats ribbon */}
      <div className="relative bg-white border-y border-border">
        <div className="max-w-6xl mx-auto px-5 py-5 grid grid-cols-3 divide-x divide-border">
          {[
            { value: "43",     label: "States covered" },
            { value: "200K+",  label: "Fish tracked weekly" },
            { value: "80+",    label: "State agencies" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center px-4 text-center">
              <span className="font-bold text-primary text-2xl sm:text-3xl" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                {value}
              </span>
              <span className="text-muted-foreground text-xs sm:text-sm mt-0.5">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LivePreview() {
  const [favs, setFavs] = useState(new Set([0, 2]));

  function toggle(i: number) {
    setFavs(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid lg:grid-cols-[1fr_480px] gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-primary/8 px-3 py-1 rounded-full mb-4">Live stocking feed</span>
            <h2 className="mb-4 text-foreground">See every upcoming stocking in your area</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Browse confirmed and scheduled stockings up to two weeks out.
              Filter by species, state, or date — or just star the waters you fish and let us do the rest.
            </p>
            <ul className="space-y-2.5">
              {[
                "Stocking quantity & average fish size",
                "Confirmed vs. scheduled status",
                "Access type (wade, boat, shore)",
                "Direct link to agency stocking report",
              ].map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                  <CheckCircle size={15} className="text-primary shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Card stack */}
          <div className="space-y-3">
            {UPCOMING.slice(0, 4).map((s, i) => {
              const isFav = favs.has(i);
              const sp = SPECIES_COLORS[s.species] ?? SPECIES_COLORS["Rainbow Trout"];
              return (
                <div
                  key={i}
                  className={`bg-card border rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow ${isFav ? "border-primary/30 ring-1 ring-primary/15" : "border-border"}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-foreground text-sm truncate" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                          {s.waterbody}
                        </div>
                        <div className="text-muted-foreground text-xs mt-0.5 flex items-center gap-1">
                          <MapPin size={10} /> {s.state} · {s.date}
                          {s.daysOut <= 5 && (
                            <span className="ml-1.5 bg-primary/10 text-primary text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                              {s.daysOut === 0 ? "Today!" : s.daysOut === 1 ? "Tomorrow" : `${s.daysOut} days`}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => toggle(i)}
                        className={`shrink-0 mt-0.5 transition-colors ${isFav ? "text-amber-400" : "text-muted-foreground/40 hover:text-amber-300"}`}
                      >
                        <Star size={16} fill={isFav ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${sp.text} ${sp.bg}`}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: sp.dot }} />
                        {s.species}
                      </span>
                      <span className="text-muted-foreground text-xs">{s.qty.toLocaleString()} fish</span>
                      <span className={`text-xs font-medium ${s.status === "Confirmed" ? "text-emerald-600" : "text-muted-foreground"}`}>
                        {s.status === "Confirmed" ? "✓ " : "○ "}{s.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            <p className="text-center text-xs text-muted-foreground pt-1">★ your favorites to get alerted when they're stocked</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-20 bg-white border-y border-border">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-primary/8 px-3 py-1 rounded-full mb-4">How it works</span>
          <h2 className="text-foreground">Ready in 60 seconds</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map(step => (
            <div key={step.num} className="relative">
              <div className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center mb-5 shadow-sm`}>
                {step.icon}
              </div>
              <div className="text-xs font-bold tracking-widest text-muted-foreground/50 mb-2">{step.num}</div>
              <h3 className="text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpeciesGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-primary/8 px-3 py-1 rounded-full mb-4">Species tracked</span>
            <h2 className="text-foreground mb-3">Whatever you're chasing, we've got it</h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              From hatchery rainbows to trophy-size walleye. FishStockr tracks 8 species
              across all major stocking programs.
            </p>
          </div>
          <div />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {Object.entries(SPECIES_COLORS).map(([species, cfg]) => (
            <div
              key={species}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default`}
            >
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: cfg.dot }} />
              <span className="text-sm font-medium text-foreground">{species}</span>
            </div>
          ))}
        </div>

        {/* Landscape photo strip */}
        <div className="mt-12 rounded-3xl overflow-hidden h-56 md:h-72 relative">
          <img
            src="https://images.unsplash.com/photo-1690767961675-71b35ec0d6f2?w=1400&h=500&fit=crop&auto=format"
            alt="Scenic mountain lake perfect for fishing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 via-blue-900/20 to-transparent flex items-center">
            <div className="px-8 md:px-12">
              <div className="text-white font-bold text-2xl md:text-3xl mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                43 states. One app.
              </div>
              <div className="text-blue-200 text-sm md:text-base">Never miss a stocking again.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatesGrid() {
  return (
    <section className="py-20 bg-white border-y border-border">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-primary/8 px-3 py-1 rounded-full mb-4">Coverage</span>
          <h2 className="text-foreground mb-3">Stocking data from sea to shining sea</h2>
          <p className="text-muted-foreground text-base max-w-md mx-auto">
            We pull directly from official fish & wildlife agency databases — not scraped, not estimated.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {STATES.map(st => (
            <div
              key={st}
              className="w-12 h-10 bg-primary/8 hover:bg-primary/15 border border-primary/15 rounded-xl flex items-center justify-center text-xs font-bold text-primary transition-colors cursor-default"
            >
              {st}
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">More states added regularly · Last updated Jun 2026</p>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-primary/8 px-3 py-1 rounded-full mb-4">Features</span>
          <h2 className="text-foreground">Everything you need, nothing you don't</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-xl bg-primary/8 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/12 transition-colors">
                {f.icon}
              </div>
              <h4 className="font-semibold text-foreground mb-1.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{f.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-white mb-3">Anglers who stopped guessing</h2>
          <p className="text-blue-200 text-base">Real people, real catches.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6">
              <div className="text-4xl mb-4 opacity-40 text-white font-serif leading-none">"</div>
              <p className="text-white/90 text-sm leading-relaxed mb-5">{t.quote}</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{t.name}</div>
                  <div className="text-blue-300 text-xs">{t.location}</div>
                </div>
                <span className="text-xs bg-white/15 text-white/80 px-2.5 py-1 rounded-full">{t.species}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ email, setEmail, submitted, onSubmit }: {
  email: string; setEmail: (v: string) => void; submitted: boolean; onSubmit: () => void;
}) {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-2xl mx-auto px-5 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-600/25">
          <Fish size={28} className="text-white" />
        </div>
        <h2 className="text-foreground mb-4">Your next great catch starts here</h2>
        <p className="text-muted-foreground text-lg mb-8">
          Join anglers who always know when the fish arrive. Free to start — no credit card needed.
        </p>
        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4">
            <CheckCircle size={20} className="text-emerald-600" />
            <span className="text-emerald-800 font-medium text-sm">You're on the list — we'll alert you when your waters get stocked!</span>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); onSubmit(); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-blue-600/25 whitespace-nowrap flex items-center justify-center gap-1.5"
            >
              Get free alerts <ArrowRight size={15} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-border py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-primary flex items-center justify-center">
            <Fish size={14} className="text-white" />
          </div>
          <span className="font-bold text-base text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>FishStockr</span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {["Features", "States Covered", "Privacy Policy", "Terms of Service", "Contact"].map(l => (
            <a key={l} href="#" className="hover:text-foreground transition-colors">{l}</a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">© 2026 FishStockr · Not affiliated with any state agency</p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSubmit() {
    if (email) setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <Hero email={email} setEmail={setEmail} submitted={submitted} onSubmit={handleSubmit} />
      <LivePreview />
      <HowItWorks />
      <SpeciesGrid />
      <StatesGrid />
      <Features />
      <Testimonials />
      <FinalCTA email={email} setEmail={setEmail} submitted={submitted} onSubmit={handleSubmit} />
      <Footer />
    </div>
  );
}
