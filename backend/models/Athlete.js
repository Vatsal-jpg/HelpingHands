import mongoose from "mongoose";

const athleteSchema = new mongoose.Schema({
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
  achievements: [
    {
      type: String,
    },
  ],
  raisedFunds: {
    type: Number,
    default: 0,
  },
  requiredFunds: {
    type: Number,
    required: true,
  },
  donors: [
    {
      type: String,
    },
  ],

  // ---- Onboarding Fields ----
  profileImage: {
    type: String,
  },
  location: {
    type: String,
  },
  bio: {
    type: String,
    maxLength: 500,
  },
  experience: {
    type: String,
  },
  interests: [
    {
      type: String,
    },
  ],
  onboardingCompleted: {
    type: Boolean,
    default: false,
  },
});

const Athlete = mongoose.model("Athlete", athleteSchema);
export default Athlete;
