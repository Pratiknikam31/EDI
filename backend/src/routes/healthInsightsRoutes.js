// backend/src/routes/healthInsightsRoutes.js
// Routes for Machine Learning-powered Health Insights

const express = require('express');
const {
  predictHealth,
  getHealthOptions,
  getModelInfo,
} = require('../controllers/healthInsightsController');
const { optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/predict', optionalProtect, predictHealth);
router.get('/options', getHealthOptions);
router.get('/model-info', getModelInfo);

module.exports = router;
