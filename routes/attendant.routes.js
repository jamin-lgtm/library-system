const express = require("express");
const router = express.Router();

const Attendant = require("../models/LibraryAttendant");

// CREATE ATTENDANT
router.post("/", async (req, res) => {
  try {
    const attendant = await Attendant.create(req.body);
    res.status(201).json(attendant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL ATTENDANTS
router.get("/", async (req, res) => {
  try {
    const attendants = await Attendant.find();
    res.json(attendants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;