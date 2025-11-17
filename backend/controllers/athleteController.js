import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import winston from "winston";
import Athlete from "../models/Athlete.js";

// ---- Winston Logger ----
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level}: ${message}`)
  ),
  transports: [new winston.transports.Console()],
});

// ---- Helper: JWT Generator ----
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// ✅ REGISTER ATHLETE
export const registerAthlete = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const primarySport = req.body.sport;
    logger.info(`Athlete Register attempt: ${email}`);

    if (!name || !email || !password || !phone || !primarySport) {
      logger.warn("Athlete registration failed — missing fields");
      return res.status(400).json({ 
        success: false, 
        message: "Name, email, password, phone, and primary sport are required" 
      });
    }

    const existingAthlete = await Athlete.findOne({ email });
    if (existingAthlete) {
      logger.warn(`Athlete already exists: ${email}`);
      return res.status(400).json({ success: false, message: "Athlete already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const athlete = await Athlete.create({
      name,
      email,
      password: hashedPassword,
      phone,
      primarySport,
      onboardingCompleted: false,
      accountStatus: "active",
    });

    const token = generateToken(athlete._id);
    logger.info(`Athlete registered successfully: ${athlete.email}`);

    // Return athlete without password
    const athleteData = athlete.toObject();
    delete athleteData.password;

    res.status(201).json({
      success: true,
      message: "Athlete registration successful",
      athlete: athleteData,
      token,
    });
  } catch (error) {
    logger.error(`Athlete register error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ LOGIN ATHLETE
export const loginAthlete = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Athlete Login attempt: ${email}`);

    if (!email || !password) {
      logger.warn("Athlete login failed — missing credentials");
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    const athlete = await Athlete.findOne({ email });
    if (!athlete) {
      logger.warn(`Invalid Athlete login — no user: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, athlete.password);
    if (!isMatch) {
      logger.warn(`Invalid Athlete login — wrong password: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(athlete._id);
    logger.info(`Athlete logged in: ${email}`);

    // Return athlete without password
    const athleteData = athlete.toObject();
    delete athleteData.password;

    res.status(200).json({
      success: true,
      message: "Athlete login successful",
      athlete: athleteData,
      token,
    });
  } catch (error) {
    logger.error(`Athlete login error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET ATHLETE PROFILE
export const getAthleteProfile = async (req, res) => {
  try {
    const athlete = await Athlete.findById(req.athlete._id).select("-password");
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Athlete profile fetched for: ${athlete.email}`);
    res.status(200).json({ success: true, athlete });
  } catch (error) {
    logger.error(`Athlete profile fetch error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ COMPLETE ATHLETE ONBOARDING
export const completeAthleteOnboarding = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const {
      profileImage,
      dateOfBirth,
      gender,
      location,
      bio,
      primarySport,
      secondarySports,
      specialization,
      currentLevel,
      careerStartYear,
      coachName,
      trainingCenter,
      causeInterests,
      targetImpact,
      socialMedia,
    } = req.body;

    logger.info(`Onboarding attempt for athlete: ${req.athlete.email}`);

    // Validate required fields
    if (!location || !location.city || !location.state) {
      logger.warn("Athlete onboarding failed — location missing");
      return res.status(400).json({ success: false, message: "City and state are required" });
    }

    if (!primarySport || !currentLevel) {
      logger.warn("Athlete onboarding failed — sport or level missing");
      return res.status(400).json({ 
        success: false, 
        message: "Primary sport and current level are required" 
      });
    }

    if (!causeInterests || !Array.isArray(causeInterests) || causeInterests.length === 0) {
      logger.warn("Athlete onboarding failed — no cause interests");
      return res.status(400).json({ 
        success: false, 
        message: "At least one cause interest is required" 
      });
    }

    const updateData = {
      profileImage,
      dateOfBirth,
      gender,
      location: {
        city: location.city,
        state: location.state,
        country: location.country || "India",
      },
      bio,
      primarySport,
      secondarySports: secondarySports || [],
      specialization,
      currentLevel,
      careerStartYear,
      coachName,
      trainingCenter,
      causeInterests,
      targetImpact: targetImpact || {},
      socialMedia: socialMedia || {},
      onboardingCompleted: true,
    };

    const updatedAthlete = await Athlete.findByIdAndUpdate(
      athleteId,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedAthlete) {
      logger.error("Athlete not found during onboarding");
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Onboarding completed for athlete: ${updatedAthlete.email}`);

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      athlete: updatedAthlete,
    });
  } catch (error) {
    logger.error(`Athlete onboarding error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to complete onboarding",
      error: error.message,
    });
  }
};

// ✅ UPDATE CAMPAIGN
export const updateCampaign = async (req, res) => {
  try {
    const athleteId = req.athlete._id;

    // Accept frontend fields
    const {
      title,
      description,
      story,
      endDate,
      startDate,
      category,
      images,
      video,
      videoUrl,
      milestones,
    } = req.body;

    // Accept BOTH fundingGoal (frontend) AND goalAmount (schema)
    const goal = req.body.fundingGoal ?? req.body.goalAmount;

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    // ---- UPDATE CAMPAIGN FIELDS ----
    athlete.campaign.title = title ?? athlete.campaign.title;
    athlete.campaign.description = description ?? athlete.campaign.description;
    athlete.campaign.story = story ?? athlete.campaign.story;

    // FUNDING GOAL
    if (goal !== undefined) {
      athlete.campaign.goalAmount = Number(goal);
    }

    // DATES — avoid Invalid Date
if (startDate !== undefined) {
  if (startDate === "") {
    athlete.campaign.startDate = "";
  } else {
    const parsedStart = new Date(startDate);
    if (!isNaN(parsedStart)) athlete.campaign.startDate = parsedStart;
  }
}

if (endDate !== undefined) {
  if (endDate === "") {
    athlete.campaign.endDate = "";
  } else {
    const parsedEnd = new Date(endDate);
    if (!isNaN(parsedEnd)) athlete.campaign.endDate = parsedEnd;
  }
}


    // CATEGORY
    athlete.campaign.category = category ?? athlete.campaign.category;

    // IMAGES
    if (images !== undefined) {
      athlete.campaign.images = Array.isArray(images) ? images : [images];
    }

    // VIDEO (accept both `video` and `videoUrl`)
    athlete.campaign.videoUrl = videoUrl ?? video ?? athlete.campaign.videoUrl;

    // MILESTONES
    if (milestones !== undefined) {
      try {
        const parsed = Array.isArray(milestones)
          ? milestones
          : JSON.parse(milestones);

        athlete.campaign.milestones = parsed.map((m) => ({
          amount: Number(m.amount),
          description: m.label || m.description || "",
          achieved: m.achieved ?? false,
          achievedDate: m.achievedDate ?? null,
        }));
      } catch {
        // ignore parse errors
      }
    }

    // STATUS (preserve existing)
    athlete.campaign.status = athlete.campaign.status || "active";

    // SAVE
    await athlete.save();

    res.status(200).json({
      success: true,
      message: "Campaign updated successfully",
      campaign: athlete.campaign,
      donations: athlete.donations,
    });
  } catch (error) {
    console.error("Campaign update error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};


// ✅ ADD DONATION (called when donor donates)
export const addDonation = async (req, res) => {
  try {
    const { athleteId } = req.params;
    const { donorId, donorName, amount, message, type, anonymous } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: "Valid amount is required" });
    }

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    const donation = {
      donorId,
      donorName: anonymous ? "Anonymous" : donorName,
      amount,
      message,
      type: type || "one-time",
      anonymous: anonymous || false,
      date: new Date(),
    };

    athlete.donations.push(donation);
    athlete.campaign.raisedAmount += amount;
    
    // Update analytics
    athlete.analytics.averageDonation = 
      athlete.campaign.raisedAmount / athlete.donations.length;

    await athlete.save();

    logger.info(`Donation added for athlete ${athlete.email}: ₹${amount} from ${donorName || "Anonymous"}`);

    res.status(200).json({
      success: true,
      message: "Donation recorded successfully",
      donation,
      totalRaised: athlete.campaign.raisedAmount,
    });
  } catch (error) {
    logger.error(`Add donation error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET DONATIONS
export const getDonations = async (req, res) => {
  try {
    const athleteId = req.athlete._id;

    const athlete = await Athlete.findById(athleteId)
      .populate('donations.donorId', 'name email')
      .select('donations campaign.raisedAmount analytics.averageDonation');

    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Donations fetched for athlete: ${req.athlete.email}`);

    res.status(200).json({
      success: true,
      donations: athlete.donations,
      totalRaised: athlete.campaign.raisedAmount,
      averageDonation: athlete.analytics.averageDonation,
      totalDonors: athlete.donations.length,
    });
  } catch (error) {
    logger.error(`Get donations error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ ADD ACHIEVEMENT
export const addAchievement = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const { title, date, location, sport, description, type, medal, image, certificateUrl } = req.body;

    logger.info(`Add achievement attempt for athlete: ${req.athlete.email}`);

    if (!title || !date || !location || !sport) {
      logger.warn("Add achievement failed — missing fields");
      return res.status(400).json({ 
        success: false, 
        message: "Title, date, location, and sport are required" 
      });
    }

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    const newAchievement = {
      title,
      date,
      location,
      sport,
      description,
      type: type || "medal",
      medal,
      image,
      certificateUrl,
      verified: false,
      likes: 0,
      comments: 0,
    };

    athlete.achievements.push(newAchievement);

    // Update stats
    if (medal === "Gold") athlete.stats.goldMedals++;
    if (medal === "Silver") athlete.stats.silverMedals++;
    if (medal === "Bronze") athlete.stats.bronzeMedals++;
    if (medal) athlete.stats.totalMedals++;

    await athlete.save();

    logger.info(`Achievement added for athlete: ${athlete.email}`);

    res.status(201).json({
      success: true,
      message: "Achievement added successfully",
      achievement: newAchievement,
      stats: athlete.stats,
    });
  } catch (error) {
    logger.error(`Add achievement error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ UPDATE ACHIEVEMENT
export const updateAchievement = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const { achievementId } = req.params;
    const updateData = req.body;

    logger.info(`Update achievement attempt for athlete: ${req.athlete.email}`);

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    const achievementIndex = athlete.achievements.findIndex(
      (a) => a._id.toString() === achievementId
    );

    if (achievementIndex === -1) {
      return res.status(404).json({ success: false, message: "Achievement not found" });
    }

    const oldMedal = athlete.achievements[achievementIndex].medal;
    const newMedal = updateData.medal;

    // Update stats if medal changed
    if (oldMedal !== newMedal) {
      if (oldMedal === "Gold") athlete.stats.goldMedals--;
      if (oldMedal === "Silver") athlete.stats.silverMedals--;
      if (oldMedal === "Bronze") athlete.stats.bronzeMedals--;
      
      if (newMedal === "Gold") athlete.stats.goldMedals++;
      if (newMedal === "Silver") athlete.stats.silverMedals++;
      if (newMedal === "Bronze") athlete.stats.bronzeMedals++;
    }

    athlete.achievements[achievementIndex] = {
      ...athlete.achievements[achievementIndex].toObject(),
      ...updateData,
    };

    await athlete.save();

    logger.info(`Achievement updated for athlete: ${athlete.email}`);

    res.status(200).json({
  success: true,
  message: "Achievement updated successfully",
  achievement: athlete.achievements[achievementIndex],
  stats: athlete.stats // Add this line
});
  } catch (error) {
    logger.error(`Update achievement error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ DELETE ACHIEVEMENT
export const deleteAchievement = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const { achievementId } = req.params;

    logger.info(`Delete achievement attempt for athlete: ${req.athlete.email}`);

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    const achievement = athlete.achievements.find(a => a._id.toString() === achievementId);
    if (!achievement) {
      return res.status(404).json({ success: false, message: "Achievement not found" });
    }

    // Update stats
    if (achievement.medal === "Gold") athlete.stats.goldMedals--;
    if (achievement.medal === "Silver") athlete.stats.silverMedals--;
    if (achievement.medal === "Bronze") athlete.stats.bronzeMedals--;
    if (achievement.medal) athlete.stats.totalMedals--;

    athlete.achievements = athlete.achievements.filter(
      (a) => a._id.toString() !== achievementId
    );

    await athlete.save();

    logger.info(`Achievement deleted for athlete: ${athlete.email}`);

    res.status(200).json({
      success: true,
      message: "Achievement deleted successfully",
    });
  } catch (error) {
    logger.error(`Delete achievement error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET ALL ACHIEVEMENTS
export const getAchievements = async (req, res) => {
  try {
    const athleteId = req.athlete._id;

    const athlete = await Athlete.findById(athleteId).select("achievements stats");
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Achievements fetched for athlete: ${req.athlete.email}`);

    res.status(200).json({
      success: true,
      achievements: athlete.achievements || [],
      stats: athlete.stats,
    });
  } catch (error) {
    logger.error(`Get achievements error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const updateData = req.body;

    logger.info(`Profile update attempt for athlete: ${req.athlete.email}`);

    // Remove sensitive fields
    delete updateData.password;
    delete updateData.email;
    delete updateData.donations;
    delete updateData.achievements;

    const updatedAthlete = await Athlete.findByIdAndUpdate(
      athleteId,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedAthlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    logger.info(`Profile updated for athlete: ${updatedAthlete.email}`);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      athlete: updatedAthlete,
    });
  } catch (error) {
    logger.error(`Profile update error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET CAMPAIGN DETAILS
export const getAthleteCampaign = async (req, res) => {
  try {
    const athlete = await Athlete.findById(req.athlete._id).select('campaign donations');
    if (!athlete || !athlete.campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    const campaign = {
      ...athlete.campaign.toObject(),
      goalAmount: athlete.campaign.goalAmount,
      raisedAmount: athlete.campaign.raisedAmount,
      videoUrl: athlete.campaign.videoUrl,
      milestones: athlete.campaign.milestones.map(m => ({
        ...m.toObject(),
        description: m.description
      }))
    };
    res.status(200).json({ success: true, campaign, donations: athlete.donations || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ POST CAMPAIGN UPDATE
export const postCampaignUpdate = async (req, res) => {
  try {
    const athleteId = req.athlete._id;
    const { title, content, images } = req.body;

    logger.info(`Post campaign update for athlete: ${req.athlete.email}`);

    if (!title || !content) {
      return res.status(400).json({ 
        success: false, 
        message: "Title and content are required" 
      });
    }

    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    const newUpdate = {
      title,
      content,
      images: images || [],
      date: new Date(),
      likes: 0,
      comments: [],
    };

    athlete.campaignUpdates.push(newUpdate);
    await athlete.save();

    logger.info(`Campaign update posted for athlete: ${athlete.email}`);

    res.status(201).json({
      success: true,
      message: "Campaign update posted successfully",
      update: newUpdate,
    });
  } catch (error) {
    logger.error(`Post campaign update error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET CAMPAIGN UPDATES
export const getCampaignUpdates = async (req, res) => {
  try {
    const athleteId = req.athlete._id;

    const athlete = await Athlete.findById(athleteId).select("campaignUpdates");
    if (!athlete) {
      return res.status(404).json({ success: false, message: "Athlete not found" });
    }

    res.status(200).json({
      success: true,
      updates: athlete.campaignUpdates || [],
    });
  } catch (error) {
    logger.error(`Get campaign updates error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ THANK DONOR
export const thankDonor = async (req, res) => {
  try {
    const { donationId } = req.params;
    const athlete = await Athlete.findById(req.athlete._id);
    if (!athlete) {
      return res.status(404).json({ success: false, message: 'Athlete not found' });
    }
    const donation = athlete.donations.id(donationId);
    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation not found' });
    }
    if (donation.thanked) {
      return res.status(400).json({ success: false, message: 'Donation already thanked' });
    }
    donation.thanked = true;
    await athlete.save();
    res.status(200).json({ success: true, message: 'Donor thanked successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET ALL ATHLETE CAMPAIGNS
export const getAllAthleteCampaigns = async (req, res) => {
  try {
    logger.info("Fetching all athlete campaigns");

    const athletes = await Athlete.find({ "campaign.status": "draft" })
      .select("name email campaign primarySport")
      .lean();

    const campaigns = athletes
      // .filter((athlete) => athlete.campaign && athlete.campaign.title)
      .map((athlete) => ({
        athleteId: athlete._id,
        athleteName: athlete.name,
        athleteEmail: athlete.email,
        primarySport: athlete.primarySport,
        campaign: {
          // title: athlete.campaign.title,
          // description: athlete.campaign.description,
          goalAmount: athlete.campaign.goalAmount,
          raisedAmount: athlete.campaign.raisedAmount,
          startDate: athlete.campaign.startDate,
          endDate: athlete.campaign.endDate,
          category: athlete.campaign.category,
          images: athlete.campaign.images,
          videoUrl: athlete.campaign.videoUrl,
          status: athlete.campaign.status,
          milestones: athlete.campaign.milestones,
        },
      }));

    if (!campaigns.length) {
      logger.info("No active campaigns found");
      return res.status(200).json({
        success: true,
        message: "No active campaigns found",
        campaigns: [],
      });
    }

    logger.info(`Fetched ${campaigns.length} active campaigns`);
    res.status(200).json({
      success: true,
      message: "Campaigns fetched successfully",
      campaigns,
    });
  } catch (error) {
    logger.error(`Get all campaigns error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};