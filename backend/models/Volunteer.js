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
        minLength: 6,
    },
    phone: {
        type: Number,
        required: false,
        minLength: 10,
    },
}, { timestamps: true });

const Volunteer = mongoose.model('Volunteer', volunteerSchema);
export default Volunteer;
