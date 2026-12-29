const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CampusLostFoundDB';
  const conn = await mongoose.connect(uri, { dbName: 'CampusLostFoundDB' });
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
}

module.exports = connectDB;
