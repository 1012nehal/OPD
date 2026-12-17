
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  BedDouble,
  Bell,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Globe,
  HelpCircle,
  History,
  Hospital,
  Languages,
  LayoutGrid,
  MapPin,
  Menu,
  MessageSquare,
  Mic,
  Package,
  PhoneCall,
  Play,
  QrCode,
  Send,
  ShieldAlert,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  UserCheck,
  Users,
  Video,
  X,
} from "lucide-react";

type Language = "EN" | "HI" | "MR";

const UI_COPY: Record<
  Language,
  {
    badge: string;
    headline: string;
    subheadline: string;
    registerBtn: string;
    loginBtn: string;
  }
> = {
  EN: {
    badge: "ALL-IN-ONE MULTI-SPECIALTY HOSPITAL & CLINIC OS",
    headline: "One unified operating system from triage to discharge.",
    subheadline:
      "Orchestrate live token queues, voice-assisted clinical dictation, symptom-based diagnosis support, real-time bed tracking, and dedicated lab portals—plus a free public website for your facility.",
    registerBtn: "Register Your Facility",
    loginBtn: "Portal Login (Multi-Role)",
  },
  HI: {
    badge: "मल्टी-स्पेशियलिटी हॉस्पिटल और क्लिनिक के लिए संपूर्ण प्लेटफॉर्म",
    headline: "पंजीकरण से डिस्चार्ज तक, एक ही स्मार्ट अस्पताल प्रणाली।",
    subheadline:
      "लाइव टोकन क्यू, वॉइस ई-प्रिस्क्रिप्शन, लक्षण-आधारित निदान सहायता, बेड मैनेजमेंट, लैब पोर्टल और आपके क्लिनिक की निःशुल्क वेबसाइट—सब एक साथ।",
    registerBtn: "अस्पताल / क्लिनिक पंजीकरण",
    loginBtn: "पोर्टल लॉगिन (स्टाफ / लैब)",
  },
  MR: {
    badge: "मल्टी-स्पेशालिटी हॉस्पिटल आणि क्लिनिकसाठी आधुनिक प्रणाली",
    headline: "रुग्ण नोंदणीपासून डिस्चार्जपर्यंत, एकच एकत्रित हॉस्पिटल प्लॅटफॉर्म.",
    subheadline:
      "लाईव्ह टोकन रांग, व्हॉइस ई-प्रिस्क्रिप्शन, निदान सहाय्य, बेड मॅनेजमेंट, स्वतंत्र लॅब लॉगिन आणि तुमच्या क्लिनिकची मोफत वेबसाइट.",
    registerBtn: "हॉस्पिटल नोंदणी करा",
    loginBtn: "पोर्टल लॉगिन (स्टाफ / लॅब)",
  },
};

const ORBIT_NODES = [
  {
    id: "quick-nav",
    label: "Quick Navigation",
    sub: "Explore the page",
    detail: "Select any icon on the wheel, or jump straight to a section below.",
    icon: Menu,
    href: null,
  },
  {
    id: "engine",
    label: "Hospital Engine",
    sub: "Platform Overview",
    detail: "One unified operating system for your hospital or clinic, from triage to discharge.",
    icon: Hospital,
    href: "#hospital-engine",
  },
  {
    id: "suite",
    label: "Clinical & Ops Suite",
    sub: "AI, Beds & Voice",
    detail: "Diagnosis assistance, live bed occupancy, voice clinical notes, and multi-role logins.",
    icon: BedDouble,
    href: "#clinical-suite",
  },
  {
    id: "modules",
    label: "30+ Modules",
    sub: "Full Feature Set",
    detail: "Browse OPD, clinical, hospital operations, patient engagement, and analytics modules.",
    icon: LayoutGrid,
    href: "#modules",
  },
  {
    id: "website",
    label: "Free Clinic Website",
    sub: "Included Free",
    detail: "A public website with location, doctor timings, licenses, and recruitments.",
    icon: Globe,
    href: "#clinic-website",
  },
  {
    id: "quiz",
    label: "Health Quiz",
    sub: "Patient Engagement",
    detail: "Try the interactive preventive-health quiz your patients will see.",
    icon: Activity,
    href: "#health-quiz",
  },
  {
    id: "demos",
    label: "Video Demos",
    sub: "Walkthroughs",
    detail: "See the front desk, doctor workspace, and lab portal in action.",
    icon: Play,
    href: "#demos",
  },
  {
    id: "faqs",
    label: "FAQs",
    sub: "Before Onboarding",
    detail: "Answers on logins, the free website, languages, and patient communication.",
    icon: HelpCircle,
    href: "#faqs",
  },
  {
    id: "support",
    label: "Register & Support",
    sub: "Get Started",
    detail: "Register your facility, sign in to your workspace, or contact support.",
    icon: PhoneCall,
    href: "#register-support",
  },
];

const FEATURE_CATEGORIES = [
  {
    id: "opd",
    title: "OPD, Queue & Appointments",
    features: [
      {
        name: "Queue & Token Management",
        desc: "Automated token generation per department with real-time waiting-room TV screen updates.",
        icon: QrCode,
      },
      {
        name: "Appointment Bookings & Scheduled Slots",
        desc: "Conflict-free slot scheduling across multiple doctors, specialties, and clinic branches.",
        icon: CalendarCheck,
      },
      {
        name: "Automated Follow-Ups",
        desc: "One-click follow-up scheduling from consultation screens with automated patient reminders.",
        icon: CalendarClock,
      },
      {
        name: "Visiting Doctor Handling",
        desc: "Manage external consultants, custom OPD timings, session blocks, and payout sharing.",
        icon: UserCheck,
      },
      {
        name: "Emergency Handling",
        desc: "Fast-track triage workflow that bypasses regular queues and alerts on-duty specialists immediately.",
        icon: ShieldAlert,
      },
    ],
  },
  {
    id: "clinical",
    title: "AI Clinical & Patient Care",
    features: [
      {
        name: "Diagnosis & Medicine Assistance",
        desc: "Symptom-driven clinical decision support suggesting probable diagnoses and medication options.",
        icon: Stethoscope,
      },
      {
        name: "Voice Input to Text",
        desc: "Dictate chief complaints, clinical observations, and advice directly into structured fields.",
        icon: Mic,
      },
      {
        name: "Smart E-Prescriptions",
        desc: "Fast drug autocomplete, dosage templates, allergy alerts, and printable/digital Rx sharing.",
        icon: FileText,
      },
      {
        name: "Patient Management & History",
        desc: "Unified UHID profile storing complete longitudinal visit history, vitals, and past treatments.",
        icon: History,
      },
      {
        name: "Vaccination Management",
        desc: "Pediatric & adult immunization charts, batch tracking, and automated due-date notifications.",
        icon: Syringe,
      },
    ],
  },
  {
    id: "hospital",
    title: "Hospital Ops, Beds & Lab",
    features: [
      {
        name: "Real-Time Bed Management",
        desc: "Interactive ward and ICU occupancy board for admissions, bed transfers, and discharge clearance.",
        icon: BedDouble,
      },
      {
        name: "Lab Reports & Dedicated Lab Login",
        desc: "Standalone login for diagnostic labs to receive test orders and publish verified PDF reports.",
        icon: FlaskConical,
      },
      {
        name: "Billing & Payment Tracking",
        desc: "Itemized OPD/IPD invoicing, split payment modes, discounts, pending dues, and GST receipts.",
        icon: CreditCard,
      },
      {
        name: "Pharmacy & Medical Inventory",
        desc: "Track medicine stock, surgical consumables, batch expiry alerts, and automated reorder levels.",
        icon: Package,
      },
      {
        name: "Staff Management & Multi-Login",
        desc: "Role-based portals for Admins, Doctors, Nurses, Receptionists, Pharmacists, and Lab Staff.",
        icon: Users,
      },
    ],
  },
  {
    id: "engagement",
    title: "Tele-OPD, Messaging & Website",
    features: [
      {
        name: "Video OPD (Tele-Consultation)",
        desc: "Built-in browser video consultations with live vitals review and instant e-prescription delivery.",
        icon: Video,
      },
      {
        name: "Two-Way Patient Communication",
        desc: "Secure direct channel for patients and staff to discuss lab reports, dosages, and post-visit care.",
        icon: MessageSquare,
      },
      {
        name: "WhatsApp, SMS & Email Alerts",
        desc: "Automated omnichannel notifications for bookings, live token turn alerts, bills, and lab reports.",
        icon: Send,
      },
      {
        name: "Free Public Website of Clinic",
        desc: "Auto-generated facility website with live Google Maps location, doctor timings, licenses & videos.",
        icon: Globe,
      },
      {
        name: "Recruitments Published on Home Page",
        desc: "Post open doctor, nursing, and hospital staff vacancies directly onto your clinic's public homepage.",
        icon: Briefcase,
      },
    ],
  },
  {
    id: "analytics",
    title: "Analytics, Language & Wellness",
    features: [
      {
        name: "Reports & Business Analysis",
        desc: "Department-wise revenue, doctor turnaround times, patient footfall, and inventory audit reports.",
        icon: FileSpreadsheet,
      },
      {
        name: "Multi-Language Facility",
        desc: "Operate the software and generate patient prescriptions/instructions in regional languages.",
        icon: Languages,
      },
      {
        name: "Real-Time Notifications",
        desc: "Instant in-app alerts for emergency arrivals, lab report uploads, and low-stock warnings.",
        icon: Bell,
      },
      {
        name: "Feedback & Rating System",
        desc: "Collect post-consultation patient ratings and reviews to monitor service quality across departments.",
        icon: Star,
      },
      {
        name: "Healthy Practice Quiz",
        desc: "Interactive preventive-health quizzes for patients to promote wellness habits and engagement.",
        icon: Activity,
      },
    ],
  },
];

const VIDEO_DEMOS = [
  {
    title: "Multi-Department OPD Token & Triage Flow",
    duration: "02:15",
    category: "Front Desk & Queue",
    desc: "See how reception generates tokens, nurses record vitals, and waiting-room screens update live.",
  },
  {
    title: "Voice-to-Text E-Prescription & Symptom Assist",
    duration: "03:05",
    category: "Doctor Workspace",
    desc: "Watch a doctor dictate symptoms, review suggested diagnoses/medicines, and send a multilingual Rx.",
  },
  {
    title: "Lab Portal Login & Free Clinic Website Setup",
    duration: "02:40",
    category: "Diagnostics & Public Site",
    desc: "Explore how lab technicians upload reports and how your clinic's live website & job board go live.",
  },
];

const FAQS = [
  {
    q: "How does the Multi-Login facility work for our hospital and lab?",
    a: "When you register your facility, you get a dedicated Super Admin account. From there, you can create separate role-based logins for Doctors, Visiting Specialists, Nurses, Front-Desk Receptionists, Billing Staff, and Diagnostic Lab Technicians—each seeing only the modules relevant to their role.",
  },
  {
    q: "What is included in the Free Website for our Clinic or Hospital?",
    a: "Every registered facility automatically receives a customizable public microsite displaying your live Google Maps location, real-time doctor OPD timings, NABH/clinical certifications and licenses, facility walkthrough videos, and an active Recruitments board where candidates can apply directly.",
  },
  {
    q: "Can doctors dictate prescriptions in regional languages?",
    a: "Yes. Our Voice-to-Text engine supports clinical dictation and converts notes into structured text, while the Multi-Language facility lets you print patient dosage instructions and care guidelines in multiple languages.",
  },
  {
    q: "How does the Two-Way Communication and WhatsApp/SMS integration work?",
    a: "Patients receive automated WhatsApp, SMS, and Email updates for appointment confirmations, token turns, and lab report availability. They can also use the secure two-way portal to share follow-up queries or external reports directly with your clinical team.",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Language>("EN");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeOrbit, setActiveOrbit] = useState(ORBIT_NODES[0]);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const t = UI_COPY[lang];

  const displayedCategories =
    activeTab === "all"
      ? FEATURE_CATEGORIES
      : FEATURE_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <div className="min-h-screen bg-[#F5F3FF] text-indigo-950">
      {/* Responsive Floating Capsule Top Navigation */}
      <header className="sticky top-3 z-50 mx-auto max-w-7xl px-3 sm:top-4 sm:px-6">
        <div className="rounded-3xl border border-violet-200/80 bg-white/95 px-4 py-2.5 shadow-md shadow-indigo-950/5 backdrop-blur-md sm:rounded-full sm:px-6">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo */}
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-900 to-violet-600 text-white shadow-xs">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-indigo-950 sm:text-xl">
                Aethel <span className="text-violet-600">HMS</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-6 text-sm font-medium text-indigo-900/80 lg:flex">
              <a href="#modules" className="transition hover:text-violet-600">
                Modules
              </a>
              <a href="#clinical-suite" className="transition hover:text-violet-600">
                Clinical AI & Beds
              </a>
              <a href="#clinic-website" className="transition hover:text-violet-600">
                Free Clinic Website
              </a>
              <a href="#demos" className="transition hover:text-violet-600">
                Video Demos
              </a>
              <a href="#faqs" className="transition hover:text-violet-600">
                FAQs
              </a>
            </nav>

            {/* Desktop Controls + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Multi-language pill (Tablet & Desktop) */}
              <div className="hidden items-center gap-1 rounded-full border border-violet-200 bg-violet-50/80 px-2.5 py-1 text-xs font-semibold text-indigo-900 md:flex">
                <Globe className="mr-1 h-3.5 w-3.5 text-violet-600" />
                {(["EN", "HI", "MR"] as Language[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`rounded-full px-2 py-0.5 transition ${
                      lang === code
                        ? "bg-violet-600 text-white"
                        : "text-indigo-900/70 hover:text-indigo-950"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              {/* Login Link (Visible on sm+) */}
              <Link
                href="/login"
                className="hidden rounded-full border border-indigo-200 bg-violet-50/60 px-4 py-2 text-xs font-semibold text-indigo-950 transition hover:border-violet-400 hover:bg-violet-100 sm:inline-block sm:text-sm"
              >
                Portal Login
              </Link>

              {/* Registration Link (Always visible, compact on mobile) */}
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700 sm:px-5 sm:text-sm"
              >
                <span>Register</span>
                <span className="hidden sm:inline">Facility</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200 bg-violet-50 text-indigo-950 lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Collapsible Mobile & Tablet Drawer */}
          {mobileMenuOpen && (
            <div className="mt-3 border-t border-violet-100 pt-3 pb-2 lg:hidden">
              <div className="flex flex-col space-y-2.5 text-sm font-medium text-indigo-950">
                <a
                  href="#modules"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-violet-50"
                >
                  Modules (30+ Facilities)
                </a>
                <a
                  href="#clinical-suite"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-violet-50"
                >
                  Clinical AI & Bed Management
                </a>
                <a
                  href="#clinic-website"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-violet-50"
                >
                  Free Clinic Website & Recruitments
                </a>
                <a
                  href="#demos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-violet-50"
                >
                  Video Demos
                </a>
                <a
                  href="#faqs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-violet-50"
                >
                  FAQs
                </a>
              </div>

              {/* Mobile Language Selector + Portal Login Button */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-violet-100 pt-3">
                <div className="flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold">
                  <Globe className="mr-1 h-3.5 w-3.5 text-violet-600" />
                  {(["EN", "HI", "MR"] as Language[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => setLang(code)}
                      className={`rounded-full px-2.5 py-0.5 transition ${
                        lang === code
                          ? "bg-violet-600 text-white"
                          : "text-indigo-900/70"
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>

                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-indigo-900 bg-indigo-950 px-4 py-2 text-xs font-semibold text-white"
                >
                  Portal Login (Staff / Lab)
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Asymmetric Split Hero Section */}
      <section id="hospital-engine" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline + Dual Entry CTAs */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-violet-100/80 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-indigo-900 uppercase sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-violet-600" />
              {t.badge}
            </span>

            <h1 className="mt-5 font-serif text-3xl leading-[1.14] font-bold tracking-tight text-indigo-950 sm:text-5xl lg:text-[3.35rem]">
              {t.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-indigo-900/75 sm:text-lg">
              {t.subheadline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-700 sm:text-base"
              >
                {t.registerBtn}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-900 sm:text-base"
              >
                {t.loginBtn}
              </Link>
            </div>

            {/* Trust & Capability Highlights */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-violet-200/80 pt-6 text-xs font-semibold text-indigo-900/80 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600" />
                30+ Integrated Modules
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600" />
                Separate Lab & Staff Logins
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600" />
                Free Clinic Website Included
              </span>
            </div>
          </div>

          {/* Right Column: Responsive Care-Loop Hub */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex w-full max-w-lg flex-col items-center rounded-3xl border border-violet-200/90 bg-white p-5 shadow-xl shadow-indigo-950/5 sm:px-14 sm:py-10">
              {/* Mobile Layout (< sm): Compact Interactive Grid so nothing overflows */}
              <div className="w-full sm:hidden">
                <div className="mb-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-indigo-950 to-violet-800 px-4 py-3 text-white">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-violet-200 uppercase">
                      Unified Core
                    </span>
                    <p className="font-serif text-sm font-bold">
                      Integrated Hospital Engine
                    </p>
                  </div>
                  <Sparkles className="h-5 w-5 text-violet-300" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {ORBIT_NODES.map((node) => {
                    const Icon = node.icon;
                    const isSelected = activeOrbit.id === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveOrbit(node)}
                        type="button"
                        aria-pressed={isSelected}
                        className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition first:col-span-2 ${
                          isSelected
                            ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                            : "border-violet-100 bg-violet-50/60 text-indigo-950 hover:border-violet-300"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? "text-white" : "text-violet-600"
                          }`}
                        />
                        <span className="text-xs font-bold leading-tight">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tablet & Desktop Layout (sm+): Circular Navigation Wheel */}
              <div className="relative my-10 hidden h-88 w-88 sm:block lg:h-80 lg:w-80 xl:h-96 xl:w-96">
                {/* Orbit Rings */}
                <div className="absolute inset-0 rounded-full border border-dashed border-violet-300" />
                <div className="absolute inset-10 rounded-full border border-violet-200 bg-violet-50/50" />

                {/* Center Core */}
                <div className="absolute top-1/2 left-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-700 p-3 text-center text-white shadow-lg xl:h-36 xl:w-36">
                  <span className="text-[10px] font-semibold tracking-widest text-violet-200 uppercase">
                    Unified Core
                  </span>
                  <span className="mt-1 font-serif text-sm font-bold leading-tight xl:text-base">
                    Integrated Hospital Engine
                  </span>
                </div>

                {/* Nodes, spaced evenly clockwise from 12 o'clock */}
                {ORBIT_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const isSelected = activeOrbit.id === node.id;
                  const angle = (index * 2 * Math.PI) / ORBIT_NODES.length;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveOrbit(node)}
                      aria-pressed={isSelected}
                      style={{
                        left: `${(50 + 50 * Math.sin(angle)).toFixed(3)}%`,
                        top: `${(50 - 50 * Math.cos(angle)).toFixed(3)}%`,
                      }}
                      className="group absolute flex -translate-x-1/2 -translate-y-6 flex-col items-center rounded-2xl focus:outline-none"
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-md transition group-hover:scale-105 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-violet-600 ${
                          isSelected
                            ? "border-violet-600 bg-violet-600 text-white ring-4 ring-violet-100"
                            : "border-violet-200 bg-white text-indigo-950 group-hover:border-violet-400"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-xs transition ${
                          isSelected
                            ? "bg-indigo-950 text-white"
                            : "border border-violet-200 bg-white/95 text-indigo-950"
                        }`}
                      >
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Node Live Preview Card */}
              <div className="mt-6 w-full rounded-2xl border border-violet-200 bg-violet-50/90 p-4 sm:mt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-indigo-950 uppercase">
                    {activeOrbit.label}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 shadow-2xs">
                    {activeOrbit.sub}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-indigo-900/80 sm:text-sm">
                  {activeOrbit.detail}
                </p>
                {activeOrbit.href ? (
                  <a
                    href={activeOrbit.href}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
                  >
                    Go to {activeOrbit.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ORBIT_NODES.filter((n) => n.href).map((n) => (
                      <a
                        key={n.id}
                        href={n.href!}
                        className="rounded-full border border-violet-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-950 transition hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                      >
                        {n.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento-Box Integrated Clinical & Operations Suite */}
      <section id="clinical-suite" className="scroll-mt-24 border-y border-violet-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
              Integrated Clinical & Operations Suite
            </h2>
            <p className="mt-3 text-sm text-indigo-900/75 sm:text-base">
              Every department—from reception and nursing triage to specialty doctors, diagnostic labs, and ward management—works in real time.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-12">
            {/* Card 1: Symptom-Based Diagnosis & Medicine Assist */}
            <div className="flex flex-col justify-between rounded-3xl border border-violet-200 bg-[#F5F3FF] p-6 md:col-span-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-200/80 px-3 py-1 text-xs font-semibold text-indigo-950">
                  <Sparkles className="h-3.5 w-3.5 text-violet-700" />
                  Clinical Decision Support
                </span>
                <h3 className="mt-4 text-xl font-bold text-indigo-950">
                  Symptom-Based Diagnosis & Medicine Assist
                </h3>
                <p className="mt-2 text-sm text-indigo-900/75">
                  Input patient symptoms to receive probable differential diagnoses, dosage recommendations, and drug interaction alerts.
                </p>
              </div>
              <div className="mt-6 space-y-2.5 rounded-2xl border border-violet-200 bg-white p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-1 text-indigo-900/60">
                  <span>Symptoms: Fever, Dry Cough, SpO₂ 96%</span>
                  <span className="font-semibold text-violet-700">Analyzed</span>
                </div>
                <div className="rounded-lg bg-indigo-50/80 p-2.5 font-medium text-indigo-950">
                  Suggested Diagnosis: Acute Viral Upper Respiratory Infection
                </div>
                <div className="rounded-lg bg-violet-100/80 p-2.5 font-medium text-violet-950">
                  Rx Assist: Paracetamol 650mg SOS + Steam Inhalation
                </div>
              </div>
            </div>

            {/* Card 2: Deep Indigo High-Contrast Live Bed & Ward Occupancy */}
            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-950 p-6 text-white md:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-violet-500/25 px-3 py-1 text-xs font-semibold text-violet-200">
                    Real-Time IPD / Ward Map
                  </span>
                  <span className="text-xs font-medium text-indigo-300">Live Sync</span>
                </div>
                <h3 className="mt-4 text-xl font-bold">
                  Live Bed & Ward Occupancy
                </h3>
                <p className="mt-2 text-sm text-indigo-200">
                  Visual floor-wise tracking across ICU, Emergency, Private Rooms, and General Wards with instant admission and discharge status.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs sm:gap-2.5">
                <div className="rounded-2xl border border-indigo-700/70 bg-indigo-900/70 p-3">
                  <p className="text-indigo-200">ICU Beds</p>
                  <p className="mt-1 text-base font-bold text-amber-300 sm:text-lg">10 / 12</p>
                </div>
                <div className="rounded-2xl border border-indigo-700/70 bg-indigo-900/70 p-3">
                  <p className="text-indigo-200">Emergency</p>
                  <p className="mt-1 text-base font-bold text-rose-300 sm:text-lg">4 / 6</p>
                </div>
                <div className="rounded-2xl border border-indigo-700/70 bg-indigo-900/70 p-3">
                  <p className="text-indigo-200">General</p>
                  <p className="mt-1 text-base font-bold text-violet-300 sm:text-lg">34 / 42</p>
                </div>
              </div>
            </div>

            {/* Card 3: Voice-to-Text Clinical Notes + Multi-Role Login */}
            <div className="flex flex-col justify-between gap-6 md:col-span-4">
              <div className="rounded-3xl border border-violet-200 bg-violet-50/50 p-6 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
                    <Mic className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-indigo-950">Voice-to-Text Clinical Notes</h3>
                    <p className="text-xs text-indigo-900/70">Hands-free dictation in English & regional languages</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-violet-200 bg-white px-3 py-2.5">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-violet-600" />
                  <span className="text-xs font-medium text-indigo-900">
                    “Advise CBC, Lipid Profile, and review after 5 days...”
                  </span>
                </div>
              </div>

              <div className="rounded-3xl border border-violet-200 bg-violet-50/50 p-6 shadow-xs">
                <h3 className="font-bold text-indigo-950">Multi-Role Portal Login</h3>
                <p className="mt-1 text-xs text-indigo-900/75">
                  Dedicated access controls for every hospital & lab team member:
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  {["Hospital Admin", "Doctors", "Nurses", "Reception", "Lab Portal", "Patients"].map(
                    (role) => (
                      <Link
                        key={role}
                        href="/login"
                        className="rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-indigo-950 transition hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                      >
                        {role} →
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 25+ Feature Directory with Category Filter */}
      <section id="modules" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-violet-700 uppercase">
              Complete Hospital & Clinic Package
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
              Every Facility Built Into One Package
            </h2>
          </div>

          {/* Responsive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "all"
                  ? "bg-indigo-950 text-white"
                  : "border border-violet-200 bg-white text-indigo-900 hover:bg-violet-100"
              }`}
            >
              All Modules
            </button>
            {FEATURE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === cat.id
                    ? "bg-violet-600 text-white"
                    : "border border-violet-200 bg-white text-indigo-900 hover:bg-violet-100"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-12 sm:mt-12">
          {displayedCategories.map((category) => (
            <div key={category.id}>
              <h3 className="border-b border-violet-200 pb-3 text-lg font-bold text-indigo-950">
                {category.title}
              </h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.features.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.name}
                      className="rounded-2xl border border-violet-200/80 bg-white p-5 shadow-2xs transition hover:border-violet-400 hover:shadow-md hover:shadow-indigo-950/5"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 text-base font-bold text-indigo-950">{feat.name}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-indigo-900/75">{feat.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free Clinic Website Engine Showcase + Interactive Health Quiz */}
      <section id="clinic-website" className="scroll-mt-24 border-y border-violet-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Free Public Website Details */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-indigo-950">
                <Globe className="h-3.5 w-3.5 text-violet-700" />
                Included Free With Registration
              </span>
              <h2 className="mt-4 font-serif text-2xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                Instant Public Website & Recruitment Portal for Your Hospital
              </h2>
              <p className="mt-4 text-sm text-indigo-900/75 sm:text-base">
                The moment you register your facility, our platform provisions a dedicated, mobile-ready public website synced directly with your internal OPD database:
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-[#F5F3FF] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-950">Live Location & Directions</h4>
                    <p className="mt-1 text-xs text-indigo-900/75">
                      Interactive map pin, emergency helpline, and multi-branch address directory.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-[#F5F3FF] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-950">Live Doctor Timings</h4>
                    <p className="mt-1 text-xs text-indigo-900/75">
                      Auto-updated OPD consultation schedules, visiting specialists, and instant online booking.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-[#F5F3FF] p-4">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-950">Certifications & Licenses</h4>
                    <p className="mt-1 text-xs text-indigo-900/75">
                      Showcase NABH accreditations, clinical registration numbers, and quality badges.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-[#F5F3FF] p-4">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-950">Home Page Recruitments</h4>
                    <p className="mt-1 text-xs text-indigo-900/75">
                      Publish open vacancies for resident doctors, nurses, and lab staff right on your homepage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Healthy Practice Quiz Preview */}
            <div id="health-quiz" className="scroll-mt-24 lg:col-span-5">
              <div className="rounded-3xl border border-violet-200 bg-[#F5F3FF] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                    Patient Engagement Module
                  </span>
                  <Activity className="h-5 w-5 text-violet-700" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-indigo-950">
                  Interactive Healthy Practice Quiz
                </h3>
                <p className="mt-1.5 text-xs text-indigo-900/75">
                  Engage visitors on your clinic website and patient portal with quick preventive-care quizzes:
                </p>

                <div className="mt-5 rounded-2xl border border-violet-200 bg-white p-4">
                  <p className="text-sm font-semibold text-indigo-950">
                    Sample Quiz: What is the ideal normal resting blood pressure range for an adult?
                  </p>
                  <div className="mt-3 space-y-2 text-xs font-medium">
                    {[
                      "Below 120/80 mmHg",
                      "140/95 mmHg",
                      "160/100 mmHg",
                    ].map((opt, idx) => (
                      <button
                        key={opt}
                        onClick={() => setQuizAnswer(idx)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition ${
                          quizAnswer === idx
                            ? idx === 0
                              ? "border-violet-600 bg-violet-100 font-bold text-indigo-950"
                              : "border-rose-400 bg-rose-50 text-rose-900"
                            : "border-violet-100 hover:bg-violet-50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {quizAnswer !== null && (
                    <p className="mt-3 text-xs font-semibold text-violet-800">
                      {quizAnswer === 0
                        ? "✓ Correct! Healthy lifestyle & regular OPD checkups help maintain optimal BP."
                        : "Not quite — normal adult resting blood pressure is below 120/80 mmHg."}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Facilities with Video Demos */}
      <section id="demos" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-violet-700 uppercase">
              Product & Facility Walkthroughs
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-indigo-950 sm:text-3xl">
              Clinic Facilities & Software Video Demos
            </h2>
          </div>
          <Link
            href="/register"
            className="text-sm font-semibold text-violet-700 hover:text-violet-800"
          >
            Create your clinic video showcase →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_DEMOS.map((demo) => (
            <div
              key={demo.title}
              className="group overflow-hidden rounded-3xl border border-violet-200 bg-white shadow-2xs transition hover:shadow-md"
            >
              <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-700 p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-violet-700 shadow-lg transition group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-indigo-950/60 px-3 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur-xs">
                  {demo.category}
                </span>
                <span className="absolute right-3 bottom-3 rounded-md bg-indigo-950/80 px-2 py-0.5 text-xs font-semibold text-white">
                  {demo.duration}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-indigo-950">{demo.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-indigo-900/75">{demo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs & Contact Support Section */}
      <section id="faqs" className="scroll-mt-24 border-t border-violet-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-violet-700 uppercase">
              <HelpCircle className="h-4 w-4" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-indigo-950 sm:text-3xl">
              Everything You Need to Know Before Onboarding
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-violet-200 bg-[#F5F3FF] px-5 py-4"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-indigo-950 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-violet-600 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-indigo-900/80">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Banner */}
      <section id="register-support" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-indigo-900 to-violet-800 px-6 py-10 text-white shadow-xl sm:px-10 lg:flex-row lg:px-14 lg:py-12">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="font-serif text-2xl font-bold tracking-tight sm:text-4xl">
              Ready to Digitize Your Hospital or Clinic?
            </h2>
            <p className="mt-3 text-sm text-indigo-200 sm:text-base">
              Register your healthcare facility in minutes to unlock OPD/IPD workflows, lab logins, and your free clinic website—or sign in to an existing workspace.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-violet-400 sm:text-base"
            >
              Register Hospital / Clinic
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-950/70 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-950 sm:text-base"
            >
              Portal Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer with Contact, Support, Registration & Login Links */}
      <footer className="border-t border-violet-200 bg-white py-12 text-sm text-indigo-900/75">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-violet-600" />
              <span className="font-serif text-lg font-bold text-indigo-950">
                Aethel <span className="text-violet-600">HMS</span>
              </span>
            </div>
            <p className="mt-2 text-xs text-indigo-900/60">
              Multi-Specialty Hospital, Polyclinic & Diagnostic Lab Management Platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
            <Link href="/register" className="font-semibold text-violet-700 hover:underline">
              Facility Registration
            </Link>
            <Link href="/login" className="font-semibold text-indigo-950 hover:underline">
              Staff & Lab Login
            </Link>
            <a href="#faqs" className="hover:text-violet-700">
              FAQs
            </a>
            <a
              href="mailto:support@aethelhms.com"
              className="inline-flex items-center gap-1.5 hover:text-violet-700"
            >
              <PhoneCall className="h-4 w-4 text-violet-600" />
              24/7 Contact & Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
