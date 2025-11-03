// backend/models/Volunteer.js
import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema({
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
        required: false,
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
    availability: {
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

const Volunteer = mongoose.model('Volunteer', volunteerSchema);
export default Volunteer;