const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  name: String,
  status: String,
  lat: Number,
  lng: Number,
});

module.exports = mongoose.model("Driver", driverSchema);