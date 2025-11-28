const express = require("express");
const Item = require("../models/Item");
const router = express.Router();

// Get all items
router.get("/", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get items by category
// Get items by category (case-insensitive)
router.get("/category/:category", async (req, res) => {
  try {
    const category = req.params.category;

    const items = await Item.find({
      category: { $regex: new RegExp(`^${category}$`, "i") } // case-insensitive
    });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get item by ID
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




// Add new item (Admin)
router.post("/", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;

    const newItem = new Item({ name, price, category, image });
    await newItem.save();

    res.json({ message: "✅ Item added successfully", item: newItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update item (Admin)
router.put("/:id", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, price, category, image },
      { new: true }
    );

    res.json({ message: "✅ Item updated", item: updatedItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete item (optional)
router.delete("/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑 Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
