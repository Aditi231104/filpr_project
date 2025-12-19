const express = require("express");
const Consultation = require("../models/Consultation");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = new Consultation(req.body);
    await data.save();
    res.status(201).json({ message: "Saved" });
  } catch (e) {
    res.status(500).json(e);
  }
});

module.exports = router;
