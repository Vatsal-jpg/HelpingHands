import express from "express";
import { registerNGO, loginNGO, getNGOProfile } from "../controllers/ngoController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/register-ngo", registerNGO);
router.post("/login-ngo", loginNGO);
router.get("/profile-ngo", authenticate, getNGOProfile);

export default router;
