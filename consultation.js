const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Consultation",
  new mongoose.Schema({
    name: String,
    email: String,
    mobile: String,
    city: String,
  })
);
