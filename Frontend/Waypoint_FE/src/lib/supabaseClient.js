import { createClient } from "@supabase/supabase-js";

// Browser client — safe to expose, uses the anon key only.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
