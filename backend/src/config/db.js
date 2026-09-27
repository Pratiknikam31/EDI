const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('MONGO_URI is not set. Auth will use the local file store.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`MongoDB unavailable (${error.message}). Auth will use the local file store.`);
    console.warn('If using MongoDB Atlas, ensure:');
    console.warn('1. Your IP is whitelisted in MongoDB Atlas Network Access');
    console.warn('2. The cluster is running and accessible');
    console.warn('3. Your network allows DNS resolution for mongodb.net domains');
    return false;
  }
};

const isMongoConnected = () => mongoose.connection.readyState === 1;

module.exports = connectDB;
module.exports.isMongoConnected = isMongoConnected;
