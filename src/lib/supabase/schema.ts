export type SupabaseSchemaName = 'public' | 'webara';

export function getSupabaseSchema(): SupabaseSchemaName {
  const configuredSchema = process.env.NEXT_PUBLIC_SUPABASE_SCHEMA;
  if (!configuredSchema) return 'public';
  if (configuredSchema === 'public' || configuredSchema === 'webara') {
    return configuredSchema;
  }
  throw new Error('NEXT_PUBLIC_SUPABASE_SCHEMA must be either "public" or "webara".');
}
