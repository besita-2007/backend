const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  busId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
    required: true,
  },
  seats: [Number],
  from: String,
  to: String,
  date: String,
  totalPrice: Number,
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
