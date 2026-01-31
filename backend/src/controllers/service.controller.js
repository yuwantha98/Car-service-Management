const ServiceCategory = require("../models/ServiceCategory");

async function listServices(req, res) {
  const services = await ServiceCategory.find().sort({ createdAt: -1 });
  return res.json({ success: true, data: services });
}

async function createService(req, res) {
  const { name, description } = req.body;

  if (!name?.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Service name is required" });
  }

  const created = await ServiceCategory.create({
    name: name.trim(),
    description: description || "",
  });

  return res
    .status(201)
    .json({ success: true, message: "Service created", data: created });
}

module.exports = { listServices, createService };
