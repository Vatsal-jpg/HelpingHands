import express from "express";
import { registerDonor, loginDonor, getDonorProfile } from "../controllers/donorController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/register-donor", registerDonor);
router.post("/login-donor", loginDonor);
router.get("/profile-donor", authenticate, getDonorProfile);

export default router;
