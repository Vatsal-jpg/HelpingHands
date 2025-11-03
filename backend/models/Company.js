// backend/models/Company.js
import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        minLength: 5,
    },
    password: {
        type: String,
        required: true,
        minLength: 1,
    },
    phone: {
        type: Number,
        required: true,  
        minLength: 3,
    },
    // Onboarding fields
    profileImage: {
        type: String,
        required: false,
    },
    location: {
        type: String,
        required: false,
    },
    bio: {
        type: String,
        required: false,
    },
    interests: [{
        type: String,
        required: false,
    }],
    companySize: {
        type: String,
        required: false,
    },
    industry: {
        type: String,
        required: false,
    },
    experience: {
        type: String,
        required: false,
    },
    onboardingCompleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const Company = mongoose.model("Company", companySchema);
export default Company;