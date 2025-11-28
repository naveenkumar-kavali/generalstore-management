const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  active: { type: Boolean, default: true },
  image: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
