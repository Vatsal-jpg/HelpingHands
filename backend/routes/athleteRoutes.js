import express from "express";
import {registerAthlete, loginAthlete, getAthleteProfile, updateFunds , completeAthleteOnboarding} from "../controllers/athleteController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/register-athlete", registerAthlete);

router.post("/login-athlete", loginAthlete);

router.get("/profile-athlete", authenticate, getAthleteProfile);

router.post("/onboarding", authenticate, completeAthleteOnboarding);

router.patch("/update-funds/:id", authenticate, updateFunds);

export default router;