"use client";

import { useRef, useState } from "react";
import { Building2, UserRound, ImagePlus, MapPin, MessageSquare, ImageIcon, CheckCircle2, Loader2 } from "lucide-react";
import OrbitNav from "./OrbitNav";
import { REQUIRED_FIELDS, SECTIONS, validate, type FieldDef, type SectionDef } from "@/lib/fields";

const ICONS = { building: Building2, user: UserRound, image: ImagePlus, pin: MapPin, chat: MessageSquare };

const inputCls =
  "w-full rounded-xl border border-black/10 bg-white/80 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export default function RegisterClient() {
  const formRef = useRef<HTMLFormElement>(null);
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverMsg, setServerMsg] = useState("");
  const [clinicCode, setClinicCode] = useState<string | null>(null);

  function values(): Record<string, string> {
    const fd = new FormData(formRef.current!);
    const v: Record<string, string> = {};
    fd.forEach((val, k) => { if (typeof val === "string") v[k] = val; });
    return v;
  }

  function recalc() {
    const v = values();
    const done = REQUIRED_FIELDS.filter((f) => {
      const val = (v[f.name] ?? "").trim();
      return val && (!f.pattern || f.pattern.test(val));
    }).length;
    setProgress(Math.round((done / REQUIRED_FIELDS.length) * 100));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerMsg("");
    const errs = validate(values());
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/register", { method: "POST", body: new FormData(formRef.current!) });
      const data = await res.json();
      if (data.ok) setClinicCode(data.clinicCode);
      else { setErrors(data.errors ?? {}); setServerMsg(data.message ?? "Please fix the highlighted fields."); }
    } catch {
      setServerMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (clinicCode) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-white bg-white/80 p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-emerald-500" size={48} />
        <h2 className="mt-4 font-serif text-2xl font-semibold">Registration submitted</h2>
        <p className="mt-2 text-sm text-slate-600">Your Clinic Code</p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-wider text-brand-700">{clinicCode}</p>
        <p className="mt-4 text-xs text-slate-500">Keep this code safe. You will use it to sign in to the portal.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <div className="lg:sticky lg:top-20 lg:self-start">
        <OrbitNav progress={progress} />
      </div>

      <div>
        <div className="mb-5 rounded-3xl border border-white/80 bg-white/60 px-6 py-5 shadow-sm">
          <h1 className="font-serif text-3xl font-semibold">Register your Hospital / Clinic</h1>
          <p className="mt-1 text-sm text-slate-500">Your Clinic Code is generated automatically after submission.</p>
        </div>

        <form ref={formRef} onChange={recalc} onSubmit={onSubmit} noValidate className="space-y-5">
          {SECTIONS.map((s) => <Section key={s.id} section={s} errors={errors} />)}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-brand-700 to-brand-900 p-6 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold">Ready to complete your registration?</h3>
              <p className="text-sm text-white/75">Watch the ring on the left fill as you complete the mandatory fields.</p>
              {serverMsg && <p className="mt-2 text-sm font-medium text-amber-200">{serverMsg}</p>}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-brand-900 hover:bg-brand-100 disabled:opacity-60"
            >
              {submitting && <Loader2 size={15} className="animate-spin" />} Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Section({ section, errors }: { section: SectionDef; errors: Record<string, string> }) {
  const Icon = ICONS[section.icon];
  return (
    <section className="rounded-3xl border border-white/80 bg-white/60 p-6 shadow-sm">
      <div className="mb-5 flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-900 text-white"><Icon size={18} /></span>
        <div>
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
            <span className="rounded bg-brand-100 px-1.5 py-0.5 font-sans text-[10px] font-bold text-brand-700">{section.no}</span>
            {section.title}
          </h2>
          <p className="text-xs text-slate-500">{section.subtitle}</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {section.fields.map((f) => <Field key={f.name} f={f} error={errors[f.name]} />)}
      </div>
    </section>
  );
}

function Field({ f, error }: { f: FieldDef; error?: string }) {
  return (
    <label className={`block ${f.full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block text-xs font-semibold text-slate-700">
        {f.label} {f.required && <span className="text-rose-500">*</span>}
      </span>

      {f.type === "select" && (
        <select name={f.name} defaultValue={f.name === "secondaryLanguage" ? "Marathi" : ""} className={inputCls}>
          {f.name !== "secondaryLanguage" && <option value="">Select...</option>}
          {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      )}
      {f.type === "textarea" && <textarea name={f.name} rows={2} placeholder={f.placeholder} className={inputCls} />}
      {(f.type === "text" || f.type === "number") && (
        <input
          name={f.name}
          type="text"
          inputMode={f.type === "number" ? "decimal" : undefined}
          placeholder={f.placeholder}
          className={inputCls}
        />
      )}
      {f.type === "file" && <FileInput name={f.name} />}

      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  );
}

function FileInput({ name }: { name: string }) {
  const [file, setFile] = useState("");
  return (
    <span className="flex items-center gap-3 rounded-xl border border-black/10 bg-white/80 p-2.5">
      <ImageIcon size={18} className="text-brand-500" />
      <span className="min-w-0 flex-1 truncate text-xs text-slate-500">{file || "No file selected"}</span>
      <span className="cursor-pointer rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-900">
        Upload
        <input
          type="file"
          name={name}
          accept="image/png,image/jpeg,application/pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")}
        />
      </span>
    </span>
  );
}
