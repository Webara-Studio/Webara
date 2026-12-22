'use client';

import { useMemo } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/database.types';
import { getSupabaseSchema, type SupabaseSchemaName } from '@/lib/supabase/schema';

let browserClient: SupabaseClient<Database, SupabaseSchemaName> | null = null;

export function createBrowserSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Missing Supabase environment variables. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.'
    );
  }

  if (!browserClient) {
    browserClient = createBrowserClient<Database, SupabaseSchemaName>(supabaseUrl, supabaseKey, {
      db: { schema: getSupabaseSchema() },
    });
  }

  return browserClient;
}

export function useSupabaseClient(): SupabaseClient<Database, SupabaseSchemaName> {
  return useMemo(() => createBrowserSupabaseClient(), []);
}
