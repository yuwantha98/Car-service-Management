const express = require("express");
const { requireAdmin } = require("../middleware/auth");
const {
  listServices,
  createService,
} = require("../controllers/service.controller");

const router = express.Router();

router.get("/", listServices);

// admin only
router.post("/", requireAdmin, createService);

module.exports = router;
