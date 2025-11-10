import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";
import Athlete from "../models/Athlete.js";

// ---- Winston Logger ----
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level}: ${message}`)
  ),
  transports: [new winston.transports.Console()],
});

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// ---- Predefined Interests ----
const athleteInterests = [
  "Food Distribution",
  "Educational Workshops",
  "Healthcare Camps",
  "Environmental Conservation",
  "Community Building",
  "Disaster Relief",
  "Animal Welfare",
  "Arts & Culture",
  "Sports & Recreation",
  "Technology & Innovation",
];

// ✅ REGISTER ATHLETE
export const registerAthlete = async (req, res) => {
  try {
    const { name, email, password, phone, sport, achievements, requiredFunds } = req.body;
    logger.info(`Athlete Register attempt: ${email}`);

    if (!name || !email || !password || !phone || !sport || !requiredFunds) {
      logger.warn("Athlete registration failed — missing fields");
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    const existingAthlete = await Athlete.findOne({ email });
    if (existingAthlete) {
      logger.warn(`Athlete already exists: ${email}`);
      return res.status(400).json({ success: false, message: "Athlete already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const athlete = await Athlete.create({
      name,
      email,
      password: hashedPassword,
      phone,
      sport,
      achievements,
      requiredFunds,
      donors: [],
    });

    const token = generateToken(athlete._id);
    logger.info(`Athlete registered successfully: ${athlete.email}`);

    res.status(201).json({
      success: true,
      message: "Athlete registration successful",
      athlete,
      token,
    });
  } catch (error) {
    logger.error(`Athlete register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ LOGIN ATHLETE
export const loginAthlete = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Athlete Login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("Athlete login failed — missing credentials");
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    const athlete = await Athlete.findOne({ email });
    if (!athlete) {
      logger.warn(`Invalid Athlete login — no user: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, athlete.password);
    if (!isMatch) {
      logger.warn(`Invalid Athlete login — wrong password: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(athlete._id);
    logger.info(`Athlete logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "Athlete login successful",
      athlete,
      token,
    });
  } catch (error) {
    logger.error(`Athlete login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET ATHLETE PROFILE
export const getAthleteProfile = async (req, res) => {
  try {
    const athlete = req.athlete;
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Athlete profile fetched for: ${athlete.email}`);
    res.status(200).json({ success: true, athlete });
  } catch (error) {
    logger.error(`Athlete profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ UPDATE FUNDS
export const updateFunds = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, donorId } = req.body;

    if (!amount || !donorId) {
      logger.warn("Update funds failed — missing amount or donorId");
      return res.status(400).json({ success: false, message: "Amount and donorId are required" });
    }

    const athlete = await Athlete.findById(id);
    if (!athlete) {
      logger.warn(`Athlete not found for update: ${id}`);
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    athlete.raisedFunds += Number(amount);
    athlete.donors.push(donorId);
    await athlete.save();

    logger.info(`Funds updated for ${athlete.email} | Amount: ${amount} | Donor: ${donorId}`);

    res.status(200).json({
      success: true,
      message: "Funds updated successfully",
      updatedRaisedFunds: athlete.raisedFunds,
      donors: athlete.donors,
    });
  } catch (error) {
    logger.error(`Update funds error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ COMPLETE ATHLETE ONBOARDING
export const completeAthleteOnboarding = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const { profileImage, location, bio, experience, interests } = req.body;

    logger.info(`Onboarding attempt for athlete: ${req.athlete.email}`);

    // Validate required fields
    if (!location) {
      logger.warn("Athlete onboarding failed — location missing");
      return res.status(400).json({ success: false, message: "Location is required" });
    }

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      logger.warn("Athlete onboarding failed — no interests selected");
      return res.status(400).json({ success: false, message: "At least one interest is required" });
    }

    // Validate interests
    if (interests.some((interest) => !athleteInterests.includes(interest))) {
      logger.warn("Athlete onboarding failed — invalid interests");
      return res.status(400).json({ success: false, message: "Invalid interests provided" });
    }

    const updatedAthlete = await Athlete.findByIdAndUpdate(
      athleteId,
      {
        profileImage: profileImage || undefined,
        location,
        bio: bio || undefined,
        experience: experience || undefined,
        interests,
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedAthlete) {
      logger.error("Athlete not found during onboarding");
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Onboarding completed for athlete: ${updatedAthlete.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      athlete: updatedAthlete,
    });
  } catch (error) {
    logger.error(`Athlete onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};
