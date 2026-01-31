const express = require("express");
const { requireAdmin } = require("../middleware/auth");
const { requireCustomer } = require("../middleware/requireCustomer");
const Booking = require("../models/Booking");

const {
  createBooking,
  listBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/booking.controller");

const router = express.Router();

// CUSTOMER → create booking
router.post("/", requireCustomer, createBooking);

// CUSTOMER → my bookings
router.get("/my", requireCustomer, async (req, res) => {
  const bookings = await Booking.find({ customerId: req.user.userId })
    .populate("serviceType")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: bookings });
});

// ADMIN → all bookings
router.get("/", requireAdmin, listBookings);
router.get("/:id", requireAdmin, getBookingById);
router.put("/:id/status", requireAdmin, updateBookingStatus);
router.delete("/:id", requireAdmin, deleteBooking);

module.exports = router;
