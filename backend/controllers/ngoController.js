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

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// ✅ REGISTER NGO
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

// ✅ LOGIN NGO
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
      },
      token,
    });
  } catch (error) {
    logger.error(`NGO login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET NGO PROFILE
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
      },
    });
  } catch (error) {
    logger.error(`NGO profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};
