const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');
const verifyToken = require('../middleware/auth');

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ msg: 'All fields are required' });

    // Check if admin already exists
    let admin = await Admin.findOne({ email });
    if (admin) return res.status(400).json({ msg: 'Admin already exists' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Save new admin
    admin = new Admin({ name, email, password: hashed });
    await admin.save();

    // Create JWT token and set as httpOnly cookie (sign up flow)
    const payload = { adminId: admin._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 8 * 60 * 60 * 1000, // 8 hours
    };

    res.cookie('token', token, cookieOptions);
    res.status(200).json({ success: true, admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// LOGIN ROUTE
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if admin exists
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Create JWT token and set as httpOnly cookie
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    };

    res.cookie('token', token, cookieOptions);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// LOGOUT - clear cookie
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// GET current admin (session check)
router.get('/me', verifyToken, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin).select('-password');
    if (!admin) return res.status(404).json({ msg: 'Admin not found' });
    res.json({ admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET DASHBOARD STATS
router.get("/stats", async (req, res) => {
  try {
    const Doctor = require("../models/Doctor");
    const Appointment = require("../models/Appointment");

    // Get counts
    const totalDoctors = await Doctor.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const pendingAppointments = await Appointment.countDocuments({ status: "pending" });
    const approvedAppointments = await Appointment.countDocuments({ status: "approved" });
    const rejectedAppointments = await Appointment.countDocuments({ status: "rejected" });

    // Get today's appointments
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayAppointments = await Appointment.find({
      date: today.toISOString().split('T')[0],
      // createdAt: { $gte: today, $lt: tomorrow }
    }).countDocuments();

    res.json({
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      approvedAppointments,
      rejectedAppointments,
      todayAppointments,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
