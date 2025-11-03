// backend/routes/volunteerRoutes.js
import express from 'express';
import { 
    registerVolunteer, 
    loginVolunteer, 
    completeVolunteerOnboarding,
    getVolunteerProfile 
} from '../controllers/volunteerController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Auth routes
router.post('/register-volunteer', registerVolunteer);
router.post('/login-volunteer', loginVolunteer);

// Profile routes (Protected)
router.get('/profile-volunteer', authenticate, getVolunteerProfile);

// Onboarding route (Protected)
router.post('/onboarding', authenticate, completeVolunteerOnboarding);

export default router;