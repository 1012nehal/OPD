import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { pool } from "@/lib/db";
import { ALL_FIELDS, FILE_FIELDS, validate } from "@/lib/fields";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/png", "image/jpeg", "application/pdf"]);
const EXT: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "application/pdf": "pdf" };

export async function POST(req: Request) {
  const form = await req.formData();

  const values: Record<string, string> = {};
  for (const f of ALL_FIELDS) {
    if (f.type !== "file") values[f.name] = String(form.get(f.name) ?? "").trim();
  }

  const errors = validate(values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Save uploads to ./uploads (swap for S3 / R2 in production)
  const stored: Record<string, string | null> = {};
  const dir = path.join(process.cwd(), "uploads");
  await mkdir(dir, { recursive: true });

  for (const f of FILE_FIELDS) {
    const file = form.get(f.name);
    if (!(file instanceof File) || file.size === 0) { stored[f.column] = null; continue; }
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json({ ok: false, errors: { [f.name]: "PNG, JPG or PDF only" } }, { status: 422 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ ok: false, errors: { [f.name]: "Max 5 MB" } }, { status: 422 });
    }
    const name = `${crypto.randomUUID()}.${EXT[file.type]}`;
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    stored[f.column] = name;
  }

  // Build INSERT from the whitelisted field config (never from raw user keys)
  const cols: string[] = [];
  const params: unknown[] = [];
  for (const f of ALL_FIELDS) {
    if (f.type === "file") { cols.push(f.column); params.push(stored[f.column]); continue; }
    const v = values[f.name];
    if (v === "" && !f.required) {
      if (f.name === "branches") { cols.push(f.column); params.push(1); }
      else if (f.name === "secondaryLanguage") { cols.push(f.column); params.push("Marathi"); }
      else { cols.push(f.column); params.push(null); }
      continue;
    }
    cols.push(f.column);
    params.push(f.type === "number" ? Number(v) : v);
  }

  const placeholders = params.map((_, i) => `$${i + 1}`).join(", ");
  try {
    const { rows } = await pool.query(
      `INSERT INTO clinics (${cols.join(", ")}) VALUES (${placeholders}) RETURNING clinic_code`,
      params
    );
    return NextResponse.json({ ok: true, clinicCode: rows[0].clinic_code });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, message: "Could not save registration. Please try again." }, { status: 500 });
  }
}
