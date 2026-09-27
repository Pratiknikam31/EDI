// backend/src/routes/wellnessRoutes.js
const express = require('express');
const {
  analyzeFood,
  generateWellnessPlan,
  getWellnessPlan,
  logTrackingEntry,
  getTrackingLogs,
  getWellnessStats,
  getHealthReportData,
} = require('../controllers/wellnessController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All wellness features require authentication
router.post('/food-analyze', protect, analyzeFood);
router.post('/plan', protect, generateWellnessPlan);
router.get('/plan', protect, getWellnessPlan);
router.post('/tracking', protect, logTrackingEntry);
router.get('/tracking', protect, getTrackingLogs);
router.get('/stats', protect, getWellnessStats);
router.get('/report-data', protect, getHealthReportData);

module.exports = router;
