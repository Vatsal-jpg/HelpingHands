// backend/middleware/auth.js
import jwt from 'jsonwebtoken';
import Volunteer from '../models/Volunteer.js';

export const authenticate = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ success: false, message: 'Authentication required' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const volunteer = await Volunteer.findById(decoded.id);
        if (!volunteer) {
            return res.status(401).json({ success: false, message: 'Invalid authentication token' });
        }

        req.volunteer = volunteer;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: 'Token expired' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};
