const Booking = require("../models/Booking");
const ServiceCategory = require("../models/ServiceCategory");

async function createBooking(req, res) {
  const { customerName, phone, vehicleNumber, serviceType, date, time } =
    req.body;

  if (
    !customerName ||
    !phone ||
    !vehicleNumber ||
    !serviceType ||
    !date ||
    !time
  ) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const service = await ServiceCategory.findById(serviceType);
  if (!service)
    return res
      .status(400)
      .json({ success: false, message: "Invalid serviceType" });

  try {
    const created = await Booking.create({
      customerId: req.user?.userId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      vehicleNumber: vehicleNumber.trim(),
      serviceType,
      date,
      time,
    });

    return res
      .status(201)
      .json({ success: true, message: "Booking created", data: created });
  } catch (e) {
    if (e?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This vehicle already has a booking at the same date & time",
      });
    }
    throw e;
  }
}

async function listBookings(req, res) {
  const bookings = await Booking.find()
    .populate("serviceType")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: bookings });
}

async function getBookingById(req, res) {
  const booking = await Booking.findById(req.params.id).populate("serviceType");
  res.json({ success: true, data: booking });
}

async function updateBookingStatus(req, res) {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true },
  );
  res.json({ success: true, data: booking });
}

async function deleteBooking(req, res) {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ success: true });
}

module.exports = {
  createBooking,
  listBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
};
