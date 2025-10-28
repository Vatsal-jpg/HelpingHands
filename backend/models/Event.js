import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  startDate: {
    type: Date,
    required: true,
  },

  endDate: {
    type: Date,
    required: true,
  },

  mode: {
    type: String,
    enum: ["Physical", "Virtual", "Hybrid"],
    required: true,
  },

  location: {
    type: String,
  },

  city: { type: String },
  country: { type: String },

  visibility: {
    type: String,
    enum: ["Private", "Company", "Public"],
    default: "Company",
  },

  capacity: {
    type: Number,
    default: 0,
  },

  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  esgPillars: [
    {
      type: String,
      enum: ["Environment", "Social", "Governance"],
    },
  ],

  sdgGoals: [
    {
      type: Number, // store SDG index: 1 to 17
    },
  ],

  beneficiaries: {
    type: String,
    enum: [
      "Employees",
      "Local Community",
      "Students",
      "Public",
      "NGO Partners",
    ],
  },

  expectedImpact: {
    type: String, 
  },

  images: [
    {
      type: String,
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Event = mongoose.model("Event", eventSchema);
export default Event;
