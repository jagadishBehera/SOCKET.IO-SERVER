// routes/iotRoutes.js
const express = require("express");
const router = express.Router();

const {
  createData,
  getLatest,
  getAll,
  getByDevice,
  updateData,
  deleteData,
} = require("../controller/deviceController");

// IoT ingest
router.post("/data", createData);

// Read
router.get("/latest", getLatest);
router.get("/all", getAll);
router.get("/device/:deviceId", getByDevice);

// Update/Delete
router.put("/:id", updateData);
router.delete("/:id", deleteData);

module.exports = router;