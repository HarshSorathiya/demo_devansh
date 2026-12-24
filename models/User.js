const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 80
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 254
  },
  passwordHash: {
    type: String,
    required: true,
    select: false
  },
  passwordResetTokenHash: {
    type: String,
    select: false,
    index: true
  },
  passwordResetExpiresAt: {
    type: Date,
    select: false
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
    required: true
  },
  region: {
    type: String,
    trim: true,
    maxlength: 120,
    default: ""
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
