const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");
const verifyToken = require("../middleware/auth");

// CREATE DOCTOR (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, specialization, availableDays, availableTime, bio, rating } = req.body;
    
    if (!name || !specialization || !availableTime) {
      return res.status(400).json({ msg: "Name, specialization, and available time are required" });
    }

    const doctor = new Doctor({
      name,
      specialization,
      availableDays: Array.isArray(availableDays) ? availableDays : [],
      availableTime,
      bio: bio || "",
      rating: rating || 4.5
    });
    
    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET ALL DOCTORS
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET DOCTOR BY ID
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ msg: "Doctor not found" });
    }
    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE DOCTOR (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { name, specialization, availableDays, availableTime, bio, rating } = req.body;
    
    let doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ msg: "Doctor not found" });
    }

    // Update fields
    if (name) doctor.name = name;
    if (specialization) doctor.specialization = specialization;
    if (availableDays) doctor.availableDays = Array.isArray(availableDays) ? availableDays : [];
    if (availableTime) doctor.availableTime = availableTime;
    if (bio !== undefined) doctor.bio = bio;
    if (rating !== undefined) doctor.rating = Math.min(5, Math.max(0, parseFloat(rating)));
    
    doctor.updatedAt = new Date();
    await doctor.save();
    
    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// DELETE DOCTOR (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ msg: "Doctor not found" });
    }
    
    // Optionally delete associated appointments
    // const Appointment = require("../models/Appointment");
    // await Appointment.deleteMany({ doctor: req.params.id });
    
    res.json({ msg: "Doctor deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
