// backend/src/utils/localWellnessStore.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '../../data');
const WELLNESS_LOGS_FILE = path.join(DATA_DIR, 'wellness_logs.json');
const PLANS_FILE = path.join(DATA_DIR, 'wellness_plans.json');
const MEALS_FILE = path.join(DATA_DIR, 'analyzed_meals.json');

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(WELLNESS_LOGS_FILE)) {
    fs.writeFileSync(WELLNESS_LOGS_FILE, '[]', 'utf8');
  }
  if (!fs.existsSync(PLANS_FILE)) {
    fs.writeFileSync(PLANS_FILE, '{}', 'utf8');
  }
  if (!fs.existsSync(MEALS_FILE)) {
    fs.writeFileSync(MEALS_FILE, '[]', 'utf8');
  }
}

function loadData(filePath, defaultVal = []) {
  ensureFiles();
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return defaultVal;
  }
}

function saveData(filePath, data) {
  ensureFiles();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// ---- Wellness Tracking Logs ----
function getLogsByUser(userId) {
  const allLogs = loadData(WELLNESS_LOGS_FILE, []);
  return allLogs
    .filter((log) => String(log.userId) === String(userId))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function upsertLog(userId, logData) {
  const allLogs = loadData(WELLNESS_LOGS_FILE, []);
  const today = logData.date || new Date().toISOString().split('T')[0];
  const index = allLogs.findIndex(
    (l) => String(l.userId) === String(userId) && l.date === today
  );

  const updatedEntry = {
    _id: index !== -1 ? allLogs[index]._id : crypto.randomUUID(),
    userId: String(userId),
    date: today,
    weight: logData.weight !== undefined ? (logData.weight === '' ? null : Number(logData.weight)) : (index !== -1 ? allLogs[index].weight : null),
    waterIntake: logData.waterIntake !== undefined ? Number(logData.waterIntake) : (index !== -1 ? allLogs[index].waterIntake : 0),
    sleepHours: logData.sleepHours !== undefined ? Number(logData.sleepHours) : (index !== -1 ? allLogs[index].sleepHours : 0),
    activityMinutes: logData.activityMinutes !== undefined ? Number(logData.activityMinutes) : (index !== -1 ? allLogs[index].activityMinutes : 0),
    exerciseCompleted: logData.exerciseCompleted !== undefined ? Boolean(logData.exerciseCompleted) : (index !== -1 ? allLogs[index].exerciseCompleted : false),
    wellnessGoal: logData.wellnessGoal || (index !== -1 ? allLogs[index].wellnessGoal : ''),
    wellnessScore: logData.wellnessScore !== undefined ? Number(logData.wellnessScore) : (index !== -1 ? allLogs[index].wellnessScore : null),
    notes: logData.notes !== undefined ? String(logData.notes) : (index !== -1 ? allLogs[index].notes : ''),
    meals: index !== -1 ? (allLogs[index].meals || []) : [],
    updatedAt: new Date().toISOString(),
  };

  if (index !== -1) {
    allLogs[index] = updatedEntry;
  } else {
    updatedEntry.createdAt = new Date().toISOString();
    allLogs.push(updatedEntry);
  }

  saveData(WELLNESS_LOGS_FILE, allLogs);
  return updatedEntry;
}

// ---- Wellness Plans ----
function getPlan(userId) {
  const plans = loadData(PLANS_FILE, {});
  return plans[String(userId)] || null;
}

function savePlan(userId, plan) {
  const plans = loadData(PLANS_FILE, {});
  plans[String(userId)] = {
    ...plan,
    updatedAt: new Date().toISOString(),
  };
  saveData(PLANS_FILE, plans);
  return plans[String(userId)];
}

// ---- Analyzed Meals ----
function getRecentMeals(userId, limit = 10) {
  const meals = loadData(MEALS_FILE, []);
  return meals
    .filter((m) => String(m.userId) === String(userId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit);
}

function saveAnalyzedMeal(userId, mealData) {
  const meals = loadData(MEALS_FILE, []);
  const entry = {
    _id: crypto.randomUUID(),
    userId: String(userId),
    ...mealData,
    createdAt: new Date().toISOString(),
  };
  meals.push(entry);
  saveData(MEALS_FILE, meals);

  // Also append to today's log if requested
  const today = new Date().toISOString().split('T')[0];
  const allLogs = loadData(WELLNESS_LOGS_FILE, []);
  let log = allLogs.find((l) => String(l.userId) === String(userId) && l.date === today);
  if (!log) {
    log = {
      _id: crypto.randomUUID(),
      userId: String(userId),
      date: today,
      weight: null,
      waterIntake: 0,
      sleepHours: 0,
      activityMinutes: 0,
      exerciseCompleted: false,
      wellnessGoal: '',
      notes: '',
      meals: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    allLogs.push(log);
  }
  if (!Array.isArray(log.meals)) log.meals = [];
  log.meals.push({
    foodName: mealData.foodSummary || (mealData.foods && mealData.foods.join(', ')) || 'Logged Meal',
    calories: mealData.calories || 0,
    protein: mealData.protein || 0,
    carbs: mealData.carbs || 0,
    fat: mealData.fat || 0,
    fiber: mealData.fiber || 0,
    analyzedAt: new Date().toISOString(),
  });
  saveData(WELLNESS_LOGS_FILE, allLogs);

  return entry;
}

module.exports = {
  getLogsByUser,
  upsertLog,
  getPlan,
  savePlan,
  getRecentMeals,
  saveAnalyzedMeal,
};
