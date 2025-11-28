// routes/users.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const User = require("../models/User");

const router = express.Router();

// 📂 Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder in backend root
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

/* =====================================================
   📌 USER ROUTES
===================================================== */

// ✅ Upload profile picture only
router.post("/:id/upload", upload.single("profilePic"), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { profilePic: `/uploads/${req.file.filename}` },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update profile (name, password, profilePic)
router.put("/:id", upload.single("profilePic"), async (req, res) => {
  try {
    const updates = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
    };

    if (req.body.password) updates.password = req.body.password; // ⚠️ hash with bcrypt in real apps
    if (req.file) updates.profilePic = `/uploads/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all users (admin dashboard)
router.get("/", async (req, res) => {
  try {
    const users = await User.find()
      .select("firstName lastName email balance profilePic createdAt")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// // ✅ Get single user by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select(
//       "firstName lastName email balance profilePic purchases"
//     );
//     if (!user) return res.status(404).json({ error: "User not found" });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

router.get("/:id", async (req, res) => {
  try {
    console.log("🔎 Fetching user with ID:", req.params.id);
    const user = await User.findById(req.params.id).select(
      "firstName lastName email balance profilePic purchases"
    );
    if (!user) {
      console.log("❌ User not found in DB");
      return res.status(404).json({ error: "User not found" });
    }
    console.log("✅ User found:", user);
    res.json(user);
  } catch (err) {
    console.error("⚠️ Error fetching user:", err);
    res.status(500).json({ error: err.message });
  }
});



// ✅ Add purchase & update balance
router.put("/:id/add-purchase", async (req, res) => {
  try {
    const { items } = req.body; // [{ name, price, quantity }]
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.balance = (user.balance || 0) + total;
    user.purchases.push({ items, total });

    await user.save();
    res.json({ message: "Balance & purchase history updated", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get account details (balance + purchases)
router.get("/:id/account", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("balance purchases");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("Error fetching account:", err);
    res.status(500).json({ message: "Server error" });
  }
});
router.put("/:id/purchase", async (req, res) => { try { const { items, total } = req.body; const user = await User.findById(req.params.id); if (!user) return res.status(404).json({ error: "User not found" }); user.balance += total; user.purchases.push({ items, total }); await user.save(); res.json(user); } catch (err) { res.status(500).json({ error: err.message }); } });

module.exports = router;
