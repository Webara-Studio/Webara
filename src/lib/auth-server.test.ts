import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/supabase/admin', () => ({
  createAdminSupabaseClient: vi.fn(),
}));
vi.mock('@/lib/supabase/server', () => ({
  createServerSupabaseClient: vi.fn(),
}));

import { syncProfileForAuthUser } from '@/lib/auth-server';

function makeUser(overrides: Record<string, unknown> = {}) {
  return {
    id: 'auth-user-1',
    email: 'member@example.test',
    email_confirmed_at: '2026-12-22T00:00:00.000Z',
    user_metadata: {},
    app_metadata: {},
    ...overrides,
  } as never;
}

function makeAdmin() {
  let savedProfile: Record<string, unknown> | null = null;
  const admin = {
    from(table: string) {
      if (table !== 'profiles') throw new Error(`Unexpected table: ${table}`);
      return {
        select() {
          return {
            or() {
              return {
                order: async () => ({ data: [], error: null }),
              };
            },
          };
        },
        upsert(payload: Record<string, unknown>) {
          savedProfile = payload;
          return {
            select() {
              return {
                single: async () => ({
                  data: { ...payload, id: 'auth-user-1' },
                  error: null,
                }),
              };
            },
          };
        },
      };
    },
  };
  return { admin, getSavedProfile: () => savedProfile };
}

describe('syncProfileForAuthUser role derivation', () => {
  it('does not grant admin from user-editable metadata', async () => {
    const { admin, getSavedProfile } = makeAdmin();

    const profile = await syncProfileForAuthUser(
      makeUser({ user_metadata: { role: 'admin' } }),
      admin as never
    );

    expect(profile.role).toBe('user');
    expect(getSavedProfile()?.role).toBe('user');
  });

  it('does not trust an unscoped role from another shared-auth application', async () => {
    const { admin } = makeAdmin();

    const profile = await syncProfileForAuthUser(
      makeUser({ app_metadata: { role: 'admin' } }),
      admin as never
    );

    expect(profile.role).toBe('user');
  });

  it('honours a Webara-scoped admin role from server-managed app metadata', async () => {
    const { admin } = makeAdmin();

    const profile = await syncProfileForAuthUser(
      makeUser({ app_metadata: { webara_role: 'admin' } }),
      admin as never
    );

    expect(profile.role).toBe('admin');
  });
});
