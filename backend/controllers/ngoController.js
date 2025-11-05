// backend/controllers/ngoController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";
import NGO from "../models/Ngo.js";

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

// ---- Predefined Options ----
const eventTypes = [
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

const skillOptions = [
  "Event Management",
  "Marketing & Outreach",
  "Fundraising",
  "Teaching & Training",
  "Medical Services",
  "Counseling",
  "Technical Skills",
  "Logistics & Planning",
  "Photography/Videography",
  "Social Media Management",
];

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// @route POST /api/ngos/register-ngo
export const registerNGO = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    logger.info(`NGO Register attempt: ${email}`);

    if (!name || !email || !password || !phone) {
      logger.warn("NGO registration failed — missing fields");
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingNGO = await NGO.findOne({ email });
    if (existingNGO) {
      logger.warn(`NGO already exists: ${email}`);
      return res
        .status(400)
        .json({ success: false, message: "NGO already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const ngo = await NGO.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });
    const token = generateToken(ngo._id);

    logger.info(`NGO registered: ${ngo.email}`);

    res.status(201).json({
      success: true,
      message: "NGO registration successful",
      ngo: {
        _id: ngo._id,
        name: ngo.name,
        email: ngo.email,
        phone: ngo.phone,
      },
      token,
    });
  } catch (error) {
    logger.error(`NGO register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/ngos/login-ngo
export const loginNGO = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`NGO Login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("NGO login failed — missing credentials");
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });
    }

    const ngo = await NGO.findOne({ email });
    if (!ngo) {
      logger.warn(`Invalid NGO login — no user: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, ngo.password);
    if (!isMatch) {
      logger.warn(`Invalid NGO login — wrong password: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(ngo._id);

    logger.info(`NGO logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "NGO login successful",
      ngo: {
        _id: ngo._id,
        name: ngo.name,
        email: ngo.email,
        phone: ngo.phone,
        onboardingCompleted: ngo.onboardingCompleted,
      },
      token,
    });
  } catch (error) {
    logger.error(`NGO login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/ngos/profile-ngo
export const getNGOProfile = async (req, res) => {
  try {
    const ngo = req.ngo;
    if (!ngo) {
      return res.status(404).json({ success: false, message: "NGO not found" });
    }

    logger.info(`NGO profile fetched for: ${ngo.email}`);

    res.status(200).json({
      success: true,
      ngo: {
        _id: ngo._id,
        name: ngo.name,
        email: ngo.email,
        phone: ngo.phone,
        profileImage: ngo.profileImage,
        location: ngo.location,
        bio: ngo.bio,
        interests: ngo.interests,
        organizationName: ngo.organizationName,
        organizationType: ngo.organizationType,
        skills: ngo.skills,
        experience: ngo.experience,
      },
    });
  } catch (error) {
    logger.error(`NGO profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/ngos/update-profile
export const updateNGOProfile = async (req, res) => {
  try {
    const ngoId = req.ngo._id;
    const {
      name,
      phone,
      profileImage,
      location,
      bio,
      interests,
      organizationName,
      organizationType,
      skills,
      experience,
    } = req.body;

    logger.info(`NGO profile update attempt for ID: ${ngoId}`);

    // Validate interests
    if (interests && (!Array.isArray(interests) || interests.some((interest) => !eventTypes.includes(interest)))) {
      logger.warn("NGO profile update failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate skills
    if (skills && (!Array.isArray(skills) || skills.some((skill) => !skillOptions.includes(skill)))) {
      logger.warn("NGO profile update failed — invalid skills");
      return res.status(400).json({
        success: false,
        message: "Invalid skills provided",
      });
    }

    const updatedNGO = await NGO.findByIdAndUpdate(
      ngoId,
      {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(profileImage && { profileImage }),
        ...(location && { location }),
        ...(bio && { bio }),
        ...(interests && { interests }),
        ...(organizationName && { organizationName }),
        ...(organizationType && { organizationType }),
        ...(skills && { skills }),
        ...(experience && { experience }),
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedNGO) {
      logger.error("NGO not found during profile update");
      return res.status(404).json({ success: false, message: "NGO not found" });
    }

    logger.info(`NGO profile updated for: ${updatedNGO.email}`);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      ngo: {
        _id: updatedNGO._id,
        name: updatedNGO.name,
        email: updatedNGO.email,
        phone: updatedNGO.phone,
        profileImage: updatedNGO.profileImage,
        location: updatedNGO.location,
        bio: updatedNGO.bio,
        interests: updatedNGO.interests,
        organizationName: updatedNGO.organizationName,
        organizationType: updatedNGO.organizationType,
        skills: updatedNGO.skills,
        experience: updatedNGO.experience,
      },
    });
  } catch (error) {
    logger.error(`NGO profile update error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/ngos/onboarding
export const completeNGOOnboarding = async (req, res) => {
  try {
    const ngoId = req.ngo._id;
    const {
      profileImage,
      location,
      bio,
      interests,
      organizationName,
      organizationType,
      skills,
      experience,
    } = req.body;

    logger.info(`Onboarding attempt for NGO: ${req.ngo.email}`);

    // Validate required fields
    if (!location) {
      logger.warn("NGO onboarding failed — location missing");
      return res.status(400).json({
        success: false,
        message: "Location is required",
      });
    }

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      logger.warn("NGO onboarding failed — no interests selected");
      return res.status(400).json({
        success: false,
        message: "At least one interest is required",
      });
    }

    // Validate interests
    if (interests.some((interest) => !eventTypes.includes(interest))) {
      logger.warn("NGO onboarding failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate skills
    if (skills && skills.some((skill) => !skillOptions.includes(skill))) {
      logger.warn("NGO onboarding failed — invalid skills");
      return res.status(400).json({
        success: false,
        message: "Invalid skills provided",
      });
    }

    // Update NGO with onboarding data
    const updatedNGO = await NGO.findByIdAndUpdate(
      ngoId,
      {
        profileImage: profileImage || undefined,
        location,
        bio: bio || undefined,
        interests,
        organizationName: organizationName || undefined,
        organizationType: organizationType || undefined,
        skills: skills || [],
        experience: experience || undefined,
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedNGO) {
      logger.error("NGO not found during onboarding");
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    logger.info(`Onboarding completed for NGO: ${updatedNGO.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      ngo: updatedNGO,
    });
  } catch (error) {
    logger.error(`NGO onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};