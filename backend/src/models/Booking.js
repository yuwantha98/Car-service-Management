const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },

    vehicleNumber: { type: String, required: true, trim: true },

    serviceType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceCategory",
      required: true,
    },

    date: { type: String, required: true },
    time: { type: String, required: true },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Completed", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

bookingSchema.index({ vehicleNumber: 1, date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);
