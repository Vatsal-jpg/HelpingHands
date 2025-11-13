import mongoose from "mongoose";

const athleteSchema = new mongoose.Schema(
  {
    // ===== BASIC AUTHENTICATION =====
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },

    // ===== PROFILE INFORMATION =====
    profileImage: {
      type: String,
      default: null,
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other", "Prefer not to say"],
    },
    location: {
      city: String,
      state: String,
      country: { type: String, default: "India" },
    },
    bio: {
      type: String,
      maxLength: 1000,
    },

    // ===== ATHLETIC INFORMATION =====
    primarySport: {
      type: String,
      required: true,
    },
    secondarySports: [
      {
        type: String,
      },
    ],
    specialization: {
      type: String, // e.g., "100m Sprint", "Freestyle Swimming"
    },
    currentLevel: {
      type: String,
      enum: [
        "Beginner",
        "Amateur",
        "State Level",
        "National Level",
        "International Level",
        "Olympic Level",
      ],
    },
    careerStartYear: {
      type: Number,
    },

    // ===== COACH & TRAINING =====
    coachName: String,
    trainingCenter: String,
    trainingSchedule: String,

    // ===== ACHIEVEMENTS =====
    achievements: [
      {
        title: {
          type: String,
          required: true,
        },
        date: {
          type: Date,
          required: true,
        },
        location: String,
        sport: String,
        description: String,
        type: {
          type: String,
          enum: ["medal", "record", "award", "milestone"],
          default: "medal",
        },
        medal: {
          type: String,
          enum: ["Gold", "Silver", "Bronze", "Participation"],
        },
        image: String,
        certificateUrl: String,
        verified: {
          type: Boolean,
          default: false,
        },
        likes: {
          type: Number,
          default: 0,
        },
        comments: {
          type: Number,
          default: 0,
        },
      },
    ],

    // ===== STATISTICS =====
    stats: {
      totalMedals: {
        type: Number,
        default: 0,
      },
      goldMedals: {
        type: Number,
        default: 0,
      },
      silverMedals: {
        type: Number,
        default: 0,
      },
      bronzeMedals: {
        type: Number,
        default: 0,
      },
      nationalRecords: {
        type: Number,
        default: 0,
      },
      worldRanking: Number,
      nationalRanking: Number,
    },

    // ===== CAMPAIGN INFORMATION =====
    campaign: {
      title: String,
      description: String,
      story: String,
      goalAmount: {
        type: Number,
        default: 0,
      },
      raisedAmount: {
        type: Number,
        default: 0,
      },
      startDate: Date,
      endDate: Date,
      category: String,
      status: {
        type: String,
        enum: ["active", "completed", "paused", "draft"],
        default: "draft",
      },
      images: [String],
      videoUrl: String,
      milestones: [
        {
          amount: Number,
          description: String,
          achieved: {
            type: Boolean,
            default: false,
          },
          achievedDate: Date,
        },
      ],
    },

    // ===== FUNDRAISING =====
    donations: [
      {
        donorId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Donor",
        },
        donorName: String,
        amount: {
          type: Number,
          required: true,
        },
        message: String,
        date: {
          type: Date,
          default: Date.now,
        },
        type: {
          type: String,
          enum: ["one-time", "monthly"],
          default: "one-time",
        },
        anonymous: {
          type: Boolean,
          default: false,
        },
        thanked: {
          type: Boolean,
          default: false,
        },
      },
    ],

    // ===== CAMPAIGN UPDATES =====
    campaignUpdates: [
      {
        title: String,
        content: String,
        images: [String],
        date: {
          type: Date,
          default: Date.now,
        },
        likes: {
          type: Number,
          default: 0,
        },
        comments: [
          {
            userId: mongoose.Schema.Types.ObjectId,
            userName: String,
            text: String,
            date: {
              type: Date,
              default: Date.now,
            },
          },
        ],
      },
    ],

    // ===== SOCIAL MEDIA =====
    socialMedia: {
      instagram: String,
      twitter: String,
      facebook: String,
      youtube: String,
      website: String,
    },

    // ===== CAUSE & INTERESTS =====
    causeInterests: [
      {
        type: String,
        enum: [
          "Youth Sports Development",
          "Rural Sports Infrastructure",
          "Women in Sports",
          "Disability Sports",
          "Sports Education",
          "Fitness & Wellness",
          "Community Sports",
          "Sports Equipment Distribution",
          "Coaching & Mentorship",
          "Sports Healthcare",
        ],
      },
    ],

    // ===== TARGET IMPACT =====
    targetImpact: {
      numberOfBeneficiaries: Number,
      targetAgeGroup: String, // e.g., "8-15 years"
      targetRegion: String,
      impactDescription: String,
    },

    // ===== VERIFICATION =====
    verification: {
      isVerified: {
        type: Boolean,
        default: false,
      },
      verifiedBy: String,
      verificationDate: Date,
      documentsSubmitted: [
        {
          type: String,
          url: String,
          uploadDate: Date,
        },
      ],
    },

    // ===== EVENTS & ACTIVITIES =====
    upcomingEvents: [
      {
        title: String,
        date: Date,
        location: String,
        description: String,
        attendees: Number,
        type: {
          type: String,
          enum: ["training", "workshop", "competition", "fundraiser", "other"],
        },
      },
    ],

    // ===== ANALYTICS =====
    analytics: {
      profileViews: {
        type: Number,
        default: 0,
      },
      campaignViews: {
        type: Number,
        default: 0,
      },
      socialShares: {
        type: Number,
        default: 0,
      },
      averageDonation: {
        type: Number,
        default: 0,
      },
    },

    // ===== ONBOARDING =====
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },

    // ===== ACCOUNT STATUS =====
    accountStatus: {
      type: String,
      enum: ["active", "inactive", "suspended", "pending_verification"],
      default: "active",
    },

    // ===== NOTIFICATION PREFERENCES =====
    notificationPreferences: {
      email: {
        type: Boolean,
        default: true,
      },
      sms: {
        type: Boolean,
        default: false,
      },
      push: {
        type: Boolean,
        default: true,
      },
      donationAlerts: {
        type: Boolean,
        default: true,
      },
      campaignUpdates: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// ===== INDEXES FOR PERFORMANCE =====
athleteSchema.index({ email: 1 });
athleteSchema.index({ primarySport: 1 });
athleteSchema.index({ "location.city": 1 });
athleteSchema.index({ "campaign.status": 1 });

// ===== VIRTUAL FIELDS =====
athleteSchema.virtual("totalDonors").get(function () {
  return this.donations.length;
});

athleteSchema.virtual("campaignProgress").get(function () {
  if (!this.campaign.goalAmount) return 0;
  return (this.campaign.raisedAmount / this.campaign.goalAmount) * 100;
});

athleteSchema.virtual("age").get(function () {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

// ===== METHODS =====
athleteSchema.methods.addDonation = function (donationData) {
  this.donations.push(donationData);
  this.campaign.raisedAmount += donationData.amount;
  this.analytics.averageDonation =
    this.campaign.raisedAmount / this.donations.length;
  return this.save();
};

athleteSchema.methods.addAchievement = function (achievementData) {
  this.achievements.push(achievementData);
  if (achievementData.medal === "Gold") this.stats.goldMedals++;
  if (achievementData.medal === "Silver") this.stats.silverMedals++;
  if (achievementData.medal === "Bronze") this.stats.bronzeMedals++;
  this.stats.totalMedals++;
  return this.save();
};

const Athlete = mongoose.model("Athlete", athleteSchema);
export default Athlete;