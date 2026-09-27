const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const DEMO_USER = {
  username: 'kush_dutta',
  email: 'kush@gmail.com',
  password: '12345678',
};

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, '[]', 'utf8');
  }
}

function loadUsers() {
  ensureFile();
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  ensureFile();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function publicUser(user) {
  if (!user) return null;
  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    isAdmin: Boolean(user.isAdmin),
    age: user.age !== undefined ? user.age : null,
    gender: user.gender || '',
    height: user.height !== undefined ? user.height : null,
    weight: user.weight !== undefined ? user.weight : null,
    activityLevel: user.activityLevel || '',
    healthGoals: user.healthGoals || '',
    diet: user.diet || '',
    bodyType: user.bodyType || '',
    latestHealthRiskAssessment: user.latestHealthRiskAssessment || null,
    wellnessPlan: user.wellnessPlan || null,
  };
}

function findUser(identifier) {
  const value = String(identifier || '').trim().toLowerCase();
  if (!value) return null;
  return loadUsers().find(
    (user) => user.email.toLowerCase() === value || user.username.toLowerCase() === value
  ) || null;
}

function findUserById(id) {
  return loadUsers().find((user) => String(user._id) === String(id)) || null;
}

async function createUser({ username, email, password }) {
  const users = loadUsers();
  const emailNorm = String(email || '').trim().toLowerCase();
  const usernameNorm = String(username || '').trim();

  if (users.some((user) => user.email.toLowerCase() === emailNorm)) {
    const error = new Error('User already exists');
    error.statusCode = 400;
    throw error;
  }
  if (users.some((user) => user.username.toLowerCase() === usernameNorm.toLowerCase())) {
    const error = new Error('Username already taken');
    error.statusCode = 400;
    throw error;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = {
    _id: crypto.randomUUID(),
    username: usernameNorm,
    email: emailNorm,
    password: hashed,
    isAdmin: false,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  return user;
}

async function matchPassword(user, enteredPassword) {
  return bcrypt.compare(enteredPassword, user.password);
}

async function ensureDemoUser() {
  if (findUser(DEMO_USER.email) || findUser(DEMO_USER.username)) {
    return;
  }
  await createUser(DEMO_USER);
}

function saveUserAssessment(userId, assessment) {
  const users = loadUsers();
  const index = users.findIndex((u) => String(u._id) === String(userId));
  if (index !== -1) {
    users[index].latestHealthRiskAssessment = assessment;
    saveUsers(users);
    return users[index];
  }
  return null;
}

function getUserAssessment(userId) {
  const user = findUserById(userId);
  return user?.latestHealthRiskAssessment || null;
}

function updateUserProfile(userId, updates) {
  const users = loadUsers();
  const index = users.findIndex((u) => String(u._id) === String(userId));
  if (index === -1) return null;

  const allowedFields = [
    'age', 'gender', 'height', 'weight', 'activityLevel',
    'healthGoals', 'diet', 'bodyType', 'wellnessPlan'
  ];

  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) {
      users[index][field] = updates[field];
    }
  });

  saveUsers(users);
  return publicUser(users[index]);
}

module.exports = {
  DEMO_USER,
  publicUser,
  findUser,
  findUserById,
  createUser,
  matchPassword,
  ensureDemoUser,
  saveUserAssessment,
  getUserAssessment,
  updateUserProfile,
};
