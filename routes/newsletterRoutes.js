const express = require("express");
const router = express.Router();
const Subscriber = require("../models/Subscriber");

// ADD SUBSCRIBER
router.post("/", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const exists = await Subscriber.findOne({ email });
    if (exists) return res.json(exists);

    const sub = await Subscriber.create({ email });
    res.json(sub);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL SUBSCRIBERS (ADMIN)
router.get("/", async (req, res) => {
  try {
    const subs = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
