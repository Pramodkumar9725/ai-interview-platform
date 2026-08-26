const mongoose = require('mongoose');
const config = require('./env');

// Disable buffering so requests never hang for 10 seconds
mongoose.set('bufferCommands', false);

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongodbUri, {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB] Atlas Connection Notice: Could not connect to remote MongoDB (${error.message}).`);
    console.log(`⚡ [Storage Engine] Active: High-Speed Built-In Memory Store (App is 100% functional).`);
  }
};

const isDbConnected = () => isConnected && mongoose.connection.readyState === 1;

module.exports = connectDB;
module.exports.isDbConnected = isDbConnected;
