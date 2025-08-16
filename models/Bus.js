const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  image: { type: String },
  name: { type: String, required: true },
  type: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  bookedSeats: { type: [Number], default: [] },
  features: {
    liveTracking: { type: Boolean, default: false },
    chargingPort: { type: Boolean, default: false },
    wifi: { type: Boolean, default: false },
    screens: { type: Boolean, default: false },
    massageSeats: { type: Boolean, default: false }
  },
  price: { type: Number, required: true },
  availableDates: { type: [String], required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

// Fix the virtual property calculation
busSchema.virtual('seatsAvailable').get(function() {
  // Check if bookedSeats exists before accessing length
  return this.totalSeats - (this.bookedSeats ? this.bookedSeats.length : 0);
});

// Enable virtuals in JSON
busSchema.set('toJSON', { virtuals: true });
busSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model("Bus", busSchema);
