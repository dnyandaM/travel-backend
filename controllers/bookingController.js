const Booking = require('../models/Booking');
const Bus = require('../models/Bus');

// Create new booking
const createBooking = async (req, res) => {
  try {
    const { userId, busId, from, to, date, time, selectedSeats, pricePerSeat } = req.body;

    const totalAmount = selectedSeats.length * pricePerSeat;

    // Create booking
    const booking = new Booking({
      userId,
      busId,
      from,
      to,
      date,
      time,
      selectedSeats,
      pricePerSeat,
      totalAmount
    });

    // Save booking to the database
    await booking.save();

    // Update bus bookedSeats array
    const bus = await Bus.findById(busId);
    if (bus) {
      bus.bookedSeats.push(...selectedSeats);
      await bus.save();
    }

    const populatedBooking = await Booking.findById(booking._id)
      .populate('userId', 'fullName email phoneNumber')
      .populate('busId', 'name type');

    res.status(201).json({
      message: 'Booking created successfully',
      booking: populatedBooking,
      seatsBooked: selectedSeats
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
};

// Get user bookings
const getUserBookings = async (req, res) => {
  const { userId } = req.params; // Get userId from request parameters
  try {
    const bookings = await Booking.find({ userId }).populate('busId', 'name type'); // Populate bus details
    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ message: 'Error fetching user bookings', error: error.message });
  }
};

// Get bookings by bus ID
const getBookingsByBusId = async (req, res) => {
  const { busId } = req.params; // Get busId from request parameters
  try {
    const bookings = await Booking.find({ busId }).populate('userId', 'fullName email'); // Populate user details
    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings by bus ID:', error);
    res.status(500).json({ message: 'Error fetching bookings by bus ID', error: error.message });
  }
};

// Cancel booking
const cancelBooking = async (req, res) => {
  const { bookingId } = req.params; // 
  try {
    const booking = await Booking.findByIdAndDelete(bookingId); // Delete the booking
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json({ message: 'Booking canceled successfully' });
  } catch (error) {
    console.error('Error canceling booking:', error);
    res.status(500).json({ message: 'Error canceling booking', error: error.message });
  }
};

module.exports = { createBooking, getUserBookings, getBookingsByBusId, cancelBooking };