const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const { isMongoConnected } = require('../config/db');
const localUserStore = require('../utils/localUserStore');

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.headers['x-auth-token']) {
    token = req.headers['x-auth-token'];
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'ayuraksha_dev_jwt_secret');

    if (isMongoConnected()) {
      req.user = await User.findById(decoded.id).select('-password');
    } else {
      req.user = localUserStore.publicUser(localUserStore.findUserById(decoded.id));
    }

    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized, user not found');
    }

    next();
  } catch (error) {
    if (res.statusCode === 401) {
      throw error;
    }
    res.status(401);
    throw new Error('Not authorized, token failed');
  }
});

const optionalProtect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.headers['x-auth-token']) {
    token = req.headers['x-auth-token'];
  }

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'ayuraksha_dev_jwt_secret');

    if (isMongoConnected()) {
      req.user = await User.findById(decoded.id).select('-password');
    } else {
      req.user = localUserStore.publicUser(localUserStore.findUserById(decoded.id));
    }
  } catch {
    // If token is invalid or expired, continue as guest
    req.user = null;
  }

  next();
});

module.exports = { protect, optionalProtect };
