import { Router } from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getMe } from "../controllers/auth.controller.js";

const router = Router();

// Sanity-check route for logged-in requests: GET /api/auth/me
router.get("/me", requireAuth, getMe);

export default router;
