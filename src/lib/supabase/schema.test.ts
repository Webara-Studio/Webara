import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSupabaseSchema } from '@/lib/supabase/schema';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('Supabase schema selection', () => {
  it('keeps the production-compatible public default when unset', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_SCHEMA', '');
    expect(getSupabaseSchema()).toBe('public');
  });

  it('selects the dedicated Webara schema when configured', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_SCHEMA', 'webara');
    expect(getSupabaseSchema()).toBe('webara');
  });

  it('rejects unknown schema names', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_SCHEMA', 'autech');
    expect(() => getSupabaseSchema()).toThrow('NEXT_PUBLIC_SUPABASE_SCHEMA');
  });
});
