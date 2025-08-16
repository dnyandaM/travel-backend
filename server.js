require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Serve static files from the "uploads" directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure PORT is set correctly
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/busBooking";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
const busRoutes = require("./routes/busRoutes");
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
app.use("/api/buses", busRoutes); // ✅ Now API is correctly registered
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

// Start Server
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
