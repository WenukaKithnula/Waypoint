// req.user is set by authMiddleware.requireAuth
export function getMe(req, res) {
  res.json({ user: req.user });
}
