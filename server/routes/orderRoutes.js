const express = require("express");
const Order = require("../models/Order");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const router = express.Router();

// 🧾 Place new order (User)
router.post("/", async (req, res) => {
  try {
    console.log("➡️ Incoming order request:", req.body);
    const token = req.header("Authorization")?.replace("Bearer ", "");
    console.log("🪪 Token received:", token);

    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Decoded token:", decoded);

    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const { items, total } = req.body;
    console.log("🛒 Items:", items);

    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const newOrder = new Order({
      user: user._id,
      items,
      totalPrice,
      status: "Pending",
    });

    await newOrder.save();

    res.json({ message: "✅ Order placed successfully", order: newOrder });
  } catch (err) {
    console.error("❌ Order placement error:", err);
    res.status(500).json({ error: err.message });
  }
});


// routes/orders.js
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
});


// Get all orders (Admin)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "firstName lastName email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get orders of a specific user
router.get("/user/:id", async (req, res) => {
  try {
    const orders = await Order.findOne({ user: req.params.id }).sort({ createdAt: -1 });
    res.json(orders || { items: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin adds/updates purchase for user
router.post("/admin/:id", async (req, res) => {
  try {
    const { items, totalPrice } = req.body;
    const userId = req.params.id;

    // Save order
    const order = new Order({
      user: userId,
      items,
      totalPrice,
      status: "Completed",
    });
    await order.save();

    // Update user's balance
    await User.findByIdAndUpdate(userId, { $inc: { balance: totalPrice } });

    res.json({ message: "Purchase saved successfully", order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
