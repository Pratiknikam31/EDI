// backend/src/models/WellnessLog.js
const mongoose = require('mongoose');

const mealItemSchema = new mongoose.Schema({
  foodName: { type: String, required: true },
  portion: { type: String, default: '1 serving' },
  calories: { type: Number, default: 0 },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
  fiber: { type: Number, default: 0 },
  analyzedAt: { type: Date, default: Date.now },
  notes: { type: String, default: '' },
}, { _id: true });

const wellnessLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.Mixed, // supports ObjectId string or UUID string
      required: true,
      index: true,
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true,
      index: true,
    },
    weight: {
      type: Number,
      default: null,
    },
    waterIntake: {
      type: Number, // In Liters
      default: 0,
    },
    sleepHours: {
      type: Number, // In Hours
      default: 0,
    },
    activityMinutes: {
      type: Number, // In Minutes
      default: 0,
    },
    exerciseCompleted: {
      type: Boolean,
      default: false,
    },
    wellnessGoal: {
      type: String,
      default: '',
    },
    wellnessScore: {
      type: Number,
      default: null,
    },
    notes: {
      type: String,
      default: '',
    },
    meals: [mealItemSchema],
  },
  {
    timestamps: true,
  }
);

// Ensure a user has at most one primary log document per day
wellnessLogSchema.index({ userId: 1, date: 1 }, { unique: true });

const WellnessLog = mongoose.model('WellnessLog', wellnessLogSchema);

module.exports = WellnessLog;
