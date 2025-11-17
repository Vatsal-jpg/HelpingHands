import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  registerAthlete,
  loginAthlete,
  getAthleteProfile,
  completeAthleteOnboarding,
  updateCampaign,
  addDonation,
  getDonations,
  addAchievement,
  updateAchievement,
  deleteAchievement,
  getAchievements,
  updateProfile,
  postCampaignUpdate,
  getCampaignUpdates,
  getAthleteCampaign,
  thankDonor, // New import
  getAllAthleteCampaigns
} from '../controllers/athleteController.js';

const router = express.Router();

// ===== PUBLIC ROUTES =====
router.post('/register-athlete', registerAthlete);
router.post('/login-athlete', loginAthlete);

// ===== PROTECTED ROUTES (require authentication) =====

// Profile
router.get('/profile-athlete', authenticate, getAthleteProfile);
router.patch('/update-profile', authenticate, updateProfile);

// Onboarding
router.patch('/onboarding', authenticate, completeAthleteOnboarding);

// Campaign
router.get('/campaign', authenticate, getAthleteCampaign);
router.patch('/campaign', authenticate, updateCampaign);
router.post('/updates', authenticate, postCampaignUpdate);
router.get('/updates', authenticate, getCampaignUpdates);
router.get('/campaigns', getAllAthleteCampaigns)

// Donations
router.post('/donations/:athleteId', addDonation);
router.get('/donations', authenticate, getDonations);
router.post('/donations/:donationId/thank', authenticate, thankDonor); // New route

// Achievements
router.post('/achievements', authenticate, addAchievement);
router.get('/achievements', authenticate, getAchievements);
router.patch('/achievements/:achievementId', authenticate, updateAchievement);
router.delete('/achievements/:achievementId', authenticate, deleteAchievement);

export default router;