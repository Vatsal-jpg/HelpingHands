// backend/controllers/volunteerController.js
import Volunteer from "../models/Volunteer.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";

// Predefined options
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

const availabilityOptions = ["Weekdays", "Weekends", "Anytime"];

// Winston Logger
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

// Helper: JWT Generator
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// @route POST /api/volunteers/register-volunteer
export const registerVolunteer = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    logger.info(`Register attempt: ${email}`);

    if (!name || !email || !password) {
      logger.warn("Registration failed — missing fields");
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingVolunteer = await Volunteer.findOne({ email });
    if (existingVolunteer) {
      logger.warn(`Volunteer already exists: ${email}`);
      return res
        .status(400)
        .json({ success: false, message: "Volunteer already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const volunteer = await Volunteer.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });
    const token = generateToken(volunteer._id);

    logger.info(`Volunteer registered: ${volunteer.email}`);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      volunteer: {
        _id: volunteer._id,
        name: volunteer.name,
        email: volunteer.email,
        phone: volunteer.phone,
      },
      token,
    });
  } catch (error) {
    logger.error(`Register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/volunteers/login-volunteer
export const loginVolunteer = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("Login failed — missing credentials");
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });
    }

    const volunteer = await Volunteer.findOne({ email });
    if (!volunteer) {
      logger.warn(`Invalid login — no user: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, volunteer.password);
    if (!isMatch) {
      logger.warn(`Invalid login — wrong password: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(volunteer._id);

    logger.info(`Volunteer logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "Login successful",
      volunteer: {
        _id: volunteer._id,
        name: volunteer.name,
        email: volunteer.email,
        phone: volunteer.phone,
        onboardingCompleted: volunteer.onboardingCompleted,
      },
      token,
    });
  } catch (error) {
    logger.error(`Login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/volunteers/profile-volunteer
export const getVolunteerProfile = async (req, res) => {
  try {
    const volunteer = req.volunteer;
    logger.info(`Profile fetched for: ${volunteer.email}`);

    res.status(200).json({
      success: true,
      volunteer: {
        _id: volunteer._id,
        name: volunteer.name,
        email: volunteer.email,
        phone: volunteer.phone,
        profileImage: volunteer.profileImage,
        location: volunteer.location,
        bio: volunteer.bio,
        interests: volunteer.interests,
        availability: volunteer.availability,
        skills: volunteer.skills,
        experience: volunteer.experience,
        onboardingCompleted: volunteer.onboardingCompleted,
      },
    });
  } catch (error) {
    logger.error(`Profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/volunteers/onboarding
export const completeVolunteerOnboarding = async (req, res) => {
  try {
    const volunteerId = req.volunteer._id;
    const {
      profileImage,
      location,
      bio,
      interests,
      availability,
      skills,
      experience,
    } = req.body;

    logger.info(`Onboarding attempt for volunteer: ${req.volunteer.email}`);

    // Validate required fields
    if (!location) {
      logger.warn("Onboarding failed — location missing");
      return res.status(400).json({
        success: false,
        message: "Location is required",
      });
    }

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      logger.warn("Onboarding failed — no interests selected");
      return res.status(400).json({
        success: false,
        message: "At least one interest is required",
      });
    }

    // Validate interests
    if (interests.some((interest) => !eventTypes.includes(interest))) {
      logger.warn("Onboarding failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate skills
    if (skills && skills.some((skill) => !skillOptions.includes(skill))) {
      logger.warn("Onboarding failed — invalid skills");
      return res.status(400).json({
        success: false,
        message: "Invalid skills provided",
      });
    }

    // Validate availability
    if (availability && !availabilityOptions.includes(availability)) {
      logger.warn("Onboarding failed — invalid availability");
      return res.status(400).json({
        success: false,
        message: "Invalid availability provided",
      });
    }

    // Update volunteer with onboarding data
    const updatedVolunteer = await Volunteer.findByIdAndUpdate(
      volunteerId,
      {
        profileImage: profileImage || undefined,
        location,
        bio: bio || undefined,
        interests,
        availability: availability || undefined,
        skills: skills || [],
        experience: experience || undefined,
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedVolunteer) {
      logger.error("Volunteer not found during onboarding");
      return res.status(404).json({
        success: false,
        message: "Volunteer not found",
      });
    }

    logger.info(`Onboarding completed for: ${updatedVolunteer.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      volunteer: updatedVolunteer,
    });
  } catch (error) {
    logger.error(`Onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};

// @route PUT /api/volunteers/update-profile
export const updateVolunteerProfile = async (req, res) => {
  try {
    const volunteerId = req.volunteer._id;
    const { name, bio, location, phone, profileImage, interests, availability, skills, experience } = req.body;

    // Validate interests
    if (interests && (!Array.isArray(interests) || interests.some((interest) => !eventTypes.includes(interest)))) {
      logger.warn("Profile update failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate skills
    if (skills && (!Array.isArray(skills) || skills.some((skill) => !skillOptions.includes(skill)))) {
      logger.warn("Profile update failed — invalid skills");
      return res.status(400).json({
        success: false,
        message: "Invalid skills provided",
      });
    }

    // Validate availability
    if (availability && !availabilityOptions.includes(availability)) {
      logger.warn("Profile update failed — invalid availability");
      return res.status(400).json({
        success: false,
        message: "Invalid availability provided",
      });
    }

    const updatedVolunteer = await Volunteer.findByIdAndUpdate(
      volunteerId,
      {
        ...(name && { name }),
        ...(bio && { bio }),
        ...(location && { location }),
        ...(phone && { phone }),
        ...(profileImage && { profileImage }),
        ...(interests && { interests }),
        ...(availability && { availability }),
        ...(skills && { skills }),
        ...(experience && { experience }),
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedVolunteer) {
      return res.status(404).json({ success: false, message: "Volunteer not found" });
    }

    logger.info(`Profile updated for: ${updatedVolunteer.email}`);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      volunteer: updatedVolunteer,
    });
  } catch (error) {
    logger.error(`Profile update error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};