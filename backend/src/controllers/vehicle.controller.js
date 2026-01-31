const Vehicle = require("../models/Vehicle");

async function listVehicles(req, res) {
  const vehicles = await Vehicle.find().sort({ createdAt: -1 });
  return res.json({ success: true, data: vehicles });
}

async function createVehicle(req, res) {
  const { name, imageUrl, description } = req.body;

  if (!name?.trim() || !imageUrl?.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "name and imageUrl are required" });
  }

  const created = await Vehicle.create({
    name: name.trim(),
    imageUrl: imageUrl.trim(),
    description: description || "",
  });

  return res.status(201).json({ success: true, data: created });
}

async function deleteVehicle(req, res) {
  const deleted = await Vehicle.findByIdAndDelete(req.params.id);
  if (!deleted)
    return res.status(404).json({ success: false, message: "Not found" });
  return res.json({ success: true, message: "Vehicle deleted" });
}

module.exports = { listVehicles, createVehicle, deleteVehicle };
