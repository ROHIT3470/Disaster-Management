import { Router } from "express";
import { calculateRoute } from "../controllers/routeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// POST /api/route/calculate
router.post("/calculate", protect, calculateRoute);

export default router;
