CREATE SEQUENCE IF NOT EXISTS clinic_code_seq START 1001;

CREATE TABLE IF NOT EXISTS clinics (
  id                    BIGSERIAL PRIMARY KEY,
  clinic_code           TEXT UNIQUE NOT NULL DEFAULT ('AHMS-' || nextval('clinic_code_seq')),

  -- 01 Clinic / Hospital details
  clinic_name_en        TEXT NOT NULL,
  clinic_name_mr        TEXT NOT NULL,
  clinic_type           TEXT NOT NULL,
  clinic_reg_no         TEXT NOT NULL,
  clinic_addr_en        TEXT NOT NULL,
  clinic_addr_mr        TEXT NOT NULL,
  clinic_state          TEXT NOT NULL,
  clinic_city           TEXT NOT NULL,
  clinic_mobile         TEXT NOT NULL,
  clinic_phone          TEXT,

  -- 02 Doctor / Owner details
  doctor_name_en        TEXT NOT NULL,
  doctor_name_mr        TEXT NOT NULL,
  doctor_qualification  TEXT NOT NULL,
  doctor_reg_no         TEXT NOT NULL,
  doctor_addr_en        TEXT NOT NULL,
  doctor_addr_mr        TEXT NOT NULL,
  doctor_state          TEXT NOT NULL,
  doctor_city           TEXT NOT NULL,
  doctor_mobile         TEXT NOT NULL,
  doctor_signature      TEXT NOT NULL,

  -- 03 Files (stored paths)
  clinic_logo           TEXT,
  clinic_photo          TEXT,
  doctor_certificate    TEXT,
  doctor_photo          TEXT,

  -- 04 Location & branches
  latitude              NUMERIC(9,6) NOT NULL,
  longitude             NUMERIC(9,6) NOT NULL,
  branches              SMALLINT NOT NULL DEFAULT 1 CHECK (branches BETWEEN 1 AND 3),

  -- 05 Language, alerts & remark
  secondary_language    TEXT NOT NULL DEFAULT 'Marathi',
  remark                TEXT,

  created_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS clinics_city_idx ON clinics (clinic_city);
