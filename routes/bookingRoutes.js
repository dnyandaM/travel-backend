const express = require("express");
const router = express.Router();
const { createBooking, cancelBooking, getUserBookings, getBookingsByBusId } = require('../controllers/bookingController');

// Create a new booking
router.post("/create", createBooking);

// Get bookings for a user
router.get('/user/:userId', getUserBookings);

// Get bookings for a specific bus
router.get('/bus/:busId', getBookingsByBusId);

// Cancel booking
router.delete('/cancel/:bookingId', cancelBooking);

module.exports = router;
