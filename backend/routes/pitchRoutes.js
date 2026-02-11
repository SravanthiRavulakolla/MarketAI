const express = require('express');
const router = express.Router();
const { generatePitch, getPitchHistory } = require('../controllers/pitchController');

// Assuming authMiddleware is available from the existing auth system
// This middleware should attach req.user.id to the request
// const authMiddleware = require('../middleware/auth');

// TEMPORARY: Mock middleware for testing without authentication
const mockAuthMiddleware = (req, res, next) => {
    // Add a mock user ID for testing
    req.user = { id: '507f1f77bcf86cd799439011' }; // Mock MongoDB ObjectId
    next();
};

/**
 * @route   POST /api/pitch/generate
 * @desc    Generate AI-powered sales pitch
 * @access  Protected (currently using mock auth for testing)
 */
router.post('/generate', mockAuthMiddleware, generatePitch);

/**
 * @route   GET /api/pitch/history
 * @desc    Get user's pitch history
 * @access  Protected (currently using mock auth for testing)
 */
router.get('/history', mockAuthMiddleware, getPitchHistory);

module.exports = router;
