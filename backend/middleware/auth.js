import jwt from "jsonwebtoken";
import Volunteer from "../models/Volunteer.js";
import Donor from "../models/Donor.js";
import NGO from "../models/Ngo.js";
import Company from "../models/Company.js";
import Athlete from "../models/Athlete.js";

export const authenticate = async (req, res, next) => {
  try {
    const token =
      req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Try finding user in all collections
    let user =
      (await Volunteer.findById(decoded.id)) ||
      (await Donor.findById(decoded.id)) ||
      (await NGO.findById(decoded.id))||
      (await Company.findById(decoded.id))||
      (await Athlete.findById(decoded.id));

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid authentication token" });
    }

    // Attach user type dynamically
    req.volunteer = user instanceof Volunteer ? user : null;
    req.donor = user instanceof Donor ? user : null;
    req.ngo = user instanceof NGO ? user : null;
    req.company = user instanceof Company ? user : null;
    req.athlete = user instanceof Athlete ? user : null;

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ success: false, message: "Token expired" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
