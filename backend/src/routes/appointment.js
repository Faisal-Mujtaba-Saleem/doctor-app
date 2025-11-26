const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const verifyToken = require("../middleware/auth");

// POST new appointment (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { doctor, patientName, patientEmail, date, time, notes } = req.body;

    if (!doctor || !patientName || !patientEmail || !date || !time) {
      return res.status(400).json({ msg: "All required fields must be provided" });
    }

    // Verify doctor exists
    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ msg: "Doctor not found" });
    }

    const appointment = new Appointment({
      doctor,
      patientName,
      patientEmail,
      date,
      time,
      notes: notes || "",
      status: "pending"
    });

    await appointment.save();
    await appointment.populate("doctor");

    res.status(201).json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET all appointments (for admin)
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctor")
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET appointments by doctor ID
router.get("/doctor/:doctorId", async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.params.doctorId })
      .populate("doctor")
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET single appointment by ID
router.get("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate("doctor");
    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }
    res.json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE appointment status (protected)
router.put("/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    ).populate("doctor");

    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    res.json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE full appointment (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { patientName, patientEmail, date, time, notes, status } = req.body;

    let appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    if (patientName) appointment.patientName = patientName;
    if (patientEmail) appointment.patientEmail = patientEmail;
    if (date) appointment.date = date;
    if (time) appointment.time = time;
    if (notes !== undefined) appointment.notes = notes;
    if (status) appointment.status = status;
    appointment.updatedAt = new Date();

    await appointment.save();
    await appointment.populate("doctor");

    res.json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// DELETE appointment (protected)
router.delete("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }
    res.json({ msg: "Appointment deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
