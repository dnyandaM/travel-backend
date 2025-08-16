const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  // Reference to User who made the booking
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  // Reference to Bus being booked
  busId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
    required: true
  },
  // Booking Details
  from: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  selectedSeats: {
    type: [Number],
    required: true
  },
  pricePerSeat: {
    type: Number,
    required: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'pending'],
    default: 'confirmed'
  }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
