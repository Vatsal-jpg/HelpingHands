// backend/models/NGO.js
import mongoose from "mongoose";

const ngoSchema = new mongoose.Schema({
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
    organizationName: {
        type: String,
        required: false,
    },
    organizationType: {
        type: String,
        required: false,
    },
    skills: [{
        type: String,
        required: false,
    }],
    experience: {
        type: String,
        required: false,
    },
    onboardingCompleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const NGO = mongoose.model("NGO", ngoSchema);
export default NGO;