"use client";

import { useEffect, useState } from "react";
import {
  Phone, Menu, Building2, BedDouble, LayoutGrid, Activity, Globe, Play, CircleHelp, RotateCw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Item {
  icon: LucideIcon;
  label: string;        // pill under the active icon
  title: string;        // centre of the ring
  sub: string;          // small text in the centre
  tag: string;          // right tag on the info card
  desc: string;
  back: string;         // text shown when the card is flipped
}

// Clockwise order, starting just left of the top.
const ITEMS: Item[] = [
  { icon: Phone, label: "Register & Support", title: "Register & Support", sub: "24/7 Help Desk", tag: "24/7 Help Desk",
    desc: "Use the registration form to get started, or sign in to an existing workspace. Our team is here to help.",
    back: "Call or WhatsApp our onboarding desk any time. Average first response: under 5 minutes." },
  { icon: Menu, label: "Quick Navigation", title: "Quick Navigation", sub: "5 Links • EN / HI / MR", tag: "5 Links • EN / HI / MR",
    desc: "Top bar with module links, instant language switch, portal login and registration.",
    back: "Switch between English, Hindi and Marathi at any time without losing your form progress." },
  { icon: Building2, label: "Hospital Engine", title: "Hospital Engine", sub: "Triage → Discharge", tag: "Triage → Discharge",
    desc: "Unified operating system covering live tokens, voice prescriptions, assist, beds and lab portals.",
    back: "One patient record flows from triage to billing to discharge summary." },
  { icon: BedDouble, label: "Clinical & Ops Suite", title: "Clinical & Ops Suite", sub: "48 / 60 Beds Occupied", tag: "48 / 60 Beds Occupied",
    desc: "Symptom-based diagnosis assist, live bed & ward occupancy, voice clinical notes and multi-role logins.",
    back: "Role-based access for doctors, nurses, front-desk, pharmacy and lab staff." },
  { icon: LayoutGrid, label: "30+ Modules", title: "30+ Modules", sub: "5 Categories", tag: "5 Categories",
    desc: "OPD & queue, clinical care, hospital ops & lab, tele-OPD & messaging, analytics & wellness — all unlocked.",
    back: "Turn modules on or off per branch. Pay only for what your facility uses." },
  { icon: Globe, label: "Multilingual", title: "Multilingual", sub: "EN • HI • MR", tag: "3 Languages",
    desc: "Prescriptions, receipts and patient alerts printed and sent in the patient's preferred language.",
    back: "Secondary language defaults to Marathi and can be changed any time." },
  { icon: Activity, label: "Live Vitals", title: "Live Vitals", sub: "Real-time charts", tag: "Real-time",
    desc: "Capture and chart vitals at the bedside and flag deterioration early with configurable alerts.",
    back: "Alerts via SMS and WhatsApp to the on-call doctor." },
  { icon: Play, label: "Product Tour", title: "Product Tour", sub: "2 min walkthrough", tag: "2 min",
    desc: "Watch a short walkthrough of the platform before you register.",
    back: "Book a live demo with a specialist for your facility type." },
  { icon: CircleHelp, label: "Help Centre", title: "Help Centre", sub: "Guides & FAQs", tag: "FAQ",
    desc: "Step-by-step guides for documents, registration numbers and location pinning.",
    back: "Keep your registration certificate and doctor MMC number handy." },
];

const RADIUS = 125;
const SIZE = 330;

export default function OrbitNav({ progress, city = "Maharashtra" }: { progress: number; city?: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => { setActive((a) => (a + 1) % ITEMS.length); setFlipped(false); }, 3200);
    return () => clearInterval(t);
  }, [paused]);

  const item = ITEMS[active];
  const Icon = item.icon;
  const C = 2 * Math.PI * 58; // progress ring circumference (r = 58)

  return (
    <aside
      className="rounded-3xl border border-white/80 bg-white/60 p-5 shadow-sm backdrop-blur"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Orbit */}
      <div className="relative mx-auto" style={{ width: SIZE, height: SIZE, maxWidth: "100%" }}>
        {/* dotted orbit track */}
        <div className="absolute inset-[22px] rounded-full border border-dashed border-brand-500/20" />

        {/* centre disc + progress ring */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
            <circle cx="70" cy="70" r="58" fill="none" stroke="#ddd6fe" strokeWidth="5" />
            <circle
              cx="70" cy="70" r="58" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - progress / 100)}
              style={{ transition: "stroke-dashoffset .5s ease" }}
            />
          </svg>
          <div
            key={active}
            className="animate-pop absolute inset-[10px] grid place-items-center rounded-full bg-gradient-to-br from-brand-700 to-brand-900 p-3 text-center text-white shadow-lg"
          >
            <div className="flex flex-col items-center gap-0.5">
              <Icon size={20} />
              <span className="text-[11px] font-semibold leading-tight">{item.title}</span>
              <span className="text-[8px] leading-tight text-white/70">{item.sub}</span>
            </div>
          </div>
        </div>

        {/* orbiting icons */}
        {ITEMS.map((it, i) => {
          const angle = ((-90 + (i - 1) * (360 / ITEMS.length)) * Math.PI) / 180;
          const x = SIZE / 2 + RADIUS * Math.cos(angle);
          const y = SIZE / 2 + RADIUS * Math.sin(angle);
          const I = it.icon;
          const on = i === active;
          return (
            <button
              key={it.label}
              type="button"
              aria-label={it.label}
              onClick={() => { setActive(i); setFlipped(false); }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: x, top: y }}
            >
              <span
                className={`grid place-items-center rounded-xl transition-all duration-300 ${
                  on ? "h-11 w-11 bg-brand-600 text-white shadow-lg shadow-brand-500/40"
                     : "h-8 w-8 text-slate-500 hover:text-brand-600"
                }`}
              >
                <I size={on ? 18 : 16} />
              </span>
              {on && (
                <span className="animate-pop absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-900 px-2 py-0.5 text-[9px] font-semibold text-white">
                  {it.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Info card */}
      <div className="mt-4 rounded-2xl border border-black/5 bg-white/80 p-4">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-brand-700">
          <span className="flex items-center gap-1.5"><Icon size={13} /> {item.label}</span>
          <span className="font-medium normal-case text-slate-400">{item.tag}</span>
        </div>
        <p key={`${active}-${flipped}`} className="animate-pop mt-2 min-h-[3.2rem] text-xs leading-relaxed text-slate-600">
          {flipped ? item.back : item.desc}
        </p>
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Your Clinic • {city} • {progress}% done</span>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex items-center gap-1 rounded-full bg-brand-900 px-3 py-1 font-medium text-white hover:bg-brand-700"
          >
            <RotateCw size={11} /> Flip
          </button>
        </div>
      </div>
    </aside>
  );
}
