import express from "express";
import { registerSportsperson, loginSportsperson, getSportspersonProfile, updateFunds } from "../controllers/sportspersonController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/register-sportsperson", registerSportsperson);    

router.post("/login-sportsperson", loginSportsperson);

router.get("/profile-sportsperson", authenticate, getSportspersonProfile);

router.patch("/update-funds/:id", authenticate, updateFunds);

export default router;