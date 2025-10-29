// backend/routes/volunteerRoutes.js
import express from 'express';
import { registerVolunteer, loginVolunteer } from '../controllers/volunteerController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/register-volunteer', registerVolunteer);
router.post('/login-volunteer', loginVolunteer);
router.get('/profile-volunteer', authenticate, (req, res) => {
    res.json({ success: true, volunteer: req.volunteer });
});

export default router;
