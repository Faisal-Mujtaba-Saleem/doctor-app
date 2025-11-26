const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  availableDays: { type: [String], default: [] }, // e.g., ["Mon", "Wed"]
  availableTime: { type: String, required: true }, // e.g., "10:00-14:00"
  bio: { type: String, default: "" },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  profileImage: { type: String, default: "" } // URL to profile image
}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);
