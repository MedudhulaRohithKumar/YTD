-- =====================================================================
-- Sri Lakshmi Narasimha Swamy Devasthanam — Yadagirigutta
-- Amazon Aurora PostgreSQL (Serverless v2) / RDS PostgreSQL Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ---------------------------------------------------------------------
-- 1. Devotees / User Accounts
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS devotees (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       VARCHAR(120) NOT NULL,
  phone           VARCHAR(20) NOT NULL UNIQUE,
  email           VARCHAR(160),
  password_hash   VARCHAR(256),
  dob             DATE,
  city            VARCHAR(80),
  state           VARCHAR(80),
  gotram          VARCHAR(80),
  nakshatram      VARCHAR(80),
  id_type         VARCHAR(40) DEFAULT 'Aadhaar Card',
  id_last4        CHAR(4),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS family_members (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  devotee_id      UUID NOT NULL REFERENCES devotees(id) ON DELETE CASCADE,
  full_name       VARCHAR(120) NOT NULL,
  relation        VARCHAR(40) NOT NULL,
  age             SMALLINT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS otp_challenges (
  phone           VARCHAR(20) PRIMARY KEY,
  code_hash       VARCHAR(128) NOT NULL,
  expires_at      TIMESTAMPTZ NOT NULL,
  attempts        SMALLINT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
-- 2. Reference Catalog Tables (seeded from official temple portal)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ritual_timings (
  id              VARCHAR(40) PRIMARY KEY,
  period          VARCHAR(16) NOT NULL CHECK (period IN ('morning', 'afternoon', 'evening')),
  time_range      VARCHAR(40) NOT NULL,
  start_minutes   SMALLINT NOT NULL,
  end_minutes     SMALLINT NOT NULL,
  title           VARCHAR(120) NOT NULL,
  subtitle        VARCHAR(120) NOT NULL,
  description     TEXT NOT NULL,
  tag             VARCHAR(20) NOT NULL CHECK (tag IN ('Ritual', 'Darshan', 'Break', 'VIP')),
  icon            VARCHAR(40) NOT NULL,
  sort_order      SMALLINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS darshan_types (
  id              VARCHAR(40) PRIMARY KEY,
  name            VARCHAR(100) NOT NULL,
  telugu_name     VARCHAR(120),
  price_inr       INTEGER NOT NULL CHECK (price_inr >= 0),
  badge           VARCHAR(40),
  wait_estimate   VARCHAR(60),
  prasadam        VARCHAR(120),
  reporting_point VARCHAR(160),
  description     TEXT NOT NULL,
  slots_json      JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  daily_quota     INTEGER NOT NULL DEFAULT 500,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS sevas (
  id              VARCHAR(60) PRIMARY KEY,
  name            VARCHAR(160) NOT NULL,
  category        VARCHAR(40) NOT NULL,
  price_inr       INTEGER NOT NULL CHECK (price_inr >= 0),
  timing          VARCHAR(120) NOT NULL,
  persons_allowed SMALLINT NOT NULL DEFAULT 1,
  day_rule        VARCHAR(80) NOT NULL,
  prasadam        VARCHAR(180) NOT NULL,
  description     TEXT NOT NULL,
  featured        BOOLEAN NOT NULL DEFAULT FALSE,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS accommodation_blocks (
  id              VARCHAR(60) PRIMARY KEY,
  name            VARCHAR(160) NOT NULL,
  location        VARCHAR(20) NOT NULL CHECK (location IN ('Uphill', 'Downhill')),
  ac_type         VARCHAR(20) NOT NULL CHECK (ac_type IN ('AC', 'Non-AC', 'Mixed', 'Hall')),
  total_units     SMALLINT NOT NULL,
  non_ac_count    SMALLINT NOT NULL DEFAULT 0,
  ac_count        SMALLINT NOT NULL DEFAULT 0,
  price_min_inr   INTEGER NOT NULL,
  price_max_inr   INTEGER NOT NULL,
  capacity        SMALLINT NOT NULL,
  distance        VARCHAR(140) NOT NULL,
  amenities_json  JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_path      VARCHAR(240),
  description     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tenders_notifications (
  id              VARCHAR(40) PRIMARY KEY,
  ref_no          VARCHAR(80) NOT NULL UNIQUE,
  published_date  DATE NOT NULL,
  closing_date    DATE NOT NULL,
  category        VARCHAR(40) NOT NULL,
  title           VARCHAR(240) NOT NULL,
  summary         TEXT NOT NULL,
  details_json    JSONB NOT NULL DEFAULT '[]'::jsonb,
  status          VARCHAR(20) NOT NULL CHECK (status IN ('Active', 'Upcoming', 'Archived'))
);

-- ---------------------------------------------------------------------
-- 3. Transactional Bookings & e-Hundi Offerings
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
  id              VARCHAR(32) PRIMARY KEY, -- e.g. YGD-DRN-88412
  devotee_id      UUID REFERENCES devotees(id) ON DELETE SET NULL,
  booking_type    VARCHAR(20) NOT NULL CHECK (booking_type IN ('Darshan', 'Seva', 'Accommodation', 'e-Hundi')),
  service_ref_id  VARCHAR(60),
  title           VARCHAR(180) NOT NULL,
  booking_date    DATE NOT NULL,
  slot            VARCHAR(120),
  persons         SMALLINT,
  nights          SMALLINT,
  extra_laddus    SMALLINT NOT NULL DEFAULT 0,
  amount_inr      INTEGER NOT NULL CHECK (amount_inr >= 0),
  devotee_name    VARCHAR(120) NOT NULL,
  phone           VARCHAR(20),
  email           VARCHAR(160),
  gotram          VARCHAR(80),
  nakshatram      VARCHAR(80),
  id_type         VARCHAR(40),
  id_last4        CHAR(4),
  is_anonymous    BOOLEAN NOT NULL DEFAULT FALSE,
  payment_status  VARCHAR(24) NOT NULL DEFAULT 'PENDING' CHECK (payment_status IN ('PENDING', 'PAID', 'FREE', 'REFUNDED')),
  status          VARCHAR(24) NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Confirmed', 'Completed', 'Cancelled')),
  metadata_json   JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Daily slot capacity tracking to prevent overbooking under concurrent Lambda invocations
CREATE TABLE IF NOT EXISTS darshan_slot_inventory (
  darshan_type_id VARCHAR(40) NOT NULL REFERENCES darshan_types(id) ON DELETE CASCADE,
  slot_date       DATE NOT NULL,
  slot_label      VARCHAR(60) NOT NULL,
  booked_count    INTEGER NOT NULL DEFAULT 0 CHECK (booked_count >= 0),
  quota_limit     INTEGER NOT NULL DEFAULT 150,
  PRIMARY KEY (darshan_type_id, slot_date, slot_label)
);

-- Indexes for fast portal queries
CREATE INDEX IF NOT EXISTS idx_bookings_devotee_created ON bookings (devotee_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_phone_created ON bookings (phone, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_type_date ON bookings (booking_type, booking_date);
CREATE INDEX IF NOT EXISTS idx_tenders_status_date ON tenders_notifications (status, published_date DESC);

-- Auto-update updated_at timestamps
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_devotees_updated_at ON devotees;
CREATE TRIGGER trg_devotees_updated_at
  BEFORE UPDATE ON devotees
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_bookings_updated_at ON bookings;
CREATE TRIGGER trg_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
