const express = require("express");
const Newsletter = require("../models/newsletter");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Newsletter API working" });
});

router.post("/", async (req, res) => {
  try {
    const data = new Newsletter(req.body);
    await data.save();
    res.status(201).json({ message: "Subscribed" });
  } catch (e) {
    res.status(500).json(e);
  }
});

module.exports = router;
