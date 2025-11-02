import mongoose from "mongoose";

const sportspersonSchema = new mongoose.Schema({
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
    sport: {
        type: String,
        required: true,
    },
    achievements: [{
        type: String,
    }],
    raisedFunds: {
        type: Number,
        default: 0,
    },
    requiredFunds: {
        type: Number,
        required: true,
    },
    donors: [{
        type: String,
    }],
})

const Sportsperson = mongoose.model("Sportsperson", sportspersonSchema);
export default Sportsperson;