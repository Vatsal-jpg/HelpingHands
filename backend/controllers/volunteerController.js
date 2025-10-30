import Volunteer from '../models/Volunteer.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getIO } from '../utils/socket.js';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '90d' });
};

// @route POST /api/volunteers/register
export const registerVolunteer = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        const existingVolunteer = await Volunteer.findOne({ email });
        if (existingVolunteer) {
            return res.status(400).json({ success: false, message: 'Volunteer already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const volunteer = await Volunteer.create({ name, email, password: hashedPassword, phone });
        const token = generateToken(volunteer._id);

        // Emit real-time event to leaderboard or global channel
        const io = getIO();
        io.emit('new-volunteer', {
            id: volunteer._id,
            name: volunteer.name,
            joinedAt: new Date(),
        });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            volunteer: {
                _id: volunteer._id,
                name: volunteer.name,
                email: volunteer.email,
                phone: volunteer.phone,
            },
            token,
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @route POST /api/volunteers/login
export const loginVolunteer = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password required' });
        }

        const volunteer = await Volunteer.findOne({ email });
        if (!volunteer) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, volunteer.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(volunteer._id);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            volunteer: {
                _id: volunteer._id,
                name: volunteer.name,
                email: volunteer.email,
                phone: volunteer.phone,
            },
            token,
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @route GET /api/volunteers/profile
// Requires authentication middleware
export const getProfile = async (req, res) => {
    try {
        const volunteer = req.volunteer;
        res.status(200).json({
            success: true,
            volunteer: {
                _id: volunteer._id,
                name: volunteer.name,
                email: volunteer.email,
                phone: volunteer.phone,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
