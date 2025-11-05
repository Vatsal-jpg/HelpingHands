// backend/routes/companyRoutes.js
import express from "express";
import { 
    registerCompany, 
    loginCompany, 
    getCompanyProfile,
    completeCompanyOnboarding, 
    updateCompanyProfile
} from "../controllers/companyController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Auth routes
router.post("/register-company", registerCompany);
router.post("/login-company", loginCompany);

// Profile routes (Protected)
router.get("/profile-company", authenticate, getCompanyProfile);

// Onboarding route (Protected)
router.post("/onboarding", authenticate, completeCompanyOnboarding);

router.put("/update-profile", authenticate, updateCompanyProfile);

export default router;