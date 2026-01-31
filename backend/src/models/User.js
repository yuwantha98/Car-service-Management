const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true, default: "" },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
    },
    username: { type: String, required: true, unique: true, trim: true }, // keep for admin too
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["ADMIN", "CUSTOMER"], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
