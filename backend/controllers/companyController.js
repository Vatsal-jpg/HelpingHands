// backend/controllers/companyController.js
import Company from "../models/Company.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";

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

const companySizes = ["1-10", "11-50", "51-200", "201-500", "501+"];
const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Non-Profit",
  "Hospitality",
  "Consulting",
  "Other",
];

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// @route POST /api/companies/register-company
export const registerCompany = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    logger.info(`Register attempt (Company): ${email}`);

    if (!name || !email || !password || !phone) {
      logger.warn("Company registration failed — missing fields");
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingCompany = await Company.findOne({ email });
    if (existingCompany) {
      logger.warn(`Company already exists: ${email}`);
      return res.status(400).json({ success: false, message: "Company already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const company = await Company.create({ name, email, password: hashedPassword, phone });

    const token = generateToken(company._id);
    logger.info(`Company registered successfully: ${email}`);

    res.status(201).json({
      success: true,
      message: "Company registration successful",
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        phone: company.phone,
      },
      token,
    });
  } catch (error) {
    logger.error(`Company register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/companies/login-company
export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Login attempt (Company): ${email}`);

    if (!email || !password) {
      logger.warn("Company login failed — missing credentials");
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    const company = await Company.findOne({ email });
    if (!company) {
      logger.warn(`Invalid company login — user not found: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch) {
      logger.warn(`Invalid company login — wrong password: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(company._id);
    logger.info(`Company logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "Login successful",
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        phone: company.phone,
        onboardingCompleted: company.onboardingCompleted,
      },
      token,
    });
  } catch (error) {
    logger.error(`Company login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/companies/profile-company
export const getCompanyProfile = async (req, res) => {
  try {
    const company = req.company;
    logger.info(`Profile fetched (Company): ${company.email}`);

    res.status(200).json({
      success: true,
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        phone: company.phone,
        profileImage: company.profileImage,
        location: company.location,
        bio: company.bio,
        interests: company.interests,
        companySize: company.companySize,
        industry: company.industry,
        experience: company.experience,
      },
    });
  } catch (error) {
    logger.error(`Company profile error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/companies/update-profile
export const updateCompanyProfile = async (req, res) => {
  try {
    const companyId = req.company._id;
    const {
      name,
      phone,
      profileImage,
      location,
      bio,
      interests,
      companySize,
      industry,
      experience,
    } = req.body;

    logger.info(`Company profile update attempt for ID: ${companyId}`);

    // Validate interests
    if (interests && (!Array.isArray(interests) || interests.some((interest) => !eventTypes.includes(interest)))) {
      logger.warn("Company profile update failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate companySize
    if (companySize && !companySizes.includes(companySize)) {
      logger.warn("Company profile update failed — invalid company size");
      return res.status(400).json({
        success: false,
        message: "Invalid company size provided",
      });
    }

    // Validate industry
    if (industry && !industries.includes(industry)) {
      logger.warn("Company profile update failed — invalid industry");
      return res.status(400).json({
        success: false,
        message: "Invalid industry provided",
      });
    }

    const updatedCompany = await Company.findByIdAndUpdate(
      companyId,
      {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(profileImage && { profileImage }),
        ...(location && { location }),
        ...(bio && { bio }),
        ...(interests && { interests }),
        ...(companySize && { companySize }),
        ...(industry && { industry }),
        ...(experience && { experience }),
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedCompany) {
      logger.error("Company not found during profile update");
      return res.status(404).json({ success: false, message: "Company not found" });
    }

    logger.info(`Company profile updated for: ${updatedCompany.email}`);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      company: {
        _id: updatedCompany._id,
        name: updatedCompany.name,
        email: updatedCompany.email,
        phone: updatedCompany.phone,
        profileImage: updatedCompany.profileImage,
        location: updatedCompany.location,
        bio: updatedCompany.bio,
        interests: updatedCompany.interests,
        companySize: updatedCompany.companySize,
        industry: updatedCompany.industry,
        experience: updatedCompany.experience,
      },
    });
  } catch (error) {
    logger.error(`Company profile update error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/companies/onboarding
export const completeCompanyOnboarding = async (req, res) => {
  try {
    const companyId = req.company._id;
    const {
      profileImage,
      location,
      bio,
      interests,
      companySize,
      industry,
      experience,
    } = req.body;

    logger.info(`Onboarding attempt for company: ${req.company.email}`);

    // Validate required fields
    if (!location) {
      logger.warn("Company onboarding failed — location missing");
      return res.status(400).json({
        success: false,
        message: "Location is required",
      });
    }

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      logger.warn("Company onboarding failed — no interests selected");
      return res.status(400).json({
        success: false,
        message: "At least one interest is required",
      });
    }

    // Validate interests
    if (interests.some((interest) => !eventTypes.includes(interest))) {
      logger.warn("Company onboarding failed — invalid interests");
      return res.status(400).json({
        success: false,
        message: "Invalid interests provided",
      });
    }

    // Validate companySize
    if (companySize && !companySizes.includes(companySize)) {
      logger.warn("Company onboarding failed — invalid company size");
      return res.status(400).json({
        success: false,
        message: "Invalid company size provided",
      });
    }

    // Validate industry
    if (industry && !industries.includes(industry)) {
      logger.warn("Company onboarding failed — invalid industry");
      return res.status(400).json({
        success: false,
        message: "Invalid industry provided",
      });
    }

    // Update company with onboarding data
    const updatedCompany = await Company.findByIdAndUpdate(
      companyId,
      {
        profileImage: profileImage || undefined,
        location,
        bio: bio || undefined,
        interests,
        companySize: companySize || undefined,
        industry: industry || undefined,
        experience: experience || undefined,
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedCompany) {
      logger.error("Company not found during onboarding");
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    logger.info(`Onboarding completed for company: ${updatedCompany.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      company: updatedCompany,
    });
  } catch (error) {
    logger.error(`Company onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};