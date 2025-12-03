const Complaint = require("../models/Complaint");
const Student = require("../models/Student");
const Room = require("../models/Room");

// 1️⃣ FILE A COMPLAINT
exports.fileComplaint = async (req, res) => {
  try {
    const { studentId, issue } = req.body;

    const student = await Student.findById(studentId).populate("room");
    if (!student)
      return res.status(404).json({ error: "Student not found" });

    const complaint = await Complaint.create({
      studentId,
      roomId: student.room, // auto-link room
      issue
    });

    res.status(201).json({
      success: true,
      message: "Complaint filed successfully",
      complaint
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2️⃣ GET ALL COMPLAINTS (ADMIN)
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("studentId")
      .populate("roomId");

    res.json({ success: true, complaints });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3️⃣ GET COMPLAINTS BY STUDENT
exports.getComplaintsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    const complaints = await Complaint.find({ studentId })
      .populate("roomId");

    res.json({ success: true, complaints });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4️⃣ UPDATE COMPLAINT STATUS (ADMIN)
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "Pending", "In Progress", "Resolved"

    const complaint = await Complaint.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!complaint)
      return res.status(404).json({ error: "Complaint not found" });

    res.json({
      success: true,
      message: "Status updated",
      complaint
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5️⃣ DELETE COMPLAINT (optional)
exports.deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    const complaint = await Complaint.findByIdAndDelete(id);

    if (!complaint)
      return res.status(404).json({ error: "Complaint not found" });

    res.json({ success: true, message: "Complaint deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
