import { createClient } from '@supabase/supabase-js';

// Fail fast with a clear message if the API env vars are missing.
// Without this check, createClient() throws an opaque
// "supabaseUrl is required" at import time, which on Vercel shows up
// only as a 500 FUNCTION_INVOCATION_FAILED for every /api/* route.
// Note: these are the NON-prefixed names. The NEXT_PUBLIC_* variables
// belong to the web app and do not reach this service.
const requiredEnv = [
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
] as const;

const missingEnv = requiredEnv.filter((name) => !process.env[name]);
if (missingEnv.length > 0) {
  throw new Error(
    `Missing required environment variable(s): ${missingEnv.join(', ')}. ` +
      'Set them in Vercel project settings (Production) and redeploy, ' +
      'or in api/.env for local development. See api/.env.example.'
  );
}

// Admin client — bypasses RLS, used for auth validation and all data ops
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Anon client — used for verifying user JWTs via auth.getUser()
export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);
