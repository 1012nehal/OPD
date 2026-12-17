"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import MarathiInput from "@/components/MarathiInput";
import VoiceButton from "@/components/VoiceButton";

type FormState = {
  Clinic_Name_English: string;
  Clinic_Name_Marathi: string;
  Clinic_Type_Code: string;
  Clinic_Registration_No: string;
  Clinic_Hno_Area_English: string;
  Clinic_Hno_Area_Marathi: string;
  Clinic_City_Code: string;
  Clinic_State_Code: string;
  Clinic_Primary_Mobile_No: string;
  Clinic_Primary_Phone_No: string;
  Clinic_Primary_Toll_Free_No: string;

  Doctor_Name_English: string;
  Doctor_Name_Marathi: string;
  Doctor_Hno_Area_English: string;
  Doctor_Hno_Area_Marathi: string;
  Doctor_City_Code: string;
  Doctor_State_Code: string;
  Doctor_Primary_Mobile_No: string;
  Doctor_Primary_Phone_No: string;
  Doctor_Signature: string;

  Clinic_Latitude: string;
  Clinic_Longitude: string;
  No_Of_Branches: string;
  Secondary_Language: string;
  SMS_Facility: "Yes" | "No";
  WhatsApp_Facility: "Yes" | "No";
  Remark: string;
};

type FileState = {
  Clinic_Logo: File | null;
  Clinic_Photo: File | null;
  Doctor_Certificate: File | null;
  Doctor_Photo: File | null;
};

type CityOption = {
  code: string;
  name: string;
  bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number };
};

type MobilePane = "facilities" | "form";

const FACILITIES = [
  { key: "token", label: "Token & Queue", desc: "Smart OPD queue tokens, live display & consultation timers." },
  { key: "voice", label: "Voice E-Prescription", desc: "Dictate prescriptions quickly with structured dosage & notes." },
  { key: "ai", label: "Diagnosis Assist", desc: "Symptom-to-differential suggestions, ICD-10 tagging & drug-interaction alerts." },
  { key: "bed", label: "Bed & Ward Map", desc: "Visual ward occupancy, admission tracking & discharge readiness." },
  { key: "lab", label: "Dedicated Lab Portal", desc: "Sample tracking, report uploads & instant doctor review alerts." },
  { key: "video", label: "Video OPD & Chat", desc: "Follow-up teleconsultations & secure patient messaging." },
  { key: "website", label: "Free Clinic Website", desc: "Instant clinic microsite with timings, doctor profile & booking." },
  { key: "alerts", label: "Multi-Role & Alerts", desc: "Role-based access with automated SMS & WhatsApp reminders." },
];

const CLINIC_TYPES = [
  { code: "CT01", label: "General OPD" },
  { code: "CT02", label: "Ayurvedic Dispensary" },
  { code: "CT03", label: "Dental Clinic" },
  { code: "CT04", label: "Multi-Specialty Clinic" },
  { code: "CT05", label: "Homeopathy Clinic" },
  { code: "CT06", label: "Diagnostic & Lab Center" },
  { code: "CT07", label: "Maternity & Child Care" },
];

const MAHARASHTRA_CITIES: CityOption[] = [
  { code: "AHM", name: "Ahilyanagar (Ahmednagar)", bounds: { minLat: 18.2, maxLat: 19.9, minLng: 73.6, maxLng: 75.5 } },
  { code: "AKL", name: "Akola", bounds: { minLat: 20.3, maxLat: 21.2, minLng: 76.6, maxLng: 77.5 } },
  { code: "AMR", name: "Amravati", bounds: { minLat: 20.5, maxLat: 21.7, minLng: 76.6, maxLng: 78.3 } },
  { code: "CSN", name: "Chhatrapati Sambhajinagar", bounds: { minLat: 19.3, maxLat: 20.6, minLng: 74.6, maxLng: 76.1 } },
  { code: "BED", name: "Beed", bounds: { minLat: 18.5, maxLat: 19.5, minLng: 74.9, maxLng: 76.6 } },
  { code: "BHD", name: "Bhandara", bounds: { minLat: 20.7, maxLat: 21.6, minLng: 79.4, maxLng: 80.3 } },
  { code: "BUL", name: "Buldhana", bounds: { minLat: 19.8, maxLat: 21.2, minLng: 75.8, maxLng: 77.0 } },
  { code: "CHN", name: "Chandrapur", bounds: { minLat: 19.4, maxLat: 20.8, minLng: 78.7, maxLng: 80.5 } },
  { code: "DHU", name: "Dhule", bounds: { minLat: 20.6, maxLat: 21.6, minLng: 73.9, maxLng: 75.2 } },
  { code: "GDC", name: "Gadchiroli", bounds: { minLat: 18.6, maxLat: 20.8, minLng: 79.6, maxLng: 81.0 } },
  { code: "GON", name: "Gondia", bounds: { minLat: 20.6, maxLat: 21.7, minLng: 79.9, maxLng: 80.8 } },
  { code: "HNG", name: "Hingoli", bounds: { minLat: 19.1, maxLat: 20.1, minLng: 76.6, maxLng: 77.6 } },
  { code: "JLG", name: "Jalgaon", bounds: { minLat: 20.2, maxLat: 21.5, minLng: 74.8, maxLng: 76.4 } },
  { code: "JLN", name: "Jalna", bounds: { minLat: 19.2, maxLat: 20.3, minLng: 75.4, maxLng: 76.7 } },
  { code: "KLP", name: "Kolhapur", bounds: { minLat: 15.8, maxLat: 17.2, minLng: 73.7, maxLng: 74.8 } },
  { code: "LAT", name: "Latur", bounds: { minLat: 17.9, maxLat: 18.8, minLng: 76.1, maxLng: 77.4 } },
  { code: "MCY", name: "Mumbai City", bounds: { minLat: 18.88, maxLat: 19.06, minLng: 72.77, maxLng: 72.92 } },
  { code: "MSU", name: "Mumbai Suburban", bounds: { minLat: 19.02, maxLat: 19.28, minLng: 72.78, maxLng: 72.99 } },
  { code: "NAG", name: "Nagpur", bounds: { minLat: 20.5, maxLat: 21.7, minLng: 78.2, maxLng: 79.8 } },
  { code: "NAN", name: "Nanded", bounds: { minLat: 18.2, maxLat: 19.8, minLng: 76.8, maxLng: 78.3 } },
  { code: "NDB", name: "Nandurbar", bounds: { minLat: 21.0, maxLat: 22.0, minLng: 73.5, maxLng: 74.8 } },
  { code: "NSK", name: "Nashik", bounds: { minLat: 19.6, maxLat: 21.0, minLng: 73.3, maxLng: 74.9 } },
  { code: "DHV", name: "Dharashiv (Osmanabad)", bounds: { minLat: 17.6, maxLat: 18.7, minLng: 75.3, maxLng: 76.7 } },
  { code: "PLG", name: "Palghar", bounds: { minLat: 19.2, maxLat: 20.3, minLng: 72.6, maxLng: 73.5 } },
  { code: "PBN", name: "Parbhani", bounds: { minLat: 18.8, maxLat: 19.9, minLng: 76.2, maxLng: 77.4 } },
  { code: "PUN", name: "Pune", bounds: { minLat: 17.9, maxLat: 19.4, minLng: 73.3, maxLng: 75.2 } },
  { code: "RGD", name: "Raigad", bounds: { minLat: 17.8, maxLat: 19.1, minLng: 72.8, maxLng: 73.7 } },
  { code: "RTN", name: "Ratnagiri", bounds: { minLat: 16.5, maxLat: 18.1, minLng: 73.0, maxLng: 73.9 } },
  { code: "SGL", name: "Sangli", bounds: { minLat: 16.5, maxLat: 17.6, minLng: 73.8, maxLng: 75.6 } },
  { code: "SAT", name: "Satara", bounds: { minLat: 17.0, maxLat: 18.4, minLng: 73.6, maxLng: 74.9 } },
  { code: "SND", name: "Sindhudurg", bounds: { minLat: 15.6, maxLat: 16.7, minLng: 73.3, maxLng: 74.2 } },
  { code: "SOL", name: "Solapur", bounds: { minLat: 17.1, maxLat: 18.5, minLng: 74.4, maxLng: 76.4 } },
  { code: "THN", name: "Thane", bounds: { minLat: 18.9, maxLat: 19.7, minLng: 72.8, maxLng: 73.8 } },
  { code: "WRD", name: "Wardha", bounds: { minLat: 20.3, maxLat: 21.3, minLng: 78.1, maxLng: 79.2 } },
  { code: "WSH", name: "Washim", bounds: { minLat: 19.9, maxLat: 20.8, minLng: 76.6, maxLng: 77.7 } },
  { code: "YVT", name: "Yavatmal", bounds: { minLat: 19.4, maxLat: 20.7, minLng: 77.2, maxLng: 79.1 } },
];

const INITIAL_FORM: FormState = {
  Clinic_Name_English: "",
  Clinic_Name_Marathi: "",
  Clinic_Type_Code: "",
  Clinic_Registration_No: "",
  Clinic_Hno_Area_English: "",
  Clinic_Hno_Area_Marathi: "",
  Clinic_City_Code: "SOL",
  Clinic_State_Code: "MH",
  Clinic_Primary_Mobile_No: "",
  Clinic_Primary_Phone_No: "",
  Clinic_Primary_Toll_Free_No: "",

  Doctor_Name_English: "",
  Doctor_Name_Marathi: "",
  Doctor_Hno_Area_English: "",
  Doctor_Hno_Area_Marathi: "",
  Doctor_City_Code: "SOL",
  Doctor_State_Code: "MH",
  Doctor_Primary_Mobile_No: "",
  Doctor_Primary_Phone_No: "",
  Doctor_Signature: "",

  Clinic_Latitude: "17.6599",
  Clinic_Longitude: "75.9064",
  No_Of_Branches: "1",
  Secondary_Language: "Marathi",
  SMS_Facility: "Yes",
  WhatsApp_Facility: "Yes",
  Remark: "",
};

const INITIAL_FILES: FileState = {
  Clinic_Logo: null,
  Clinic_Photo: null,
  Doctor_Certificate: null,
  Doctor_Photo: null,
};

// Phone / Mobile / Toll-Free Validation Helpers
const isValidMobileClient = (raw: string) => {
  const cleaned = raw.replace(/[\s()-]/g, "").replace(/^\+91/, "").replace(/^0/, "");
  return /^[6-9]\d{9}$/.test(cleaned);
};

const isValidPhoneClient = (raw: string) => {
  const cleaned = raw.replace(/[\s()-]/g, "").replace(/^\+/, "");
  return /^\d{7,15}$/.test(cleaned);
};

const isValidTollFreeClient = (raw: string) => {
  const cleaned = raw.replace(/[\s()-]/g, "").replace(/^\+/, "");
  return /^(1800|1860|180|186)\d{6,8}$/.test(cleaned);
};

export default function RegisterPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [files, setFiles] = useState<FileState>(INITIAL_FILES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [activeFacility, setActiveFacility] = useState<string>("ai");
  const [mobilePane, setMobilePane] = useState<MobilePane>("form");
  const [submitting, setSubmitting] = useState(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [registeredCode, setRegisteredCode] = useState<string | null>(null);

  useMemo(() => MAHARASHTRA_CITIES.find((c) => c.code === form.Clinic_City_Code), [
    form.Clinic_City_Code,
  ]);

  const selectedTypeLabel = useMemo(
    () => CLINIC_TYPES.find((t) => t.code === form.Clinic_Type_Code)?.label || "General OPD",
    [form.Clinic_Type_Code]
  );

  const currentFacility = useMemo(
    () =>
      FACILITIES.find((f) => f.key === activeFacility) ?? {
        key: "ai",
        label: "Diagnosis Assist",
        desc: "Symptom-to-differential suggestions, ICD-10 tagging & drug-interaction alerts.",
      },
    [activeFacility]
  );

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (successMessage) setSuccessMessage(null);
  };

  const setFileField = (key: keyof FileState, file: File | null) => {
    setFiles((prev) => ({ ...prev, [key]: file }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    setMobilePane("form");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const validate = (): Record<string, string> => {
    const e: Record<string, string> = {};

    if (!form.Clinic_Name_English.trim()) {
      e.Clinic_Name_English = "Clinic Name (English) is mandatory";
    } else if (form.Clinic_Name_English.trim().length > 200) {
      e.Clinic_Name_English = "Maximum 200 characters allowed";
    }

    if (!form.Clinic_Name_Marathi.trim()) {
      e.Clinic_Name_Marathi = "Clinic Name (Marathi) is mandatory";
    } else if (form.Clinic_Name_Marathi.trim().length > 200) {
      e.Clinic_Name_Marathi = "Maximum 200 characters allowed";
    }

    if (!form.Clinic_Type_Code.trim()) {
      e.Clinic_Type_Code = "Clinic Type is mandatory";
    }

    if (!form.Clinic_Registration_No.trim()) {
      e.Clinic_Registration_No = "Clinic Registration No. is mandatory";
    } else if (form.Clinic_Registration_No.trim().length > 100) {
      e.Clinic_Registration_No = "Maximum 100 characters allowed";
    }

    if (!form.Clinic_Hno_Area_English.trim()) {
      e.Clinic_Hno_Area_English = "Clinic House No. / Area (English) is mandatory";
    } else if (form.Clinic_Hno_Area_English.trim().length > 500) {
      e.Clinic_Hno_Area_English = "Maximum 500 characters allowed";
    }

    if (!form.Clinic_Hno_Area_Marathi.trim()) {
      e.Clinic_Hno_Area_Marathi = "Clinic House No. / Area (Marathi) is mandatory";
    } else if (form.Clinic_Hno_Area_Marathi.trim().length > 500) {
      e.Clinic_Hno_Area_Marathi = "Maximum 500 characters allowed";
    }

    if (!form.Clinic_City_Code.trim()) {
      e.Clinic_City_Code = "Clinic City is mandatory";
    }
    if (!form.Clinic_State_Code.trim()) {
      e.Clinic_State_Code = "Clinic State is mandatory";
    }

    if (!form.Clinic_Primary_Mobile_No.trim()) {
      e.Clinic_Primary_Mobile_No = "Clinic Primary Mobile No. is mandatory";
    } else if (!isValidMobileClient(form.Clinic_Primary_Mobile_No.trim())) {
      e.Clinic_Primary_Mobile_No = "Enter a valid 10-digit mobile number (starts with 6–9)";
    }

    if (form.Clinic_Primary_Phone_No.trim() && !isValidPhoneClient(form.Clinic_Primary_Phone_No.trim())) {
      e.Clinic_Primary_Phone_No = "Enter a valid phone number (7–15 digits)";
    }

    if (
      form.Clinic_Primary_Toll_Free_No.trim() &&
      !isValidTollFreeClient(form.Clinic_Primary_Toll_Free_No.trim())
    ) {
      e.Clinic_Primary_Toll_Free_No = "Enter a valid toll-free number (e.g., 1800-xxx-xxxx)";
    }

    if (!form.Doctor_Name_English.trim()) {
      e.Doctor_Name_English = "Doctor Name (English) is mandatory";
    } else if (form.Doctor_Name_English.trim().length > 200) {
      e.Doctor_Name_English = "Maximum 200 characters allowed";
    }

    if (!form.Doctor_Name_Marathi.trim()) {
      e.Doctor_Name_Marathi = "Doctor Name (Marathi) is mandatory";
    } else if (form.Doctor_Name_Marathi.trim().length > 200) {
      e.Doctor_Name_Marathi = "Maximum 200 characters allowed";
    }

    if (!form.Doctor_Hno_Area_English.trim()) {
      e.Doctor_Hno_Area_English = "Doctor House No. / Area (English) is mandatory";
    } else if (form.Doctor_Hno_Area_English.trim().length > 500) {
      e.Doctor_Hno_Area_English = "Maximum 500 characters allowed";
    }

    if (!form.Doctor_Hno_Area_Marathi.trim()) {
      e.Doctor_Hno_Area_Marathi = "Doctor House No. / Area (Marathi) is mandatory";
    } else if (form.Doctor_Hno_Area_Marathi.trim().length > 500) {
      e.Doctor_Hno_Area_Marathi = "Maximum 500 characters allowed";
    }

    if (!form.Doctor_City_Code.trim()) {
      e.Doctor_City_Code = "Doctor City is mandatory";
    }
    if (!form.Doctor_State_Code.trim()) {
      e.Doctor_State_Code = "Doctor State is mandatory";
    }

    if (
      form.Doctor_Primary_Mobile_No.trim() &&
      !isValidMobileClient(form.Doctor_Primary_Mobile_No.trim())
    ) {
      e.Doctor_Primary_Mobile_No = "Enter a valid 10-digit doctor mobile number";
    }

    if (
      form.Doctor_Primary_Phone_No.trim() &&
      !isValidPhoneClient(form.Doctor_Primary_Phone_No.trim())
    ) {
      e.Doctor_Primary_Phone_No = "Enter a valid doctor phone number (7–15 digits)";
    }

    if (form.Doctor_Signature.trim().length > 20) {
      e.Doctor_Signature = "Doctor Signature must be 20 characters or less";
    }

    if (!files.Clinic_Logo) {
      e.Clinic_Logo = "Clinic Logo is mandatory";
    }
    if (!files.Clinic_Photo) {
      e.Clinic_Photo = "Clinic Photo is mandatory";
    }
    if (!files.Doctor_Certificate) {
      e.Doctor_Certificate = "Doctor Certificate is mandatory";
    }

    const lat = Number(form.Clinic_Latitude);
    const lng = Number(form.Clinic_Longitude);
    if (!form.Clinic_Latitude.trim() || Number.isNaN(lat) || lat < -90 || lat > 90) {
      e.Clinic_Latitude = "Valid latitude (-90 to 90) is mandatory";
    }
    if (!form.Clinic_Longitude.trim() || Number.isNaN(lng) || lng < -180 || lng > 180) {
      e.Clinic_Longitude = "Valid longitude (-180 to 180) is mandatory";
    }

    const branches = Number(form.No_Of_Branches);
    if (!Number.isInteger(branches) || branches < 1 || branches > 3) {
      e.No_Of_Branches = "Number of branches must be between 1 and 3";
    }

    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBannerError(null);
    setSuccessMessage(null);
    setRegisteredCode(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMobilePane("form");
      setBannerError("Please fix all highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const cityName =
        MAHARASHTRA_CITIES.find((c) => c.code === form.Clinic_City_Code)?.name ||
        form.Clinic_City_Code;

      const payload = {
        ClinicName: form.Clinic_Name_English.trim(),
        OwnerName: form.Doctor_Name_English.trim(),
        RegistrationNo: form.Clinic_Registration_No.trim(),
        MobileNo: form.Clinic_Primary_Mobile_No.trim(),
        Email: `${form.Clinic_Registration_No.trim().toLowerCase().replace(/[^a-z0-9]/g, "")}@mseva.in`,
        Address: form.Clinic_Hno_Area_English.trim(),
        City: cityName,
        State: form.Clinic_State_Code === "MH" ? "Maharashtra" : form.Clinic_State_Code,
        Pincode: "413001",
      };

      const res = await fetch("http://localhost:5099/api/clinic/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors && typeof data.errors === "object") {
          setErrors(data.errors);
        }
        setBannerError(
          data.message ||
            (res.status === 409
              ? "This clinic is already registered."
              : "Registration failed.")
        );
        return;
      }

      const code = String(data.clinicId ?? data.ClinicId ?? data.Clinic_Code ?? "");
      setRegisteredCode(code || null);
      setSuccessMessage("Submitted successfully!");
      setErrors({});
      setForm(INITIAL_FORM);
      setFiles(INITIAL_FILES);
    } catch {
      setBannerError("Network error while submitting registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f4fb] text-slate-900">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 shrink-0 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm">
            M
          </div>
          <span className="font-bold text-slate-900 text-base truncate">mSeva</span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-700 uppercase">
          <span>MSEVA</span>
          <span>•</span>
          <span>FACILITY ONBOARDING</span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm shrink-0">
          <Link href="/" className="text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap">
            ← Home
          </Link>
          <Link
            href="/login"
            className="px-3 sm:px-4 py-1.5 rounded-lg bg-indigo-950 text-white font-medium hover:bg-indigo-900 transition whitespace-nowrap"
          >
            Portal Login
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {/* Phone 2-Tab Switcher (< lg): Left Part vs Right Part */}
        <div className="lg:hidden mb-4 bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setMobilePane("facilities")}
            aria-pressed={mobilePane === "facilities"}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition text-center ${
              mobilePane === "facilities"
                ? "bg-indigo-950 text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            Facilities & Preview
          </button>
          <button
            type="button"
            onClick={() => setMobilePane("form")}
            aria-pressed={mobilePane === "form"}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition text-center ${
              mobilePane === "form"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            Registration Form
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Purple Facilities Card */}
          <aside
            className={`${
              mobilePane === "facilities" ? "block" : "hidden"
            } lg:block lg:col-span-5 lg:sticky lg:top-20 rounded-3xl bg-gradient-to-b from-[#2b1f63] via-[#221852] to-[#1a123f] text-white p-5 sm:p-6 shadow-xl border border-indigo-900/50`}
          >
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-indigo-200 mb-4">
              <span>MSEVA • ALL FACILITIES</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-white">8 MODULES</span>
            </div>

            {/* Highlighted Active Facility Banner */}
            <div className="rounded-2xl bg-indigo-600/40 border border-indigo-400/30 p-4 mb-4 transition-all">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                CLINICAL SUITE
              </div>
              <div className="text-lg font-bold text-white mt-0.5">{currentFacility.label}</div>
              <p className="text-xs text-indigo-100/90 mt-1 leading-relaxed">
                {currentFacility.desc}
              </p>
            </div>

            {/* 8 Facility Selector Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              {FACILITIES.map((item) => {
                const active = item.key === activeFacility;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveFacility(item.key)}
                    className={`text-left px-3 py-2.5 rounded-xl text-xs font-medium transition border ${
                      active
                        ? "bg-indigo-600 border-indigo-300 text-white shadow"
                        : "bg-white/10 border-white/10 text-indigo-100 hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Live Tenant Microsite Preview */}
            <div className="rounded-2xl bg-indigo-950/80 border border-white/10 p-4 mb-4">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-indigo-300 mb-2">
                <span>LIVE TENANT MICROSITE PREVIEW</span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-100 font-semibold">
                  {form.Secondary_Language.toUpperCase()}
                </span>
              </div>
              <div className="text-base font-bold text-white truncate">
                {form.Clinic_Name_English.trim() || "Your Hospital / Clinic Name"}
              </div>
              <div className="flex flex-wrap gap-2 mt-2.5 text-[11px]">
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-indigo-100">
                  {selectedTypeLabel}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-indigo-100">
                  Maharashtra
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-indigo-100">
                  Branches: {form.No_Of_Branches || "1"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("sec-clinic")}
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition shadow-md"
            >
              Proceed to Registration Form →
            </button>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-indigo-200">
              <Link href="/" className="hover:text-white">
                ← Back to Home
              </Link>
              <Link href="/login" className="hover:text-white">
                Portal Login →
              </Link>
            </div>
          </aside>

          {/* Right Scrollable Registration Form */}
          <main
            className={`${
              mobilePane === "form" ? "block" : "hidden"
            } lg:block lg:col-span-7 space-y-5 min-w-0`}
          >
            {/* Step Navigation Strip */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-3 flex flex-wrap items-center gap-2 shadow-sm">
              {[
                { id: "sec-clinic", step: "01", label: "Clinic" },
                { id: "sec-doctor", step: "02", label: "Doctor" },
                { id: "sec-docs", step: "03", label: "Photos & Docs" },
                { id: "sec-location", step: "04", label: "Location" },
                { id: "sec-alerts", step: "05", label: "Language & Alerts" },
              ].map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                    idx === 0
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  <span className="opacity-80">{tab.step}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {bannerError && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
                {bannerError}
              </div>
            )}

            {successMessage && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium">
                {successMessage}
                {registeredCode ? (
                  <>
                    {" "}
                    Clinic Code: <strong className="font-mono">{registeredCode}</strong>
                  </>
                ) : null}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* 01 Clinic / Hospital Details */}
              <section
                id="sec-clinic"
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold">
                      01
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">Clinic / Hospital Details</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Mandatory names, clinic type, Maharashtra city/state, contact numbers, and registration number.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Clinic Name (English) *
                      </label>
                      <VoiceButton
                        label="Clinic Name (English)"
                        onResult={(v) => setField("Clinic_Name_English", v.slice(0, 200))}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Clinic_Name_English}
                      onChange={(e) => setField("Clinic_Name_English", e.target.value)}
                      placeholder="e.g. Sai Care General OPD"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Name_English && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Name_English}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Clinic Name (Marathi) *
                      </label>
                      <VoiceButton
                        label="Clinic Name (Marathi)"
                        lang="mr-IN"
                        onResult={(v) => setField("Clinic_Name_Marathi", v.slice(0, 200))}
                      />
                    </div>
                    <MarathiInput
                      value={form.Clinic_Name_Marathi}
                      onChange={(v) => setField("Clinic_Name_Marathi", v)}
                      placeholder="उदा. साई केअर दवाखाना"
                      maxLength={200}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Name_Marathi && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Name_Marathi}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Clinic Type *
                    </label>
                    <select
                      value={form.Clinic_Type_Code}
                      onChange={(e) => setField("Clinic_Type_Code", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="">Select clinic type...</option>
                      {CLINIC_TYPES.map((t) => (
                        <option key={t.code} value={t.code}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                    {errors.Clinic_Type_Code && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Type_Code}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Clinic Registration No. *
                      </label>
                      <VoiceButton
                        label="Clinic Registration No."
                        onResult={(v) => setField("Clinic_Registration_No", v.slice(0, 100))}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Clinic_Registration_No}
                      onChange={(e) => setField("Clinic_Registration_No", e.target.value)}
                      placeholder="Registration no."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Registration_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Registration_No}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Clinic House No. / Area (English) *
                    </label>
                    <VoiceButton
                      label="Clinic House No. / Area (English)"
                      onResult={(v) => setField("Clinic_Hno_Area_English", v.slice(0, 500))}
                    />
                  </div>
                  <input
                    type="text"
                    value={form.Clinic_Hno_Area_English}
                    onChange={(e) => setField("Clinic_Hno_Area_English", e.target.value)}
                    placeholder="House / building no., street, area"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.Clinic_Hno_Area_English && (
                    <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Hno_Area_English}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Clinic House No. / Area (Marathi) *
                    </label>
                    <VoiceButton
                      label="Clinic House No. / Area (Marathi)"
                      lang="mr-IN"
                      onResult={(v) => setField("Clinic_Hno_Area_Marathi", v.slice(0, 500))}
                    />
                  </div>
                  <MarathiInput
                    value={form.Clinic_Hno_Area_Marathi}
                    onChange={(v) => setField("Clinic_Hno_Area_Marathi", v)}
                    placeholder="घर क्र. / इमारत / परिसर"
                    maxLength={500}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.Clinic_Hno_Area_Marathi && (
                    <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Hno_Area_Marathi}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Clinic City (Maharashtra) *
                    </label>
                    <select
                      value={form.Clinic_City_Code}
                      onChange={(e) => setField("Clinic_City_Code", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      {MAHARASHTRA_CITIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {errors.Clinic_City_Code && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_City_Code}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Clinic State *
                    </label>
                    <input
                      type="text"
                      value="Maharashtra"
                      readOnly
                      className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Primary Mobile No. *
                      </label>
                      <VoiceButton
                        label="Primary Mobile No."
                        mode="digits"
                        onResult={(v) => setField("Clinic_Primary_Mobile_No", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="tel"
                      value={form.Clinic_Primary_Mobile_No}
                      onChange={(e) => setField("Clinic_Primary_Mobile_No", e.target.value)}
                      placeholder="9876543210"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Primary_Mobile_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Primary_Mobile_No}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Primary Phone No.
                      </label>
                      <VoiceButton
                        label="Primary Phone No."
                        mode="digits"
                        onResult={(v) => setField("Clinic_Primary_Phone_No", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="tel"
                      value={form.Clinic_Primary_Phone_No}
                      onChange={(e) => setField("Clinic_Primary_Phone_No", e.target.value)}
                      placeholder="02172720000"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Primary_Phone_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Primary_Phone_No}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Primary Toll-Free No.
                      </label>
                      <VoiceButton
                        label="Primary Toll-Free No."
                        mode="digits"
                        onResult={(v) => setField("Clinic_Primary_Toll_Free_No", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Clinic_Primary_Toll_Free_No}
                      onChange={(e) => setField("Clinic_Primary_Toll_Free_No", e.target.value)}
                      placeholder="1800123456"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Primary_Toll_Free_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Primary_Toll_Free_No}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* 02 Doctor Details */}
              <section
                id="sec-doctor"
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold">
                      02
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">Doctor Details</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Primary practitioner profile, address, contact numbers, and signature tag.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor Name (English) *
                      </label>
                      <VoiceButton
                        label="Doctor Name (English)"
                        onResult={(v) => setField("Doctor_Name_English", v.slice(0, 200))}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Doctor_Name_English}
                      onChange={(e) => setField("Doctor_Name_English", e.target.value)}
                      placeholder="Dr. Full Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Name_English && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Name_English}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor Name (Marathi) *
                      </label>
                      <VoiceButton
                        label="Doctor Name (Marathi)"
                        lang="mr-IN"
                        onResult={(v) => setField("Doctor_Name_Marathi", v.slice(0, 200))}
                      />
                    </div>
                    <MarathiInput
                      value={form.Doctor_Name_Marathi}
                      onChange={(v) => setField("Doctor_Name_Marathi", v)}
                      placeholder="डॉ. पूर्ण नाव"
                      maxLength={200}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Name_Marathi && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Name_Marathi}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor House No. / Area (English) *
                      </label>
                      <VoiceButton
                        label="Doctor House No. / Area (English)"
                        onResult={(v) => setField("Doctor_Hno_Area_English", v.slice(0, 500))}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Doctor_Hno_Area_English}
                      onChange={(e) => setField("Doctor_Hno_Area_English", e.target.value)}
                      placeholder="House / building no., street, area"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Hno_Area_English && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Hno_Area_English}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor House No. / Area (Marathi) *
                      </label>
                      <VoiceButton
                        label="Doctor House No. / Area (Marathi)"
                        lang="mr-IN"
                        onResult={(v) => setField("Doctor_Hno_Area_Marathi", v.slice(0, 500))}
                      />
                    </div>
                    <MarathiInput
                      value={form.Doctor_Hno_Area_Marathi}
                      onChange={(v) => setField("Doctor_Hno_Area_Marathi", v)}
                      placeholder="घर क्र. / इमारत / परिसर"
                      maxLength={500}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Hno_Area_Marathi && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Hno_Area_Marathi}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Doctor City (Maharashtra) *
                    </label>
                    <select
                      value={form.Doctor_City_Code}
                      onChange={(e) => setField("Doctor_City_Code", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      {MAHARASHTRA_CITIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Doctor State *
                    </label>
                    <input
                      type="text"
                      value="Maharashtra"
                      readOnly
                      className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor Mobile No.
                      </label>
                      <VoiceButton
                        label="Doctor Mobile No."
                        mode="digits"
                        onResult={(v) => setField("Doctor_Primary_Mobile_No", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="tel"
                      value={form.Doctor_Primary_Mobile_No}
                      onChange={(e) => setField("Doctor_Primary_Mobile_No", e.target.value)}
                      placeholder="9876543210"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Primary_Mobile_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Primary_Mobile_No}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor Phone No.
                      </label>
                      <VoiceButton
                        label="Doctor Phone No."
                        mode="digits"
                        onResult={(v) => setField("Doctor_Primary_Phone_No", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="tel"
                      value={form.Doctor_Primary_Phone_No}
                      onChange={(e) => setField("Doctor_Primary_Phone_No", e.target.value)}
                      placeholder="02172720000"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Primary_Phone_No && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Primary_Phone_No}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Doctor Signature (max 20)
                      </label>
                      <VoiceButton
                        label="Doctor Signature (max 20)"
                        onResult={(v) => setField("Doctor_Signature", v.slice(0, 20))}
                      />
                    </div>
                    <input
                      type="text"
                      maxLength={20}
                      value={form.Doctor_Signature}
                      onChange={(e) => setField("Doctor_Signature", e.target.value)}
                      placeholder="Dr. Signature"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Doctor_Signature && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Signature}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* 03 Photos & Docs */}
              <section
                id="sec-docs"
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold">
                      03
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">Photos & Documents</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Clinic Logo, Clinic Photo, and Doctor Certificate are mandatory; Doctor Photo is optional.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Clinic Logo *
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFileField("Clinic_Logo", e.target.files?.[0] ?? null)}
                      className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-semibold"
                    />
                    {errors.Clinic_Logo && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Logo}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Clinic Photo *
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFileField("Clinic_Photo", e.target.files?.[0] ?? null)}
                      className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-semibold"
                    />
                    {errors.Clinic_Photo && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Photo}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Doctor Certificate *
                    </label>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={(e) =>
                        setFileField("Doctor_Certificate", e.target.files?.[0] ?? null)
                      }
                      className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-semibold"
                    />
                    {errors.Doctor_Certificate && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Doctor_Certificate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Doctor Photo (Optional)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFileField("Doctor_Photo", e.target.files?.[0] ?? null)}
                      className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 file:text-slate-700 file:font-semibold"
                    />
                  </div>
                </div>
              </section>

              {/* 04 Location & Branches */}
              <section
                id="sec-location"
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold">
                      04
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">
                      Location & Branch Count
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter valid latitude/longitude and branch count (1 to 3).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Latitude *
                      </label>
                      <VoiceButton
                        label="Latitude"
                        mode="decimal"
                        onResult={(v) => setField("Clinic_Latitude", v)}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Clinic_Latitude}
                      onChange={(e) => setField("Clinic_Latitude", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Latitude && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Latitude}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        Longitude *
                      </label>
                      <VoiceButton
                        label="Longitude"
                        mode="decimal"
                        onResult={(v) => setField("Clinic_Longitude", v)}
                      />
                    </div>
                    <input
                      type="text"
                      value={form.Clinic_Longitude}
                      onChange={(e) => setField("Clinic_Longitude", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.Clinic_Longitude && (
                      <p className="text-xs text-rose-600 mt-1">{errors.Clinic_Longitude}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        No. of Branches (1–3) *
                      </label>
                      <VoiceButton
                        label="No. of Branches (1–3)"
                        mode="digits"
                        onResult={(v) => setField("No_Of_Branches", v)}
                      />
                    </div>
                    <input
                      type="number"
                      min={1}
                      max={3}
                      value={form.No_Of_Branches}
                      onChange={(e) => setField("No_Of_Branches", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                    {errors.No_Of_Branches && (
                      <p className="text-xs text-rose-600 mt-1">{errors.No_Of_Branches}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* 05 Language & Alerts */}
              <section
                id="sec-alerts"
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold">
                      05
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">Language, Alerts & Remark</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Secondary language defaults to Marathi, with Yes/No toggles for SMS and WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Secondary Language
                    </label>
                    <select
                      value={form.Secondary_Language}
                      onChange={(e) => setField("Secondary_Language", e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="Marathi">Marathi</option>
                      <option value="Hindi">Hindi</option>
                      <option value="English">English</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      SMS Facility
                    </label>
                    <select
                      value={form.SMS_Facility}
                      onChange={(e) => setField("SMS_Facility", e.target.value as "Yes" | "No")}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      WhatsApp Facility
                    </label>
                    <select
                      value={form.WhatsApp_Facility}
                      onChange={(e) =>
                        setField("WhatsApp_Facility", e.target.value as "Yes" | "No")
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Remark (Optional)
                    </label>
                    <VoiceButton
                      label="Remark (Optional)"
                      onResult={(v) => setField("Remark", [form.Remark.trim(), v].filter(Boolean).join(" "))}
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={form.Remark}
                    onChange={(e) => setField("Remark", e.target.value)}
                    placeholder="Optional notes or remarks..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm transition shadow-md"
                >
                  {successMessage
                    ? "Submitted successfully!"
                    : submitting
                    ? "Submitting Registration..."
                    : "Register Clinic"}
                </button>
              </section>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}