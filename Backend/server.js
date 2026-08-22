import "dotenv/config.js";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check Route
app.get("/", (req, res) => {
  res.send("WayPoint is up and running!");
});

// Routes
app.use("/api/auth", authRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║    WayPoint Backend Server Running   ║
║      Server: http://localhost:${PORT}       ║
║   Ready for development                ║
╚════════════════════════════════════════╝
  `);
});

export default app;