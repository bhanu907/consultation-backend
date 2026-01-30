const Newsletter = require("../models/Newsletter");

exports.subscribe = async (req, res) => {
  const emailExists = await Newsletter.findOne({ email: req.body.email });
  if (emailExists) {
    return res.json({ message: "Already subscribed" });
  }

  const sub = new Newsletter(req.body);
  await sub.save();
  res.json({ message: "Subscribed successfully" });
};

exports.getSubscribers = async (req, res) => {
  const subs = await Newsletter.find().sort({ createdAt: -1 });
  res.json(subs);
};
