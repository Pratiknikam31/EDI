// backend/src/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/.+@.+\..+/, 'Please fill a valid email address'], // Basic email validation
    },
    password: {
      type: String,
      required: true,
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
    latestHealthRiskAssessment: {
      type: Object,
      default: null,
    },
    age: { type: Number, default: null },
    gender: { type: String, default: '' },
    height: { type: Number, default: null },
    weight: { type: Number, default: null },
    activityLevel: { type: String, default: '' },
    healthGoals: { type: String, default: '' },
    diet: { type: String, default: '' },
    bodyType: { type: String, default: '' }, // Dosha type
    wellnessPlan: { type: Object, default: null },
  },
  {
    timestamps: true,
  }
);


userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) { 
    next();
  }
  const salt = await bcrypt.genSalt(10); 
  this.password = await bcrypt.hash(this.password, salt); 
  next();
});


userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;