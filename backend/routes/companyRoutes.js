// backend/routes/companyRoutes.js
import express from "express";
import { registerCompany, loginCompany, getCompanyProfile } from "../controllers/companyController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Register Company
router.post("/register-company", registerCompany);

// Login Company
router.post("/login-company", loginCompany);

// Get Company Profile (Protected)
router.get("/profile-company", authenticate, getCompanyProfile);

export default router;
