// controllers/deviceController.js
const DeviceData = require("../model/DeviceData1");

// CREATE (IoT push data)
exports.createData = async (req, res) => {
  try {
    const data = await DeviceData.create(req.body);

    // realtime emit (Socket.IO)
    const io = req.app.get("io");
    io.emit("iot-data", data);

    res.status(201).json({
      success: true,
      message: "Data inserted successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - latest data
exports.getLatest = async (req, res) => {
  try {
    const data = await DeviceData.findOne().sort({ createdAt: -1 });

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - all data (pagination ready)
exports.getAll = async (req, res) => {
  try {
    const data = await DeviceData.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - by deviceId
exports.getByDevice = async (req, res) => {
  try {
    const data = await DeviceData.find({ deviceId: req.params.deviceId });

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE (manual correction)
exports.updateData = async (req, res) => {
  try {
    const updated = await DeviceData.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Updated successfully",
      data: updated,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteData = async (req, res) => {
  try {
    await DeviceData.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};