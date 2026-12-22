#!/usr/bin/env python3
"""Safely bootstrap Webara Preview in an isolated schema on Autech staging.

Default mode is a rollback-only dry run. Apply only with --apply. This script
intentionally excludes legacy migrations that backfill every Auth user or add
unscoped Auth triggers, then applies the staging-only RLS hardening overlay.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
import uuid
from pathlib import Path

CONTAINER = "autech-staging-db"
EXPECTED_COMPOSE_PROJECT = "autech-staging"
SAFE_MIGRATIONS = (
    "20251106_002_create_profiles_table.sql",
    "20251106_003_create_businesses_table.sql",
    "20251106_004_create_quotes_table.sql",
    "20251106_005_create_rls_policies.sql",
    "20251106_007_add_admin_role.sql",
    "20251106_008_update_rls_policies_for_roles.sql",
    "20251107_001_update_schema_for_clerk.sql",
    "20251107_002_update_rls_policies_for_clerk.sql",
    "20251107_003_alter_user_ids_to_text.sql",
    "20251107_004_enhance_profiles_table_for_clerk.sql",
    "20251107_005_update_rls_policies_for_enhanced_profiles.sql",
    "20251107_006_fix_profiles_id_for_clerk.sql",
    "20251107_007_add_admin_feedback_to_quotes.sql",
    "20251109_001_add_user_feedback_to_quotes.sql",
    "20251113_001_create_weekly_marketing_tracker.sql",
    "20260323_001_cutover_to_supabase_auth.sql",
    "20260323_002_harden_profiles_self_service.sql",
    "20260323_003_create_apps_table.sql",
    "20260323_004_add_supabase_dashboard_url_to_apps.sql",
)
SKIPPED_MIGRATIONS = {
    "20251106_001_create_extensions.sql",
    "20251106_006_create_functions_and_triggers.sql",
    "20251106_009_fix_profile_creation.sql",
    "20260817_001_fix_auth_profile_trigger_uuid_casts.sql",
}
WEBARA_TABLES = (
    "profiles",
    "businesses",
    "quotes",
    "apps",
    "weekly_marketing_checklist_items",
    "weekly_marketing_summaries",
)


def run(command: list[str], *, input_text: str | None = None) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        command,
        input=input_text,
        text=True,
        capture_output=True,
        check=False,
        timeout=300,
    )


def main() -> int:
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="apply in a transaction, then roll back (default)")
    mode.add_argument("--apply", action="store_true", help="commit the staging-only schema bootstrap")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parents[2]
    migration_dir = repo_root / "supabase" / "migrations"
    expected = set(SAFE_MIGRATIONS) | SKIPPED_MIGRATIONS
    actual = {path.name for path in migration_dir.glob("*.sql")}
    if actual != expected:
        print("Refusing: migration directory changed; review and update this allow-list first.", file=sys.stderr)
        print(f"expected={len(expected)} actual={len(actual)}", file=sys.stderr)
        return 2

    labels = run(["docker", "inspect", "--format", '{{ index .Config.Labels "com.docker.compose.project" }}', CONTAINER])
    if labels.returncode != 0 or labels.stdout.strip() != EXPECTED_COMPOSE_PROJECT:
        print("Refusing: target is not the expected Autech staging database container.", file=sys.stderr)
        return 2

    commit = run(["git", "-C", str(repo_root), "rev-parse", "HEAD"])
    if commit.returncode != 0:
        print("Refusing: could not identify the source revision.", file=sys.stderr)
        return 2
    source_revision = commit.stdout.strip()
    status = run(["git", "-C", str(repo_root), "status", "--porcelain"])
    if status.returncode != 0:
        print("Refusing: could not verify the source worktree state.", file=sys.stderr)
        return 2
    if args.apply and status.stdout.strip():
        print("Refusing apply from a dirty worktree; commit the reviewed bootstrap first.", file=sys.stderr)
        return 2

    overlay_path = repo_root / "ops" / "staging" / "webara-preview-rls-hardening.sql"
    overlay = overlay_path.read_text(encoding="utf-8")
    uid_regular, uid_other = str(uuid.uuid4()), str(uuid.uuid4())

    preflight = f"""
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pgcrypto') THEN
    RAISE EXCEPTION 'pgcrypto is not already installed; inspect before proceeding';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'webara') THEN
    RAISE EXCEPTION 'webara schema already exists; inspect prior bootstrap state';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'webara_internal') THEN
    RAISE EXCEPTION 'webara_internal already exists; inspect prior bootstrap state';
  END IF;
  IF to_regclass('webara.admin_users_view') IS NOT NULL THEN
    RAISE EXCEPTION 'legacy admin_users_view already exists; inspect before proceeding';
  END IF;
  IF (
    SELECT coalesce(string_agg(t.tgname || ':' || pn.nspname || '.' || p.proname, ',' ORDER BY t.tgname), 'none')
    FROM pg_trigger t
    JOIN pg_class c ON c.oid = t.tgrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    JOIN pg_proc p ON p.oid = t.tgfoid
    JOIN pg_namespace pn ON pn.oid = p.pronamespace
    WHERE n.nspname = 'auth' AND c.relname = 'users' AND NOT t.tgisinternal
  ) <> 'autech_auth_user_profile_on_insert:autech.bootstrap_auth_user_profile' THEN
    RAISE EXCEPTION 'shared Auth trigger set changed; inspect before proceeding';
  END IF;
END;
$$;
"""

    ledger = f"""
CREATE SCHEMA webara_internal AUTHORIZATION postgres;
REVOKE ALL ON SCHEMA webara_internal FROM PUBLIC, anon, authenticated, service_role;
CREATE TABLE webara_internal.preview_bootstrap_history (
  version text PRIMARY KEY,
  source_revision text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  notes text NOT NULL
);
REVOKE ALL ON TABLE webara_internal.preview_bootstrap_history FROM PUBLIC, anon, authenticated, service_role;
INSERT INTO webara_internal.preview_bootstrap_history(version, source_revision, notes)
VALUES ('webara-preview-v1', '{source_revision}',
        'Autech staging only; omitted unscoped Auth-trigger and all-user profile-backfill migrations.');
"""

    grants = """
REVOKE ALL ON SCHEMA webara FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA webara TO authenticated, service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA webara FROM PUBLIC, anon;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA webara FROM PUBLIC, anon;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA webara FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA webara TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA webara TO service_role;
GRANT USAGE, SELECT, UPDATE ON ALL SEQUENCES IN SCHEMA webara TO authenticated, service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA webara TO authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA webara
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA webara
  GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA webara
  GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO authenticated, service_role;
"""

    rls_test = f"""
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'webara' AND c.relkind = 'r'
      AND c.relname IN ({','.join(repr(name) for name in WEBARA_TABLES)})
      AND NOT c.relrowsecurity
  ) THEN RAISE EXCEPTION 'RLS missing from a Webara table'; END IF;
  IF to_regclass('webara.admin_users_view') IS NOT NULL THEN
    RAISE EXCEPTION 'unsafe admin view remains';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'webara'
      AND tablename IN ({','.join(repr(name) for name in WEBARA_TABLES)})
      AND 'anon' = ANY(roles)
  ) THEN RAISE EXCEPTION 'anon role has an explicit Webara policy'; END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'webara'
      AND tablename IN ({','.join(repr(name) for name in WEBARA_TABLES)})
      AND 'public' = ANY(roles)
      AND (coalesce(qual, '') = 'true' OR coalesce(with_check, '') = 'true')
  ) THEN RAISE EXCEPTION 'unconditional public Webara policy exists'; END IF;
  IF has_schema_privilege('anon', 'webara', 'USAGE') OR EXISTS (
    SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'webara' AND c.relkind IN ('r', 'v', 'm')
      AND (has_table_privilege('anon', c.oid, 'SELECT')
        OR has_table_privilege('anon', c.oid, 'INSERT')
        OR has_table_privilege('anon', c.oid, 'UPDATE')
        OR has_table_privilege('anon', c.oid, 'DELETE'))
  ) THEN RAISE EXCEPTION 'anon retains effective Webara schema/table privileges'; END IF;
  IF EXISTS (
    SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'webara' AND c.relkind IN ('r', 'v', 'm')
      AND (NOT has_table_privilege('authenticated', c.oid, 'SELECT')
        OR NOT has_table_privilege('authenticated', c.oid, 'INSERT')
        OR NOT has_table_privilege('authenticated', c.oid, 'UPDATE')
        OR NOT has_table_privilege('authenticated', c.oid, 'DELETE')
        OR NOT has_table_privilege('service_role', c.oid, 'SELECT')
        OR NOT has_table_privilege('service_role', c.oid, 'INSERT')
        OR NOT has_table_privilege('service_role', c.oid, 'UPDATE')
        OR NOT has_table_privilege('service_role', c.oid, 'DELETE'))
  ) THEN RAISE EXCEPTION 'authenticated/service_role table grants are incomplete'; END IF;
  IF NOT has_schema_privilege('authenticated', 'webara', 'USAGE')
    OR NOT has_schema_privilege('service_role', 'webara', 'USAGE') THEN
    RAISE EXCEPTION 'authenticated/service_role schema usage grants are incomplete';
  END IF;
  IF NOT has_function_privilege('authenticated', 'webara.is_admin()', 'EXECUTE')
    OR NOT has_function_privilege('authenticated', 'webara.webara_preview_is_admin()', 'EXECUTE')
    OR NOT has_function_privilege('authenticated', 'webara.webara_preview_can_update_profile(text,text,text,boolean)', 'EXECUTE')
    OR has_function_privilege('authenticated', 'webara.is_admin(uuid)', 'EXECUTE')
    OR has_function_privilege('authenticated', 'webara.is_webara_staff(uuid)', 'EXECUTE')
    OR has_function_privilege('authenticated', 'webara.get_user_role(uuid)', 'EXECUTE')
    OR has_function_privilege('authenticated', 'webara.is_admin_or_staff(text)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Webara function grants are not least-privilege';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'auth' AND c.relname = 'users'
      AND t.tgname IN ('on_auth_user_created', 'on_auth_user_updated')
      AND NOT t.tgisinternal
  ) THEN RAISE EXCEPTION 'generic Auth trigger remains'; END IF;
END;
$$;
SELECT 'CHECK:rls_tables=' || count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
 WHERE n.nspname = 'webara' AND c.relkind = 'r'
   AND c.relname IN ({','.join(repr(name) for name in WEBARA_TABLES)}) AND c.relrowsecurity;
SELECT 'CHECK:profile_rows_from_auth_backfill=' || count(*)
 FROM webara.profiles p JOIN auth.users u ON p.user_id = u.id::text;
SELECT 'CHECK:anon_boundary=' || CASE WHEN
  NOT has_schema_privilege('anon', 'webara', 'USAGE')
  AND NOT has_table_privilege('anon', 'webara.profiles', 'SELECT')
  AND NOT has_function_privilege('anon', 'webara.webara_preview_is_admin()', 'EXECUTE')
  THEN 'ok' ELSE 'bad' END;
SELECT 'CHECK:service_role_grants=' || CASE WHEN
  has_schema_privilege('service_role', 'webara', 'USAGE')
  AND has_table_privilege('service_role', 'webara.profiles', 'SELECT')
  AND has_table_privilege('service_role', 'webara.apps', 'INSERT')
  THEN 'ok' ELSE 'bad' END;
SELECT 'CHECK:authenticated_grants=' || CASE WHEN
  has_schema_privilege('authenticated', 'webara', 'USAGE')
  AND has_table_privilege('authenticated', 'webara.profiles', 'SELECT')
  AND has_table_privilege('authenticated', 'webara.apps', 'SELECT')
  THEN 'ok' ELSE 'bad' END;
INSERT INTO webara.profiles(id,user_id,email,role,email_verified,full_name)
VALUES ('{uid_regular}','{uid_regular}','regular@example.test','user',false,'Regular Test'),
       ('{uid_other}','{uid_other}','other@example.test','user',false,'Other Test');
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','{uid_regular}',true);
DO $$
BEGIN
  IF (SELECT count(*) FROM webara.profiles) <> 1 THEN
    RAISE EXCEPTION 'regular user profile isolation failed';
  END IF;
  IF (SELECT count(*) FROM webara.apps) <> 0 THEN
    RAISE EXCEPTION 'regular user unexpectedly sees apps';
  END IF;
  BEGIN
    UPDATE webara.profiles SET role = 'admin' WHERE user_id = '{uid_regular}';
    IF FOUND THEN RAISE EXCEPTION 'regular user role escalation unexpectedly succeeded'; END IF;
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
  IF EXISTS (SELECT 1 FROM webara.profiles WHERE user_id = '{uid_regular}' AND role <> 'user') THEN
    RAISE EXCEPTION 'regular user role changed';
  END IF;
END;
$$;
RESET ROLE;
UPDATE webara.profiles SET role = 'admin' WHERE user_id = '{uid_regular}';
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','{uid_regular}',true);
DO $$
BEGIN
  IF (SELECT count(*) FROM webara.apps) <> 10 THEN
    RAISE EXCEPTION 'admin access to seeded apps failed';
  END IF;
END;
$$;
RESET ROLE;
DELETE FROM webara.profiles WHERE user_id IN ('{uid_regular}','{uid_other}');
SELECT 'CHECK:synthetic_profiles_left=' || count(*) FROM webara.profiles
 WHERE user_id IN ('{uid_regular}','{uid_other}');
SELECT 'CHECK:app_seed_rows=' || count(*) FROM webara.apps;
SELECT 'CHECK:auth_triggers=' || coalesce(string_agg(t.tgname || ':' || pn.nspname || '.' || p.proname, ',' ORDER BY t.tgname), 'none')
 FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid JOIN pg_namespace n ON n.oid = c.relnamespace
 JOIN pg_proc p ON p.oid = t.tgfoid JOIN pg_namespace pn ON pn.oid = p.pronamespace
 WHERE n.nspname = 'auth' AND c.relname = 'users' AND NOT t.tgisinternal;
"""

    schema_bootstrap = "CREATE SCHEMA webara AUTHORIZATION postgres;\nSET LOCAL search_path = webara, public, auth, extensions;"
    transformed_migrations = []
    for name in SAFE_MIGRATIONS:
        source = (migration_dir / name).read_text(encoding="utf-8")
        source = source.replace("public.", "webara.")
        source = re.sub(r"(?i)(schema(?:name)?\s*=\s*)'public'", r"\1'webara'", source)
        source = re.sub(r"(?i)(SET\s+search_path\s*=\s*)public\b", r"\1webara", source)
        transformed_migrations.append(source)

    statements = ["BEGIN;", "SET LOCAL lock_timeout = '10s';", "SET LOCAL statement_timeout = '5min';", preflight, schema_bootstrap]
    statements.extend(transformed_migrations)
    statements.extend((grants, overlay, ledger, rls_test))
    statements.append("ROLLBACK;" if not args.apply else "COMMIT;")
    sql = "\n".join(statements)

    result = run(
        ["docker", "exec", "-i", CONTAINER, "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-X", "-A", "-t"],
        input_text=sql,
    )
    if result.returncode != 0:
        print("Staging schema bootstrap failed; transaction rolled back.", file=sys.stderr)
        print("\n".join((result.stdout + "\n" + result.stderr).splitlines()[-35:]), file=sys.stderr)
        return result.returncode

    check_lines = [line for line in result.stdout.splitlines() if line.startswith("CHECK:")]
    print("mode=" + ("apply" if args.apply else "dry-run (rollback)"))
    print("source_revision=" + source_revision)
    print("applied_migrations=" + str(len(SAFE_MIGRATIONS)))
    print("skipped_migrations=" + ",".join(sorted(SKIPPED_MIGRATIONS)))
    for line in check_lines:
        print(line)
    if not any(line.startswith("CHECK:rls_tables=6") for line in check_lines):
        print("Refusing success: expected six RLS-protected Webara tables.", file=sys.stderr)
        return 3
    for expected in (
        "CHECK:profile_rows_from_auth_backfill=0",
        "CHECK:anon_boundary=ok",
        "CHECK:service_role_grants=ok",
        "CHECK:authenticated_grants=ok",
        "CHECK:auth_triggers=autech_auth_user_profile_on_insert:autech.bootstrap_auth_user_profile",
    ):
        if expected not in check_lines:
            print(f"Refusing success: {expected} was not verified.", file=sys.stderr)
            return 3
    if not any(line.startswith("CHECK:synthetic_profiles_left=0") for line in check_lines):
        print("Refusing success: synthetic profile cleanup was not verified.", file=sys.stderr)
        return 3
    if not any(line.startswith("CHECK:app_seed_rows=10") for line in check_lines):
        print("Refusing success: expected ten static app seed rows.", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
