# Webara Preview on shared Autech staging Supabase

## Isolation model

Webara Preview uses a dedicated PostgreSQL `webara` schema inside the existing `autech-staging` Supabase stack. Autech application tables remain in `autech`; Webara does not use or alter the shared `public` schema, and no Production Supabase objects or credentials are involved. This is logical schema isolation on shared infrastructure—not a separate Supabase project: Auth, PostgREST, Storage, host resources and upgrades remain shared.

The Webara Supabase clients use `NEXT_PUBLIC_SUPABASE_SCHEMA=webara` in Preview. The app defaults to `public` when the variable is absent, so the existing Production client configuration is unchanged. The service-role key remains server-only.

## Safe application sequence

1. Verify the target is Compose project `autech-staging`; create a root-only database dump and `.env` rollback copy before live changes.
2. Review the migration allow-list in `apply-webara-preview-staging.py`. It rewrites Webara-owned `public` references to `webara`, while leaving shared `auth.*` references intact.
3. Run `python3 ops/staging/apply-webara-preview-staging.py --dry-run`. The default is rollback-only.
4. Apply only after the rollback test passes: `python3 ops/staging/apply-webara-preview-staging.py --apply`.
5. Append `webara` to `PGRST_DB_SCHEMAS`, preserve all existing entries, and force-recreate only PostgREST with the staging Compose file. Verify the live container environment and the Kong route.
6. Configure only Vercel Preview with the staging URL, staging anon key, `NEXT_PUBLIC_SUPABASE_SCHEMA=webara`, and staging service-role key. Never copy Production Supabase credentials into Preview.

The SQL dry-run asserts six RLS-protected Webara tables, zero Auth-user backfill rows, synthetic-user isolation and role-escalation denial, admin-only app visibility, effective grants, anonymous denial, cleanup of synthetic rows, and preservation of the exact Autech Auth trigger. Autech's existing data and Auth trigger are not modified.

## Deliberate migration exclusions and Auth boundary

The bootstrap skips `20251106_001_create_extensions.sql` because its only missing extension (`pg_trgm`) is unused by this migration set and installing it would change shared database-wide extension state. It also skips the three legacy migrations that backfill all Auth users or install unscoped triggers trusting editable user metadata:

- `20251106_006_create_functions_and_triggers.sql`
- `20251106_009_fix_profile_creation.sql`
- `20260817_001_fix_auth_profile_trigger_uuid_casts.sql`

No Webara Auth trigger is installed. Shared Auth self-sign-up stays disabled; no Autech users are copied into Webara. A signed-in user is provisioned in the Webara schema through the existing server-side profile-sync path, with the least-privilege default `user`. Any future privileged role must be explicitly assigned for Webara; role metadata is namespaced as `app_metadata.webara_role`, never trusted from user-editable metadata or a generic role claim.

The one-time bootstrap is not a Supabase CLI migration-ledger workflow. It records its source revision in the private `webara_internal.preview_bootstrap_history` table. Future changes require separate reviewed migrations and must preserve the shared Auth/Autech boundaries.
