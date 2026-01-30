const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  name: String,
  company: String,
  testimonial: String,
  image: String,
});

module.exports = mongoose.model("Client", ClientSchema);
