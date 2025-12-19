const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Newsletter",
  new mongoose.Schema({
    email: String,
  })
);
