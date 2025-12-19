const express = require("express");
const Contact = require("../models/contact");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = new Contact(req.body);
    await data.save();
    res.status(201).json({ message: "Saved" });
  } catch (e) {
    res.status(500).json(e);
  }
});

module.exports = router;
