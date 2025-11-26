const cors = require('cors');
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');

// Load .env from the backend folder so env vars are available when started
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const cookieParser = require('cookie-parser');

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));
app.use(express.json());

// Connect to DB
// Parse cookies for httpOnly cookie auth
app.use(cookieParser());
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/appointments", require("./routes/appointment"));



// Test route
app.get('/', (req, res) => res.send('Server is running'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
