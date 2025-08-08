// models/LoginActivity.js
const mongoose = require('mongoose');

const loginActivitySchema = new mongoose.Schema({
  email: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('LoginActivity', loginActivitySchema);
