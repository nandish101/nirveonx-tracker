const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  orderId: String,
  customer: String,
  status: String,
  assignedDriver: String,
});

module.exports = mongoose.model("Order", orderSchema);