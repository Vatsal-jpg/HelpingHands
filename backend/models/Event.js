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
    required: true,
    refPath: "organizerModel",
  },
  
  organizerName: {
  type: String,
  required: true
},


  organizerModel: {
    type: String,
    required: true,
    enum: ["NGO", "Company"],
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

  // 👇 Added registration section
  registrations: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: "registrations.userModel", // dynamically reference based on model type
        required: true,
      },
      userModel: {
        type: String,
        required: true,
        enum: ["Volunteer", "Donor"], // can adjust based on your models
      },
      registeredAt: {
        type: Date,
        default: Date.now,
      },
      status: {
        type: String,
        enum: ["Registered", "Cancelled"],
        default: "Registered",
      },
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Event = mongoose.model("Event", eventSchema);
export default Event;
