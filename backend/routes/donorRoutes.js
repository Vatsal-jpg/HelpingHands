// backend/routes/donorRoutes.js
import express from "express";
import { 
    registerDonor, 
    loginDonor, 
    getDonorProfile,
    completeDonorOnboarding 
} from "../controllers/donorController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Auth routes
router.post("/register-donor", registerDonor);
router.post("/login-donor", loginDonor);

// Profile routes (Protected)
router.get("/profile-donor", authenticate, getDonorProfile);

// Onboarding route (Protected)
router.post("/onboarding", authenticate, completeDonorOnboarding);

export default router;