import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";
import Sportsperson from "../models/Sportsperson.js";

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

// ✅ REGISTER SPORTSPERSON
export const registerSportsperson = async (req, res) => {
  try {
    const { name, email, password, phone, sport, achievements, requiredFunds } = req.body;
    logger.info(`Sportsperson Register attempt: ${email}`);

    if (!name || !email || !password || !phone || !sport || !requiredFunds) {
      logger.warn("Sportsperson registration failed — missing fields");
      return res
        .status(400)
        .json({ success: false, message: "All required fields must be filled" });
    }

    const existingSportsperson = await Sportsperson.findOne({ email });
    if (existingSportsperson) {
      logger.warn(`Sportsperson already exists: ${email}`);
      return res
        .status(400)
        .json({ success: false, message: "Sportsperson already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const sportsperson = await Sportsperson.create({
      name,
      email,
      password: hashedPassword,
      phone,
      sport,
      achievements,
      requiredFunds,
      donors: [],
    });

    const token = generateToken(sportsperson._id);
    logger.info(`Sportsperson registered: ${sportsperson.email}`);

    res.status(201).json({
      success: true,
      message: "Sportsperson registration successful",
      sportsperson,
      token,
    });
  } catch (error) {
    logger.error(`Sportsperson register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ LOGIN SPORTSPERSON
export const loginSportsperson = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Sportsperson Login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("Sportsperson login failed — missing credentials");
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });
    }

    const sportsperson = await Sportsperson.findOne({ email });
    if (!sportsperson) {
      logger.warn(`Invalid Sportsperson login — no user: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, sportsperson.password);
    if (!isMatch) {
      logger.warn(`Invalid Sportsperson login — wrong password: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(sportsperson._id);
    logger.info(`Sportsperson logged in: ${email}`);

    res.status(200).json({
      success: true,
      message: "Sportsperson login successful",
      sportsperson,
      token,
    });
  } catch (error) {
    logger.error(`Sportsperson login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET SPORTSPERSON PROFILE
export const getSportspersonProfile = async (req, res) => {
  try {
    const sportsperson = req.sportsperson;
    if (!sportsperson) {
      return res
        .status(404)
        .json({ success: false, message: "Sportsperson not found" });
    }

    logger.info(`Sportsperson profile fetched for: ${sportsperson.email}`);
    res.status(200).json({ success: true, sportsperson });
  } catch (error) {
    logger.error(`Sportsperson profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ UPDATE FUNDS
// @route PATCH /api/sportspersons/update-funds/:id
export const updateFunds = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, donorId } = req.body;

    if (!amount || !donorId) {
      logger.warn("Update funds failed — missing amount or donorId");
      return res
        .status(400)
        .json({ success: false, message: "Amount and donorId are required" });
    }

    const sportsperson = await Sportsperson.findById(id);
    if (!sportsperson) {
      logger.warn(`Sportsperson not found for update: ${id}`);
      return res
        .status(404)
        .json({ success: false, message: "Sportsperson not found" });
    }

    sportsperson.raisedFunds += Number(amount);
    sportsperson.donors = sportsperson.donors || [];
    sportsperson.donors.push(donorId);

    await sportsperson.save();

    logger.info(
      `Funds updated for ${sportsperson.email} | Amount: ${amount} | Donor: ${donorId}`
    );

    res.status(200).json({
      success: true,
      message: "Funds updated successfully",
      updatedRaisedFunds: sportsperson.raisedFunds,
      donors: sportsperson.donors,
    });
  } catch (error) {
    logger.error(`Update funds error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};
