const multer = require('multer');
const path = require('path');
const Bus = require("../models/Bus");

// Set up storage for uploaded images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Directory to save uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});

// Initialize multer
const upload = multer({ storage: storage });



// ✅ Controller: Add Bus
const createBus = async (req, res) => {
  try {
    const { from, to, name, type, startTime, endTime, duration, totalSeats, price, userId, features } = req.body;

    const image = req.file ? req.file.path : null; // Get the path of the uploaded image

    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const availableDate = req.body.availableDate ? [req.body.availableDate] : []; // Ensure it's an array

    const parsedFeatures = typeof features === "string" ? JSON.parse(features) : features || {};
    const newBus = new Bus({
      from,
      to,
      image, // Save the image path in the database
      name,
      type,
      startTime,
      endTime,
      duration,
      totalSeats,
      bookedSeats: [],
      price,
      availableDates: availableDate, // Save the available date(s) in the database
      userId,
      features: parsedFeatures
    });

    await newBus.save();
    res.status(201).json(newBus);
  } catch (error) {
    console.error('Error creating bus:', error);
    res.status(500).json({ message: 'Error creating bus', error: error.message });
  }
};

// ✅ Service: Get All Buses
const getAllBuses = async () => {
  try {
    return await Bus.find();
  } catch (error) {
    throw new Error(error.message);
  }
};

// ✅ Controller: Get All Buses
const fetchBuses = async (req, res) => {
  try {
    const buses = await getAllBuses();
    res.status(200).json(buses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching buses", error: error.message });
  }
};

// ✅ Service: Get Available Buses
const getAvailableBuses = async (req, res) => {
  const { from, to, date } = req.query; // Get from, to, and date from query parameters

  try {
    const buses = await Bus.find({
      from: from,
      to: to,
      availableDates: date // Filter by available dates
    });

    if (buses.length === 0) {
      return res.status(404).json({ message: 'No buses available for the selected date.' });
    }

    res.status(200).json(buses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching buses', error: error.message });
  }
};

const getBusById = async (req, res) => {
  try {
    const { busId } = req.params;
    const bus = await Bus.findById(busId).populate('userId', 'fullName email'); // Populate user details

    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    res.status(200).json(bus);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bus', error: error.message });
  }
};

const getBusesByUserId = async (req, res) => {
  try {
    const { userId } = req.params; // Get userId from request parameters

    // Find all buses added by the specified user
    const buses = await Bus.find({ userId });

    if (buses.length === 0) {
      return res.status(404).json({ message: 'No buses found for this user.' });
    }

    res.status(200).json(buses);
  } catch (error) {
    console.error('Error fetching buses by user ID:', error); // Debug log
    res.status(500).json({ message: 'Error fetching buses', error: error.message });
  }
};

const deleteBus = async (req, res) => {
  try {
    const { busId } = req.params; // Get busId from request parameters

    // Find the bus by ID
    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    // Delete the bus
    await Bus.findByIdAndDelete(busId);

    res.status(200).json({ message: 'Bus deleted successfully' });
  } catch (error) {
    console.error('Error deleting bus:', error); // Debug log
    res.status(500).json({ message: 'Error deleting bus', error: error.message });
  }
};


module.exports = { upload, createBus, fetchBuses, getAvailableBuses, getBusById, getBusesByUserId, deleteBus };
