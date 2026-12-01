import { useState, useRef, lazy, Suspense } from "react";
import {
  Menu,
  Search,
  Calendar,
  Clock,
  IndianRupee,
  BedDouble,
  Utensils,
  Car,
  RefreshCw,
  Loader2,
  Check,
  MapPin,
} from "lucide-react";
import TiltCard from "./components/TiltCard.jsx";

const Globe3DView = lazy(() => import("./components/Globe3DView.jsx"));

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/blend`;
const SWAP_URL = `${BASE_URL}/api/swap-activity`;

const COASTAL_BACKDROP =
  "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1800&q=80";

const CLIMATE_OPTIONS = [
  { value: "cold", label: "Cold" },
  { value: "pleasant", label: "Pleasant" },
  { value: "tropical", label: "Tropical" },
];

const TERRAIN_OPTIONS = [
  { value: "mountains", label: "Mountains" },
  { value: "beaches", label: "Beaches" },
  { value: "both", label: "Both" },
];

const BUDGET_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const VIBE_OPTIONS = [
  { value: "adventure", label: "Adventure" },
  { value: "relaxation", label: "Relaxation" },
  { value: "culture", label: "Culture" },
  { value: "nightlife", label: "Nightlife" },
];

const HOTEL_OPTIONS = [
  { value: "hostel", label: "Hostel (₹1,500/night)" },
  { value: "boutique", label: "Boutique (₹4,500/night)" },
  { value: "resort", label: "Resort (₹10,000/night)" },
];

const FOOD_OPTIONS = [
  { value: "street-food", label: "Street Food (₹800/day)" },
  { value: "veg-vegan", label: "Veg / Vegan (₹1,200/day)" },
  { value: "local-cuisine", label: "Local Cuisine (₹1,500/day)" },
  { value: "fine-dining", label: "Fine Dining (₹3,500/day)" },
];

const CAB_OPTIONS = [
  { value: "public-transit", label: "Public Transit (₹400/day)" },
  { value: "scooter-rental", label: "Scooter Rental (₹800/day)" },
  { value: "private-cab", label: "Private Cab (₹2,500/day)" },
];

const PRESETS = [
  {
    label: "Mountains × Beaches",
    p1: {
      name: "Alex",
      climate: "cold",
      terrain: "mountains",
      budget: "medium",
      vibe: "adventure",
      hotel: "hostel",
      food: "street-food",
      cab: "scooter-rental",
      veto: "",
      mustHave: "waterfall",
    },
    p2: {
      name: "Sam",
      climate: "tropical",
      terrain: "beaches",
      budget: "medium",
      vibe: "relaxation",
      hotel: "resort",
      food: "local-cuisine",
      cab: "private-cab",
      veto: "leh",
      mustHave: "spa",
    },
    days: 4,
  },
  {
    label: "Culture × Nightlife",
    p1: {
      name: "Maya",
      climate: "pleasant",
      terrain: "both",
      budget: "high",
      vibe: "culture",
      hotel: "boutique",
      food: "veg-vegan",
      cab: "public-transit",
      veto: "",
      mustHave: "heritage",
    },
    p2: {
      name: "Rohan",
      climate: "tropical",
      terrain: "beaches",
      budget: "medium",
      vibe: "nightlife",
      hotel: "resort",
      food: "fine-dining",
      cab: "private-cab",
      veto: "cold",
      mustHave: "sunset",
    },
    days: 5,
  },
];

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

function LoaderBox({ label = "Loading 3D View..." }) {
  return (
    <div className="w-full h-[290px] flex flex-col items-center justify-center gap-2 text-[#8C735B]">
      <Loader2 className="w-5 h-5 animate-spin text-[#4A3B2C]" />
      <span className="text-[11px] uppercase tracking-[0.22em]">{label}</span>
    </div>
  );
}

function PillSelector({ label, options, value, onChange, cols = 3 }) {
  const gridCols =
    cols === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3";

  return (
    <div>
      <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C735B] mb-2">
        {label}
      </label>
      <div className={`grid ${gridCols} gap-2`}>
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`py-2 px-2.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                active
                  ? "bg-[#4A3B2C] text-[#FAF6F0] border-[#4A3B2C] shadow-sm"
                  : "bg-[#EDE4D7]/60 text-[#4A3B2C] border-[#D6C8B8] hover:border-[#8C735B] hover:bg-[#EDE4D7]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EditorialPreferenceCard({ badgeNumber, title, person, onChange }) {
  const update = (field, val) => onChange({ ...person, [field]: val });

  return (
    <div className="relative rounded-3xl bg-[#FAF6F0]/95 border border-[#D6C8B8] shadow-[0_14px_38px_rgba(56,43,30,0.08)] p-6 sm:p-8 pt-9">
      {/* Circular Espresso Badge overlapping top center edge */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#4A3B2C] text-[#FAF6F0] flex items-center justify-center font-editorial text-lg font-semibold shadow-md">
        {badgeNumber}
      </div>

      <div className="text-center mb-6 pb-4 border-b border-[#D6C8B8]/70">
        <h2 className="font-editorial text-3xl font-semibold text-[#382B1E]">{title}</h2>
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#8C735B] mt-1">
          Traveler Preferences
        </p>
      </div>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C735B] mb-1.5">
            Name
          </label>
          <input
            type="text"
            value={person.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={title}
            className="w-full rounded-xl bg-[#EDE4D7]/55 border border-[#D6C8B8] px-3.5 py-2.5 text-sm text-[#382B1E] placeholder-[#8C735B]/70 outline-none focus:border-[#4A3B2C] focus:bg-[#FAF6F0] transition"
          />
        </div>

        <PillSelector
          label="Climate"
          options={CLIMATE_OPTIONS}
          value={person.climate}
          onChange={(v) => update("climate", v)}
        />

        <PillSelector
          label="Terrain"
          options={TERRAIN_OPTIONS}
          value={person.terrain}
          onChange={(v) => update("terrain", v)}
        />

        <PillSelector
          label="Budget"
          options={BUDGET_OPTIONS}
          value={person.budget}
          onChange={(v) => update("budget", v)}
        />

        <PillSelector
          label="Vibe"
          options={VIBE_OPTIONS}
          value={person.vibe}
          onChange={(v) => update("vibe", v)}
          cols={4}
        />

        {/* Hotel, Food, Cab */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B] mb-1.5">
              Hotel
            </label>
            <select
              value={person.hotel}
              onChange={(e) => update("hotel", e.target.value)}
              className="w-full rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] px-2.5 py-2 text-xs text-[#382B1E] outline-none focus:border-[#4A3B2C] cursor-pointer"
            >
              {HOTEL_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B] mb-1.5">
              Food
            </label>
            <select
              value={person.food}
              onChange={(e) => update("food", e.target.value)}
              className="w-full rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] px-2.5 py-2 text-xs text-[#382B1E] outline-none focus:border-[#4A3B2C] cursor-pointer"
            >
              {FOOD_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B] mb-1.5">
              Cab
            </label>
            <select
              value={person.cab}
              onChange={(e) => update("cab", e.target.value)}
              className="w-full rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] px-2.5 py-2 text-xs text-[#382B1E] outline-none focus:border-[#4A3B2C] cursor-pointer"
            >
              {CAB_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Veto & Must-Have */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B] mb-1.5">
              Veto (Dealbreaker)
            </label>
            <input
              type="text"
              value={person.veto || ""}
              onChange={(e) => update("veto", e.target.value)}
              placeholder="e.g. cold, goa, high"
              className="w-full rounded-xl bg-[#EDE4D7]/55 border border-[#D6C8B8] px-3 py-2 text-xs text-[#382B1E] placeholder-[#8C735B]/70 outline-none focus:border-[#4A3B2C] focus:bg-[#FAF6F0] transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B] mb-1.5">
              Must-Have
            </label>
            <input
              type="text"
              value={person.mustHave || ""}
              onChange={(e) => update("mustHave", e.target.value)}
              placeholder="e.g. waterfall, spa, trek"
              className="w-full rounded-xl bg-[#EDE4D7]/55 border border-[#D6C8B8] px-3 py-2 text-xs text-[#382B1E] placeholder-[#8C735B]/70 outline-none focus:border-[#4A3B2C] focus:bg-[#FAF6F0] transition"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PostcardDestinationCard({ dest, rank, isSelected, p1Name, p2Name, onSelect }) {
  return (
    <TiltCard maxTilt={9} className="rounded-3xl">
      <button
        type="button"
        onClick={onSelect}
        className={`w-full group relative text-center rounded-3xl bg-[#FAF6F0] border p-5 sm:p-6 pt-8 transition-all flex flex-col cursor-pointer shadow-lg ${
          isSelected
            ? "border-[#4A3B2C] ring-2 ring-[#4A3B2C]/30 shadow-[0_20px_44px_rgba(56,43,30,0.16)]"
            : "border-[#D6C8B8] hover:border-[#8C735B]"
        }`}
      >
        {/* Circular Dark Espresso Badge (1-5) */}
        <div
          className={`absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full flex items-center justify-center font-editorial text-lg font-semibold shadow-md transition ${
            isSelected
              ? "bg-[#382B1E] text-[#FAF6F0] scale-110"
              : "bg-[#4A3B2C] text-[#FAF6F0]"
          }`}
        >
          {rank}
        </div>

        {/* Large Serif Title & Romantic Subtitle */}
        <h3 className="font-editorial text-3xl font-semibold text-[#382B1E] leading-tight">
          {dest.name}
        </h3>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C735B] mt-0.5">
          {dest.country}
        </p>
        <p className="text-xs text-[#4A3B2C]/85 mt-2 line-clamp-2 min-h-[2.2rem] px-1 leading-relaxed">
          {dest.tagline}
        </p>

        {/* Mini Browser-Style Preview Frame matching reference image */}
        <div className="mt-4 rounded-2xl border border-[#D6C8B8] bg-white/90 overflow-hidden shadow-xs text-left">
          <div className="flex items-center justify-between px-3 py-2 border-b border-[#EDE4D7] bg-[#FAF6F0]">
            <Menu className="w-3.5 h-3.5 text-[#4A3B2C]" />
            <div className="flex items-center gap-2 text-[10px] tracking-[0.12em] uppercase font-semibold text-[#382B1E]">
              <span>Harmony {dest.harmonyScore}%</span>
              <span className="text-[#8C735B]">•</span>
              <span className="text-[#4A3B2C] font-medium normal-case tracking-normal">
                {p1Name} {dest.person1Score}% / {p2Name} {dest.person2Score}%
              </span>
            </div>
            <Search className="w-3.5 h-3.5 text-[#4A3B2C]" />
          </div>

          <div className="relative h-40 w-full bg-[#EDE4D7] overflow-hidden p-2">
            <img
              src={dest.imageUrl}
              alt={`${dest.name}, ${dest.country}`}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </button>
    </TiltCard>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState("input");
  const [person1, setPerson1] = useState(PRESETS[0].p1);
  const [person2, setPerson2] = useState(PRESETS[0].p2);
  const [days, setDays] = useState(4);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [swappingKey, setSwappingKey] = useState(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const detailsRef = useRef(null);

  const handleBlend = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ person1, person2, days }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Server responded with ${res.status}`);
      }

      const data = await res.json();
      setResult(data);
      setSelectedIndex(0);
      setActiveScreen("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err.message || "Could not connect to the server. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSwapActivity = async (dayNum, actIdx, act) => {
    const dest = result?.topDestinations?.[selectedIndex];
    if (!dest) return;
    const key = `${dayNum}-${actIdx}`;
    setSwappingKey(key);

    try {
      const existingTitles = (dest.blendedItinerary || dest.itinerary).flatMap((d) =>
        d.activities.map((a) => a.title)
      );

      const res = await fetch(SWAP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationId: dest.id,
          personKey: act.pickedFor,
          currentTitle: act.title,
          timeOfDay: act.timeOfDay,
          travelerName: act.forPerson,
          preferredVibe: act.pickedFor === "person1" ? person1.vibe : person2.vibe,
          excludeTitles: existingTitles,
        }),
      });
      if (!res.ok) return;
      const data = await res.json();

      setResult((prev) => {
        if (!prev) return prev;
        const updatedTop = prev.topDestinations.map((item, idx) => {
          if (idx !== selectedIndex) return item;
          const updatedPlan = (item.blendedItinerary || item.itinerary).map((d) => {
            if (d.day !== dayNum) return d;
            return {
              ...d,
              activities: d.activities.map((a, i) => (i === actIdx ? data.swappedActivity : a)),
            };
          });
          return { ...item, blendedItinerary: updatedPlan, itinerary: updatedPlan };
        });
        return { ...prev, topDestinations: updatedTop };
      });
    } finally {
      setSwappingKey(null);
    }
  };

  const handleSelectCard = (idx) => {
    setSelectedIndex(idx);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleSaveTripForLater = async () => {
    const dest = result?.topDestinations?.[selectedIndex];
    if (!dest) return;

    const p1 = result?.travelers?.person1?.name || person1.name || "Person 1";
    const p2 = result?.travelers?.person2?.name || person2.name || "Person 2";
    const lines = [
      `✦ DREAM TRIP BLENDER — ${dest.name.toUpperCase()}, ${dest.country.toUpperCase()} (${result.days} Days)`,
      `Travelers: ${p1} (${dest.person1Score}%) & ${p2} (${dest.person2Score}%) — Harmony: ${dest.harmonyScore}%`,
      `Stay: ${dest.logisticsBlend?.recommendedHotel?.label} (${formatINR(dest.logisticsBlend?.detailedCostBreakdown?.hotelTotal)})`,
      `Transport: ${dest.logisticsBlend?.recommendedTransport?.label} (${formatINR(dest.logisticsBlend?.detailedCostBreakdown?.cabTotal)})`,
      `Grand Total for 2: ${formatINR(dest.totalCostEstimate)}`,
      "",
      "Blended Itinerary:",
      ...(dest.blendedItinerary || dest.itinerary).map(
        (d) =>
          `Day ${d.day}: ` +
          d.activities.map((a) => `${a.timeOfDay}: ${a.title} (${a.tag})`).join(" | ")
      ),
    ];

    await navigator.clipboard?.writeText(lines.join("\n")).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2400);
  };

  const applyPreset = (preset) => {
    setPerson1(preset.p1);
    setPerson2(preset.p2);
    setDays(preset.days);
  };

  const selectedDest = result?.topDestinations?.[selectedIndex] || null;
  const p1Name = result?.travelers?.person1?.name || person1.name || "Person 1";
  const p2Name = result?.travelers?.person2?.name || person2.name || "Person 2";

  const topTwo = result?.topDestinations?.slice(0, 2) || [];
  const nextThree = result?.topDestinations?.slice(2, 5) || [];

  return (
    <div className="min-h-screen bg-[#EDE4D7] text-[#382B1E] relative overflow-x-hidden">
      {/* Full-bleed Soft-Washed Coastal Backdrop with Warm Cream Gradient Overlay */}
      <div className="pointer-events-none fixed inset-0">
        <img
          src={COASTAL_BACKDROP}
          alt=""
          className="w-full h-full object-cover object-top opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(250,246,240,0.62) 0%, rgba(237,228,215,0.82) 48%, rgba(237,228,215,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Centered Editorial Brand Header */}
        <header className="relative text-center mb-10">
          {/* Top-right handwritten Caveat accent */}
          <div className="hidden md:block absolute right-0 -top-1 rotate-6 text-right select-none">
            <p className="font-handwriting text-2xl text-[#4A3B2C] leading-tight">
              Collect
              <br />
              Moments,
              <br />
              Not Things ♡
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-1.5">
            <span className="h-px w-14 sm:w-24 bg-[#8C735B]/60" />
            <span className="text-xs sm:text-sm tracking-[0.34em] uppercase font-medium text-[#4A3B2C]">
              Dream Trip Blender
            </span>
            <span className="h-px w-14 sm:w-24 bg-[#8C735B]/60" />
          </div>
          <p className="text-[10px] sm:text-[11px] tracking-[0.42em] uppercase text-[#8C735B] mb-3">
            Travel Edit
          </p>

          <div className="text-[#4A3B2C] text-base mb-2 select-none">✦</div>

          {activeScreen === "input" ? (
            <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-tight text-[#382B1E] leading-[1.06] max-w-3xl mx-auto">
              Blend Two Worlds Into One{" "}
              <span className="italic font-normal">Unforgettable Journey</span>{" "}
              <span className="text-2xl sm:text-3xl align-middle text-[#4A3B2C]">✦</span>
            </h1>
          ) : (
            <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-tight text-[#382B1E] leading-[1.06] max-w-3xl mx-auto">
              5 Curated Escapes for{" "}
              <span className="italic font-normal">
                {p1Name} &amp; {p2Name}
              </span>{" "}
              <span className="text-2xl sm:text-3xl align-middle text-[#4A3B2C]">✦</span>
            </h1>
          )}

          <p className="mt-4 text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#4A3B2C] font-medium">
            Explore &nbsp;•&nbsp; Plan &nbsp;•&nbsp; Dream
          </p>
        </header>

        {/* ==================== SCREEN 1: EDITORIAL PREFERENCE BLENDER ==================== */}
        {activeScreen === "input" && (
          <div className="space-y-8">
            {/* Subtle Curated Pairing Quick-Fills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C735B] mr-1">
                Quick Pairings:
              </span>
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="text-[11px] px-3.5 py-1 rounded-full bg-[#FAF6F0]/85 border border-[#D6C8B8] text-[#4A3B2C] hover:bg-[#4A3B2C] hover:text-[#FAF6F0] transition cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleBlend} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <EditorialPreferenceCard
                  badgeNumber="1"
                  title="Person One"
                  person={person1}
                  onChange={setPerson1}
                />
                <EditorialPreferenceCard
                  badgeNumber="2"
                  title="Person Two"
                  person={person2}
                  onChange={setPerson2}
                />
              </div>

              {/* Trip Days & Centered Primary Espresso Pill CTA Flanked by ✦ */}
              <div className="max-w-xl mx-auto rounded-3xl bg-[#FAF6F0]/95 border border-[#D6C8B8] p-6 shadow-lg space-y-5 text-center">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C735B] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#4A3B2C]" />
                      Trip Days
                    </label>
                    <span className="font-editorial italic text-lg font-semibold text-[#382B1E] bg-[#EDE4D7] border border-[#D6C8B8] px-3.5 py-0.5 rounded-full">
                      {days} Days
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={7}
                    step={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full accent-[#594838] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] tracking-[0.14em] uppercase text-[#8C735B] mt-1">
                    <span>3 days</span>
                    <span>4 days</span>
                    <span>5 days</span>
                    <span>6 days</span>
                    <span>7 days</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <span className="text-[#4A3B2C] text-sm select-none">✦</span>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#594838] hover:bg-[#382B1E] text-[#FAF6F0] rounded-full px-8 py-3.5 tracking-widest uppercase text-xs font-semibold shadow-md transition cursor-pointer disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Blending Your Edit...
                      </>
                    ) : (
                      <>Blend Our Dream Trip →</>
                    )}
                  </button>
                  <span className="text-[#4A3B2C] text-sm select-none">✦</span>
                </div>
              </div>
            </form>

            {error && (
              <div className="max-w-2xl mx-auto rounded-2xl border border-[#8C735B] bg-[#FAF6F0] px-5 py-3.5 text-sm text-[#382B1E] text-center">
                {error}
              </div>
            )}
          </div>
        )}

        {/* ==================== SCREEN 2: SIGNATURE 2-OVER-3 EDITORIAL RESULTS ==================== */}
        {activeScreen === "results" && result && selectedDest && (
          <div className="space-y-12">
            {/* Strict 2-Over-3 Postcard Grid */}
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto">
                {topTwo.map((dest, idx) => (
                  <PostcardDestinationCard
                    key={dest.id}
                    dest={dest}
                    rank={idx + 1}
                    isSelected={selectedIndex === idx}
                    p1Name={p1Name}
                    p2Name={p2Name}
                    onSelect={() => handleSelectCard(idx)}
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {nextThree.map((dest, idx) => {
                  const actualIdx = idx + 2;
                  return (
                    <PostcardDestinationCard
                      key={dest.id}
                      dest={dest}
                      rank={actualIdx + 1}
                      isSelected={selectedIndex === actualIdx}
                      p1Name={p1Name}
                      p2Name={p2Name}
                      onSelect={() => handleSelectCard(actualIdx)}
                    />
                  );
                })}
              </div>
            </div>

            {/* Interactive Detail Section Below the Grid */}
            <section ref={detailsRef} className="space-y-8 pt-4">
              <div className="text-center">
                <span className="text-[#4A3B2C] text-sm">✦</span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#382B1E] mt-1">
                  {selectedDest.name},{" "}
                  <span className="italic font-normal">{selectedDest.country}</span>
                </h2>
                <p className="text-xs uppercase tracking-[0.24em] text-[#8C735B] mt-1">
                  Harmony {selectedDest.harmonyScore}% • {result.days} Days •{" "}
                  {formatINR(selectedDest.totalCostEstimate)} for Two
                </p>
              </div>

              {/* Sepia / Parchment 3D Spinning Globe + Logistics Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                <div className="lg:col-span-6 rounded-3xl bg-[#FAF6F0] border border-[#D6C8B8] shadow-lg p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8C735B] font-semibold">
                      ✦ Flight Arc &amp; Coordinates
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#4A3B2C] font-mono">
                      <MapPin className="w-3.5 h-3.5 text-[#8C735B]" />
                      {selectedDest.coordinates.lat.toFixed(2)},{" "}
                      {selectedDest.coordinates.lng.toFixed(2)}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#EDE4D7]/55 border border-[#D6C8B8]/70 overflow-hidden my-auto">
                    <Suspense fallback={<LoaderBox label="Mounting Vintage 3D Globe..." />}>
                      <Globe3DView
                        destinations={result.topDestinations}
                        selectedIndex={selectedIndex}
                        onSelectIndex={setSelectedIndex}
                      />
                    </Suspense>
                  </div>

                  <p className="text-center text-[11px] uppercase tracking-[0.18em] text-[#8C735B] pt-3">
                    Click any glowing pin or postcard above to rotate the globe
                  </p>
                </div>

                {/* Compromised Hotel, Food & Cab Logistics + INR Cost Breakdown */}
                <TiltCard maxTilt={5} className="lg:col-span-6 rounded-3xl">
                  <div className="h-full rounded-3xl bg-[#FAF6F0] border border-[#D6C8B8] shadow-lg p-6 sm:p-7 space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-[#D6C8B8]/70">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-4 h-4 text-[#4A3B2C]" />
                        <h3 className="font-editorial text-2xl font-semibold text-[#382B1E]">
                          Logistics &amp; INR Cost Breakdown
                        </h3>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.14em] px-3 py-0.5 rounded-full bg-[#EDE4D7] text-[#4A3B2C] border border-[#D6C8B8]">
                        {formatINR(selectedDest.totalCostEstimate)}
                      </span>
                    </div>

                    {selectedDest.logisticsBlend && (
                      <div className="space-y-3">
                        <div className="rounded-2xl bg-[#EDE4D7]/50 border border-[#D6C8B8] p-3.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#382B1E]">
                            <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[10px] text-[#8C735B]">
                              <BedDouble className="w-3.5 h-3.5 text-[#4A3B2C]" />
                              Compromised Stay
                            </span>
                            <span>
                              {formatINR(selectedDest.logisticsBlend.recommendedHotel.nightlyRate)}
                              /night
                            </span>
                          </div>
                          <div className="font-editorial text-lg font-semibold text-[#382B1E] mt-0.5">
                            {selectedDest.logisticsBlend.recommendedHotel.label}
                          </div>
                          <p className="text-xs text-[#4A3B2C]/85 mt-1">
                            {selectedDest.logisticsBlend.recommendedHotel.compromiseNote}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#EDE4D7]/50 border border-[#D6C8B8] p-3.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#382B1E]">
                            <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[10px] text-[#8C735B]">
                              <Car className="w-3.5 h-3.5 text-[#4A3B2C]" />
                              Cab &amp; Commute Plan
                            </span>
                            <span>
                              {formatINR(selectedDest.logisticsBlend.recommendedTransport.dailyRate)}
                              /day
                            </span>
                          </div>
                          <div className="font-editorial text-lg font-semibold text-[#382B1E] mt-0.5">
                            {selectedDest.logisticsBlend.recommendedTransport.label}
                          </div>
                          <p className="text-xs text-[#4A3B2C]/85 mt-1">
                            {selectedDest.logisticsBlend.recommendedTransport.compromiseNote}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#EDE4D7]/50 border border-[#D6C8B8] p-3.5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-semibold text-[#8C735B]">
                              <Utensils className="w-3.5 h-3.5 text-[#4A3B2C]" />
                              Curated Food Spots
                            </span>
                            <span className="text-[11px] text-[#4A3B2C]">
                              {formatINR(selectedDest.logisticsBlend.foodSummary.dailyFoodForTwo)}
                              /day (2)
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {selectedDest.logisticsBlend.recommendedFoodSpots.map((spot) => (
                              <div
                                key={spot.name}
                                className="flex items-start justify-between gap-2 text-xs bg-[#FAF6F0] border border-[#D6C8B8]/70 rounded-xl px-3 py-2"
                              >
                                <div>
                                  <div className="font-semibold text-[#382B1E]">{spot.name}</div>
                                  <div className="text-[11px] text-[#8C735B]">
                                    {spot.mustTry || spot.specialty}
                                  </div>
                                </div>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EDE4D7] text-[#4A3B2C] shrink-0">
                                  {spot.recommendedFor}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Itemized INR Ledger */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center">
                      <div className="rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] p-2.5">
                        <div className="text-[10px] uppercase tracking-wider text-[#8C735B]">
                          Hotel
                        </div>
                        <div className="text-sm font-semibold text-[#382B1E] mt-0.5">
                          {formatINR(
                            selectedDest.logisticsBlend?.detailedCostBreakdown?.hotelTotal ??
                              selectedDest.costBreakdown.accommodation
                          )}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] p-2.5">
                        <div className="text-[10px] uppercase tracking-wider text-[#8C735B]">
                          Food
                        </div>
                        <div className="text-sm font-semibold text-[#382B1E] mt-0.5">
                          {formatINR(
                            selectedDest.logisticsBlend?.detailedCostBreakdown?.foodTotal ??
                              selectedDest.costBreakdown.foodAndDining
                          )}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] p-2.5">
                        <div className="text-[10px] uppercase tracking-wider text-[#8C735B]">
                          Cab
                        </div>
                        <div className="text-sm font-semibold text-[#382B1E] mt-0.5">
                          {formatINR(
                            selectedDest.logisticsBlend?.detailedCostBreakdown?.cabTotal ??
                              selectedDest.costBreakdown.localTransport
                          )}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#EDE4D7]/60 border border-[#D6C8B8] p-2.5">
                        <div className="text-[10px] uppercase tracking-wider text-[#8C735B]">
                          Activities
                        </div>
                        <div className="text-sm font-semibold text-[#382B1E] mt-0.5">
                          {formatINR(
                            selectedDest.logisticsBlend?.detailedCostBreakdown?.activitiesTotal ??
                              selectedDest.costBreakdown.activitiesAndSightseeing
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>

              {/* Blended Day-by-Day Itinerary */}
              <div className="rounded-3xl bg-[#FAF6F0] border border-[#D6C8B8] shadow-lg p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-[#D6C8B8]/70">
                  <div>
                    <h3 className="font-editorial text-3xl font-semibold text-[#382B1E]">
                      {result.days}-Day Blended Itinerary
                    </h3>
                    <p className="text-xs text-[#8C735B] mt-0.5">
                      Alternating morning, afternoon &amp; evening picks — swap any activity on demand
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-3 py-1 rounded-full bg-[#4A3B2C] text-[#FAF6F0] font-medium">
                      For {p1Name}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EDE4D7] text-[#382B1E] border border-[#D6C8B8] font-medium">
                      For {p2Name}
                    </span>
                  </div>
                </div>

                <div className="space-y-8">
                  {(selectedDest.blendedItinerary || selectedDest.itinerary).map((dayPlan) => (
                    <div
                      key={dayPlan.day}
                      className="relative pl-6 border-l-2 border-[#D6C8B8] space-y-3"
                    >
                      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#4A3B2C] ring-4 ring-[#FAF6F0]" />
                      <h4 className="font-editorial text-xl font-semibold text-[#382B1E]">
                        {dayPlan.theme}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {dayPlan.activities.map((act, actIdx) => {
                          const isP1 = act.pickedFor === "person1";
                          const isSwapping = swappingKey === `${dayPlan.day}-${actIdx}`;

                          return (
                            <div
                              key={actIdx}
                              className="rounded-2xl border border-[#D6C8B8] bg-[#EDE4D7]/45 p-4 flex flex-col justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C735B]">
                                    <Clock className="w-3 h-3" />
                                    {act.timeOfDay}
                                  </span>
                                  <span
                                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                                      isP1
                                        ? "bg-[#4A3B2C] text-[#FAF6F0]"
                                        : "bg-[#FAF6F0] text-[#4A3B2C] border border-[#D6C8B8]"
                                    }`}
                                  >
                                    {act.tag}
                                  </span>
                                </div>
                                <div className="font-editorial text-lg font-semibold text-[#382B1E] leading-snug">
                                  {act.title}
                                </div>
                                <p className="text-xs text-[#4A3B2C]/85 mt-1.5 leading-relaxed">
                                  {act.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-[#D6C8B8]/60">
                                <span className="text-[10px] uppercase tracking-wider text-[#8C735B]">
                                  {act.vibe}
                                </span>
                                <button
                                  type="button"
                                  disabled={isSwapping}
                                  onClick={() => handleSwapActivity(dayPlan.day, actIdx, act)}
                                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#D6C8B8] text-[#4A3B2C] hover:bg-[#4A3B2C] hover:text-[#FAF6F0] transition cursor-pointer disabled:opacity-50"
                                >
                                  <RefreshCw
                                    className={`w-3 h-3 ${isSwapping ? "animate-spin" : ""}`}
                                  />
                                  Swap Activity
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer CTAs: SAVE THIS TRIP FOR LATER -> + <- EDIT PREFERENCES */}
              <div className="space-y-4 pt-2 pb-4 text-center">
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveScreen("input");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-full px-7 py-3.5 tracking-widest uppercase text-xs font-semibold border border-[#4A3B2C] bg-[#FAF6F0] text-[#4A3B2C] hover:bg-[#EDE4D7] transition cursor-pointer"
                  >
                    ← Edit Preferences
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveTripForLater}
                    className="inline-flex items-center gap-2 bg-[#594838] hover:bg-[#382B1E] text-[#FAF6F0] rounded-full px-8 py-3.5 tracking-widest uppercase text-xs font-semibold shadow-md transition cursor-pointer"
                  >
                    {copiedShare ? (
                      <>
                        <Check className="w-4 h-4" />
                        Trip Saved to Clipboard
                      </>
                    ) : (
                      <>Save This Trip For Later →</>
                    )}
                  </button>
                </div>
                <div className="text-[#4A3B2C] text-base select-none">✦</div>
              </div>
            </section>
          </div>
        )}

        {/* Vintage Swatch Footer */}
        <footer className="mt-10 pt-6 border-t border-[#D6C8B8] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.26em] uppercase text-[#8C735B]">
          <span>✦ Dream Trip Blender • Travel Edit ✦</span>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-[#C8D4E0] border border-[#D6C8B8]" />
            <span className="w-4 h-4 rounded-full bg-[#FAF6F0] border border-[#D6C8B8]" />
            <span className="w-4 h-4 rounded-full bg-[#8C735B]" />
            <span className="w-4 h-4 rounded-full bg-[#4A3B2C]" />
          </div>
        </footer>
      </div>
    </div>
  );
}