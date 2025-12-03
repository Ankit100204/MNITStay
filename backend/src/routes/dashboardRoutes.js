const express = require("express");
const router = express.Router();

const Room = require("../models/Room");
const Student = require("../models/Student");
const Complaint = require("../models/Complaint");

// Dashboard summary route
router.get("/summary", async (req, res) => {
  try {
    const rooms = await Room.countDocuments();
    const students = await Student.countDocuments();
    const complaints = await Complaint.countDocuments();

    const pending = await Complaint.countDocuments({ status: "Pending" });

    res.json({
      success: true,
      rooms,
      students,
      complaints,
      pending
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
