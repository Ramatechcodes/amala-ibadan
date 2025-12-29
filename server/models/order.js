const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  items: Array,
  total: Number
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
