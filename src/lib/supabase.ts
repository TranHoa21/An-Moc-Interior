import { createClient } from '@supabase/supabase-js';

/** Server-side data client. It is deliberately optional so the public site can
 * be developed without secrets; production requires the two NEXT_PUBLIC_* values. */
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? createClient(url, key) : null;
}
