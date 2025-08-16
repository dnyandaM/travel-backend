const express = require("express");
const router = express.Router();
const { createBus, fetchBuses, getBusById, getBusesByUserId, deleteBus, upload } = require("../controllers/busController");

// Create a new bus with image upload
router.post("/", upload.single('image'), createBus);

// API to get all buses
router.get("/", fetchBuses);

router.get('/:busId', getBusById); // Route to get bus by ID

// Get all buses added by a specific user
router.get('/user/:userId', getBusesByUserId); // New route for fetching buses by user ID

// Delete a bus by ID
router.delete('/:busId', deleteBus); // New route for deleting a bus

module.exports = router;
