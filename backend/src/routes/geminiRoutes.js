// backend/src/routes/geminiRoutes.js
// Google Gemini AI chatbot routes
const express = require('express');
const { chatWithGemini, clearChatHistory } = require('../controllers/geminiController');
const { optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

// Optional auth — preserves guest access while loading user profile context when available
router.post('/chat', optionalProtect, chatWithGemini);
router.post('/clear-history', clearChatHistory);

module.exports = router;