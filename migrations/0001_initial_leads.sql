-- D1 Schema for Jayshri Enterprises (JCE) Private Enquiry Leads
-- Zero public read access; write-only via validated /api/leads Pages Function.

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  source_page TEXT NOT NULL,
  equipment TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  site_location TEXT,
  details TEXT NOT NULL,
  consent_dpdp INTEGER NOT NULL DEFAULT 1,
  turnstile_verified INTEGER NOT NULL DEFAULT 1,
  ip_hash TEXT,
  user_agent TEXT
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_phone ON leads(phone);
