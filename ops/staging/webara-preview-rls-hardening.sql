-- STAGING ONLY: shared Autech/Webara Preview Supabase hardening.
-- This file must only be applied by apply-webara-preview-staging.py after the
-- safe Webara schema migration subset. Do not apply it to Production.

CREATE OR REPLACE FUNCTION webara.webara_preview_is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM webara.profiles AS p
    WHERE p.user_id = auth.uid()::text
      AND p.role IN ('admin', 'webara_staff')
  );
$$;

CREATE OR REPLACE FUNCTION webara.webara_preview_can_update_profile(
  profile_id text,
  requested_user_id text,
  requested_role text,
  requested_email_verified boolean
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
  SELECT requested_user_id = auth.uid()::text
     AND EXISTS (
       SELECT 1
       FROM webara.profiles AS existing
       WHERE existing.id = profile_id
         AND existing.user_id = requested_user_id
         AND existing.role = requested_role
         AND existing.email_verified IS NOT DISTINCT FROM requested_email_verified
     );
$$;

REVOKE ALL ON FUNCTION webara.webara_preview_is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION webara.webara_preview_can_update_profile(text, text, text, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION webara.webara_preview_is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION webara.webara_preview_can_update_profile(text, text, text, boolean) TO authenticated;

-- The legacy migration history exposes this view directly to every signed-in
-- user. The current app does not use it; admin routes use a server-only client.
DROP VIEW IF EXISTS webara.admin_users_view;

-- Retire legacy helpers that disclose another account's role when called with
-- an arbitrary user id. They are not used by current application code/policies.
REVOKE ALL ON FUNCTION webara.is_admin(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION webara.is_webara_staff(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION webara.get_user_role(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION webara.is_admin_or_staff(text) FROM PUBLIC, anon, authenticated;

-- Admin checks must not query profiles through its own RLS policies.
CREATE OR REPLACE FUNCTION webara.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
  SELECT webara.webara_preview_is_admin();
$$;
REVOKE ALL ON FUNCTION webara.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION webara.is_admin() TO authenticated;

DROP POLICY IF EXISTS "Users can view own profile" ON webara.profiles;
CREATE POLICY "Users can view own profile" ON webara.profiles
  FOR SELECT TO authenticated
  USING (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Users can insert own profile" ON webara.profiles;
CREATE POLICY "Users can insert own profile" ON webara.profiles
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = auth.uid()::text
    AND coalesce(role, 'user') = 'user'
    AND coalesce(email_verified, false) = false
  );

DROP POLICY IF EXISTS "Users can update own profile" ON webara.profiles;
CREATE POLICY "Users can update own profile" ON webara.profiles
  FOR UPDATE TO authenticated
  USING (user_id = auth.uid()::text)
  WITH CHECK (
    webara.webara_preview_can_update_profile(id, user_id, role, email_verified)
  );

DROP POLICY IF EXISTS "Admins and staff full access to profiles" ON webara.profiles;
DROP POLICY IF EXISTS "Admins full access to profiles" ON webara.profiles;
CREATE POLICY "Admins and staff full access to profiles" ON webara.profiles
  FOR ALL TO authenticated
  USING (webara.webara_preview_is_admin())
  WITH CHECK (webara.webara_preview_is_admin());

DROP POLICY IF EXISTS "Business owners full access" ON webara.businesses;
CREATE POLICY "Business owners full access" ON webara.businesses
  FOR ALL TO authenticated
  USING (owner_id = auth.uid()::text)
  WITH CHECK (owner_id = auth.uid()::text);

DROP POLICY IF EXISTS "Admins and staff full access to businesses" ON webara.businesses;
DROP POLICY IF EXISTS "Admins full access to businesses" ON webara.businesses;
CREATE POLICY "Admins and staff full access to businesses" ON webara.businesses
  FOR ALL TO authenticated
  USING (webara.webara_preview_is_admin())
  WITH CHECK (webara.webara_preview_is_admin());

DROP POLICY IF EXISTS "Quote owners full access" ON webara.quotes;
CREATE POLICY "Quote owners full access" ON webara.quotes
  FOR ALL TO authenticated
  USING (user_id = auth.uid()::text)
  WITH CHECK (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Admins and staff full access to quotes" ON webara.quotes;
DROP POLICY IF EXISTS "Admins full access to quotes" ON webara.quotes;
CREATE POLICY "Admins and staff full access to quotes" ON webara.quotes
  FOR ALL TO authenticated
  USING (webara.webara_preview_is_admin())
  WITH CHECK (webara.webara_preview_is_admin());

DROP POLICY IF EXISTS "Admins and staff can read apps" ON webara.apps;
DROP POLICY IF EXISTS "Admins and staff can manage apps" ON webara.apps;
CREATE POLICY "Admins and staff can read apps" ON webara.apps
  FOR SELECT TO authenticated
  USING (webara.webara_preview_is_admin());
CREATE POLICY "Admins and staff can manage apps" ON webara.apps
  FOR ALL TO authenticated
  USING (webara.webara_preview_is_admin())
  WITH CHECK (webara.webara_preview_is_admin());

DROP POLICY IF EXISTS "Admins can read weekly checklist items" ON webara.weekly_marketing_checklist_items;
DROP POLICY IF EXISTS "Admins can insert weekly checklist items" ON webara.weekly_marketing_checklist_items;
DROP POLICY IF EXISTS "Admins can update weekly checklist items" ON webara.weekly_marketing_checklist_items;
CREATE POLICY "Admins can read weekly checklist items" ON webara.weekly_marketing_checklist_items
  FOR SELECT TO authenticated
  USING (webara.webara_preview_is_admin());
CREATE POLICY "Admins can insert weekly checklist items" ON webara.weekly_marketing_checklist_items
  FOR INSERT TO authenticated
  WITH CHECK (webara.webara_preview_is_admin());
CREATE POLICY "Admins can update weekly checklist items" ON webara.weekly_marketing_checklist_items
  FOR UPDATE TO authenticated
  USING (webara.webara_preview_is_admin())
  WITH CHECK (webara.webara_preview_is_admin());

DROP POLICY IF EXISTS "Admins can read weekly summaries" ON webara.weekly_marketing_summaries;
DROP POLICY IF EXISTS "Admins can insert weekly summaries" ON webara.weekly_marketing_summaries;
CREATE POLICY "Admins can read weekly summaries" ON webara.weekly_marketing_summaries
  FOR SELECT TO authenticated
  USING (webara.webara_preview_is_admin());
CREATE POLICY "Admins can insert weekly summaries" ON webara.weekly_marketing_summaries
  FOR INSERT TO authenticated
  WITH CHECK (webara.webara_preview_is_admin());