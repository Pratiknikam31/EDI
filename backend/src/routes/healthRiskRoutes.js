// backend/src/routes/healthRiskRoutes.js
// Routes for AI Health & Wellness Risk Assessment

const express = require('express');
const { submitAssessment, getLatestAssessment } = require('../controllers/healthRiskController');
const { optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', optionalProtect, submitAssessment);
router.get('/latest', optionalProtect, getLatestAssessment);

module.exports = router;
