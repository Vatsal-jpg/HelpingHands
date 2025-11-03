// backend/controllers/donorController.js
import Donor from "../models/Donor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";

// ---- Winston Logger ----
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level}: ${message}`;
    })
  ),
  transports: [new winston.transports.Console()],
});

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// @route POST /api/donors/register-donor
export const registerDonor = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    logger.info(`Donor register attempt: ${email}`);

    if (!name || !email || !password || !phone) {
      logger.warn("Donor registration failed — missing fields");
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingDonor = await Donor.findOne({ email });
    if (existingDonor) {
      logger.warn(`Donor already exists: ${email}`);
      return res
        .status(400)
        .json({ success: false, message: "Donor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const donor = await Donor.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });

    const token = generateToken(donor._id);

    logger.info(`Donor registered: ${donor.email}`);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      donor: {
        _id: donor._id,
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
      },
      token,
    });
  } catch (error) {
    logger.error(`Donor register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/donors/login-donor
export const loginDonor = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Donor login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("Donor login failed — missing credentials");
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });
    }

    const donor = await Donor.findOne({ email });
    if (!donor) {
      logger.warn(`Invalid donor login — no user: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, donor.password);
    if (!isMatch) {
      logger.warn(`Invalid donor login — wrong password: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(donor._id);

    logger.info(`Donor logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "Login successful",
      donor: {
        _id: donor._id,
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        onboardingCompleted: donor.onboardingCompleted,
      },
      token,
    });
  } catch (error) {
    logger.error(`Donor login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/donors/profile-donor
export const getDonorProfile = async (req, res) => {
  try {
    const donor = req.volunteer || req.donor; // reusing same middleware
    logger.info(`Donor profile fetched for: ${donor.email}`);

    res.status(200).json({
      success: true,
      donor: {
        _id: donor._id,
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        profileImage: donor.profileImage,
        location: donor.location,
        bio: donor.bio,
        interests: donor.interests,
        experience: donor.experience,
        onboardingCompleted: donor.onboardingCompleted,
      },
    });
  } catch (error) {
    logger.error(`Donor profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/donors/onboarding
export const completeDonorOnboarding = async (req, res) => {
  try {
    const donor = req.volunteer || req.donor; // reusing same middleware
    const donorId = donor._id;
    const {
      profileImage,
      location,
      bio,
      interests,
      experience,
    } = req.body;

    logger.info(`Onboarding attempt for donor: ${donor.email}`);

    // Validate required fields
    if (!location) {
      logger.warn("Donor onboarding failed — location missing");
      return res.status(400).json({
        success: false,
        message: "Location is required",
      });
    }

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      logger.warn("Donor onboarding failed — no interests selected");
      return res.status(400).json({
        success: false,
        message: "At least one interest is required",
      });
    }

    // Update donor with onboarding data
    const updatedDonor = await Donor.findByIdAndUpdate(
      donorId,
      {
        profileImage: profileImage || undefined,
        location,
        bio: bio || undefined,
        interests,
        experience: experience || undefined,
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedDonor) {
      logger.error("Donor not found during onboarding");
      return res.status(404).json({
        success: false,
        message: "Donor not found",
      });
    }

    logger.info(`Onboarding completed for donor: ${updatedDonor.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      donor: updatedDonor,
    });
  } catch (error) {
    logger.error(`Donor onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};