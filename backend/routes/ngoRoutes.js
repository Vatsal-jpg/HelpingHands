// backend/routes/ngoRoutes.js
import express from "express";
import { 
    registerNGO, 
    loginNGO, 
    getNGOProfile,
    completeNGOOnboarding, 
    updateNGOProfile
} from "../controllers/ngoController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Auth routes
router.post("/register-ngo", registerNGO);
router.post("/login-ngo", loginNGO);

// Profile routes (Protected)
router.get("/profile-ngo", authenticate, getNGOProfile);

// Onboarding route (Protected)
router.post("/onboarding", authenticate, completeNGOOnboarding);

router.put("/update-profile", authenticate, updateNGOProfile);

export default router;