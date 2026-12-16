// Single source of truth for the form: used by the client form AND the API route.

export type FieldType = "text" | "select" | "textarea" | "number" | "file";

export interface FieldDef {
  name: string; // form field name
  column: string; // postgres column
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  pattern?: RegExp; // server + client validation
  patternMsg?: string;
  full?: boolean; // span both columns
}

export interface SectionDef {
  id: string;
  no: string;
  title: string;
  subtitle: string;
  icon: "building" | "user" | "image" | "pin" | "chat";
  fields: FieldDef[];
}

export const CLINIC_TYPES = ["Clinic", "Hospital", "Nursing Home", "Polyclinic", "Diagnostic Centre"];
export const STATES = ["Maharashtra"];
export const MH_CITIES = [
  "Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad (Chh. Sambhajinagar)", "Solapur", "Kolhapur",
  "Amravati", "Thane", "Navi Mumbai", "Sangli", "Jalgaon", "Akola", "Latur", "Dhule", "Ahmednagar",
  "Chandrapur", "Parbhani", "Nanded", "Satara", "Ratnagiri", "Wardha", "Yavatmal", "Beed",
];
export const LANGUAGES = ["Marathi", "Hindi", "English"];

const MOBILE = /^(\+91[\s-]?)?[6-9]\d{9}$/;
const MOBILE_MSG = "Enter a valid 10-digit Indian mobile number";

export const SECTIONS: SectionDef[] = [
  {
    id: "clinic",
    no: "01",
    title: "Clinic / Hospital Details",
    subtitle: "Mandatory names, clinic type, Maharashtra city/state, contact numbers, and registration.",
    icon: "building",
    fields: [
      { name: "clinicNameEn", column: "clinic_name_en", label: "Clinic Name (English)", type: "text", required: true, placeholder: "e.g. Sai Care General OPD" },
      { name: "clinicNameMr", column: "clinic_name_mr", label: "Clinic Name (Marathi)", type: "text", required: true, placeholder: "उदा. साई केअर जनरल ओपीडी" },
      { name: "clinicType", column: "clinic_type", label: "Clinic Type", type: "select", required: true, options: CLINIC_TYPES },
      { name: "clinicRegNo", column: "clinic_reg_no", label: "Clinic Registration No.", type: "text", required: true, placeholder: "Registration no" },
      { name: "clinicAddrEn", column: "clinic_addr_en", label: "Clinic House No. / Area (English)", type: "textarea", required: true, full: true, placeholder: "House / building no, street, area" },
      { name: "clinicAddrMr", column: "clinic_addr_mr", label: "Clinic House No. / Area (Marathi)", type: "textarea", required: true, full: true, placeholder: "घर क्र. / इमारत / परिसर" },
      { name: "clinicState", column: "clinic_state", label: "Clinic State", type: "select", required: true, options: STATES },
      { name: "clinicCity", column: "clinic_city", label: "Clinic City (Maharashtra)", type: "select", required: true, options: MH_CITIES },
      { name: "clinicMobile", column: "clinic_mobile", label: "Clinic Primary Mobile No.", type: "text", required: true, placeholder: "+91 98XXXXXXXX", pattern: MOBILE, patternMsg: MOBILE_MSG },
      { name: "clinicPhone", column: "clinic_phone", label: "Clinic Primary Phone No.", type: "text", placeholder: "0712 XXXXXX" },
    ],
  },
  {
    id: "doctor",
    no: "02",
    title: "Doctor / Owner Details",
    subtitle: "Primary doctor or owner who will administer this workspace.",
    icon: "user",
    fields: [
      { name: "doctorNameEn", column: "doctor_name_en", label: "Doctor Name (English)", type: "text", required: true, placeholder: "e.g. Dr. Rahul Deshmukh" },
      { name: "doctorNameMr", column: "doctor_name_mr", label: "Doctor Name (Marathi)", type: "text", required: true, placeholder: "उदा. डॉ. राहुल देशमुख" },
      { name: "doctorQualification", column: "doctor_qualification", label: "Qualification", type: "text", required: true, placeholder: "e.g. MBBS, MD" },
      { name: "doctorRegNo", column: "doctor_reg_no", label: "Medical Council Reg. No.", type: "text", required: true, placeholder: "MMC registration no" },
      { name: "doctorAddrEn", column: "doctor_addr_en", label: "Doctor House No. / Area (English)", type: "textarea", required: true, full: true, placeholder: "House / building no, street, area" },
      { name: "doctorAddrMr", column: "doctor_addr_mr", label: "Doctor House No. / Area (Marathi)", type: "textarea", required: true, full: true, placeholder: "घर क्र. / इमारत / परिसर" },
      { name: "doctorState", column: "doctor_state", label: "Doctor State", type: "select", required: true, options: STATES },
      { name: "doctorCity", column: "doctor_city", label: "Doctor City (Maharashtra)", type: "select", required: true, options: MH_CITIES },
      { name: "doctorMobile", column: "doctor_mobile", label: "Doctor Primary Mobile No.", type: "text", required: true, placeholder: "+91 98XXXXXXXX", pattern: MOBILE, patternMsg: MOBILE_MSG },
      { name: "doctorSignature", column: "doctor_signature", label: "Doctor Signature (Code / Initials)", type: "text", required: true, placeholder: "e.g. DR-SKD" },
    ],
  },
  {
    id: "files",
    no: "03",
    title: "Photos, Logo & Certificate",
    subtitle: "Optional uploads (PNG, JPG or PDF up to 5 MB each).",
    icon: "image",
    fields: [
      { name: "clinicLogo", column: "clinic_logo", label: "Clinic Logo", type: "file" },
      { name: "clinicPhoto", column: "clinic_photo", label: "Clinic Photo", type: "file" },
      { name: "doctorCertificate", column: "doctor_certificate", label: "Doctor Certificate", type: "file" },
      { name: "doctorPhoto", column: "doctor_photo", label: "Doctor Photo", type: "file" },
    ],
  },
  {
    id: "location",
    no: "04",
    title: "Clinic Location & Branches",
    subtitle: "Location must be within the selected city boundary. Branches: 1 to 3.",
    icon: "pin",
    fields: [
      { name: "latitude", column: "latitude", label: "Latitude", type: "number", required: true, placeholder: "e.g. 21.145800" },
      { name: "longitude", column: "longitude", label: "Longitude", type: "number", required: true, placeholder: "e.g. 79.088155" },
      { name: "branches", column: "branches", label: "No. of Branches", type: "number", placeholder: "1 to 3" },
    ],
  },
  {
    id: "language",
    no: "05",
    title: "Language, Alerts & Remark",
    subtitle: "Secondary language defaults to Marathi. SMS and WhatsApp accept Yes or No.",
    icon: "chat",
    fields: [
      { name: "secondaryLanguage", column: "secondary_language", label: "Secondary Language", type: "select", options: LANGUAGES },
      { name: "remark", column: "remark", label: "Remark", type: "text", placeholder: "Optional notes" },
    ],
  },
];

export const ALL_FIELDS = SECTIONS.flatMap((s) => s.fields);
export const REQUIRED_FIELDS = ALL_FIELDS.filter((f) => f.required);
export const FILE_FIELDS = ALL_FIELDS.filter((f) => f.type === "file");

/** Shared validation. `values` are plain strings keyed by field name. */
export function validate(values: Record<string, string>): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of ALL_FIELDS) {
    if (f.type === "file") continue;
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) errors[f.name] = "Required";
    else if (v && f.pattern && !f.pattern.test(v)) errors[f.name] = f.patternMsg ?? "Invalid";
    else if (v && f.type === "select" && f.options && !f.options.includes(v)) errors[f.name] = "Invalid option";
  }
  const lat = Number(values.latitude), lng = Number(values.longitude);
  if (values.latitude && !(lat >= 6 && lat <= 38)) errors.latitude = "Must be a valid latitude in India";
  if (values.longitude && !(lng >= 68 && lng <= 98)) errors.longitude = "Must be a valid longitude in India";
  if (values.branches) {
    const b = Number(values.branches);
    if (!Number.isInteger(b) || b < 1 || b > 3) errors.branches = "Between 1 and 3";
  }
  return errors;
}
