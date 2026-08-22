import supabase from "../config/supabaseClient.js";

// Verifies the Supabase access token sent as "Authorization: Bearer <token>"
// and attaches the resolved user to req.user for downstream handlers.
export async function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Missing access token" });
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  req.user = data.user;
  next();
}
