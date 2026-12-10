-- ============================================================
-- Seva Parivartan – Migration 002
-- Adds subject + organisation to profiles and exposes them
-- in the match_candidates view.
-- Run once in your Supabase SQL Editor BEFORE deploying the
-- code that reads these columns.
-- ============================================================

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS subject TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS organisation TEXT;

-- Existing completed profiles must add organisation (and subject,
-- except PRT) before they can match again, so mark them incomplete
-- until they re-save their profile.
UPDATE profiles
SET profile_completed = false
WHERE organisation IS NULL OR organisation = '';

-- CREATE OR REPLACE cannot insert columns mid-view, so drop first
DROP VIEW IF EXISTS match_candidates;

CREATE VIEW match_candidates AS
SELECT
  p.id,
  p.full_name,
  p.designation,
  p.subject,
  p.organisation,
  p.mobile,
  p.current_district_id,
  cd.name  AS current_district_name,
  cd.state AS current_district_state,
  p.desired_district_id,
  dd.name  AS desired_district_name,
  dd.state AS desired_district_state,
  p.verification_status,
  p.profile_completed,
  p.is_active
FROM profiles p
JOIN districts cd ON cd.id = p.current_district_id
JOIN districts dd ON dd.id = p.desired_district_id
WHERE
  p.is_active             = true
  AND p.profile_completed = true
  AND p.current_district_id IS NOT NULL
  AND p.desired_district_id IS NOT NULL
  AND p.current_district_id <> p.desired_district_id;

GRANT SELECT ON match_candidates TO authenticated;
