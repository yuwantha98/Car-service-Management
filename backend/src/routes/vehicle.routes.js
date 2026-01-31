const express = require("express");
const { requireAdmin } = require("../middleware/auth");
const {
  listVehicles,
  createVehicle,
  deleteVehicle,
} = require("../controllers/vehicle.controller");

const router = express.Router();

// public
router.get("/", listVehicles);

// admin
router.post("/", requireAdmin, createVehicle);
router.delete("/:id", requireAdmin, deleteVehicle);

module.exports = router;
