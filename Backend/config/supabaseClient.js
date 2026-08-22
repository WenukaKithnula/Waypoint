import { createClient } from "@supabase/supabase-js";

// Server-side client — uses the service role key, never expose this to the frontend.
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default supabase;
