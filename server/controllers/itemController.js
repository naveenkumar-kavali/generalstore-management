const Item = require("../models/Item");

// GET /api/items?search=milk
exports.listItems = async (req, res) => {
  try {
    const { search = "" } = req.query;
    const q = search
      ? { name: { $regex: search, $options: "i" } }
      : {};
    const items = await Item.find(q).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// GET /api/items/:id
exports.getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// POST /api/items  (admin)
exports.createItem = async (req, res) => {
  try {
    const { name, price, category, imageUrl } = req.body;
    const item = await Item.create({ name, price, category, imageUrl });
    res.status(201).json({ message: "Item created", item });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// PUT /api/items/:id  (admin)
exports.updateItem = async (req, res) => {
  try {
    const { name, price, category, imageUrl, active } = req.body;
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { name, price, category, imageUrl, active },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item updated", item });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// DELETE /api/items/:id  (admin, optional)
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
