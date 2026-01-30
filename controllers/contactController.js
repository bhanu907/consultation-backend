const Contact = require("../models/Contact");

// save contact
exports.createContact = async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.status(201).json({ message: "Contact saved" });
};

// get all contacts (admin)
exports.getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};
