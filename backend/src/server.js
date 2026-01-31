const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const { connectDB } = require("./config/db");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) =>
  res.json({ success: true, message: "API running ✅" })
);

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/services", require("./routes/service.routes"));
app.use("/api/bookings", require("./routes/booking.routes"));
app.use("/api/customers", require("./routes/customerAuth.routes"));
app.use("/api/vehicles", require("./routes/vehicle.routes"));

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Backend: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ DB connect error:", err.message);
    process.exit(1);
  });
