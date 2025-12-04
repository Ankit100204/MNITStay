const Complaint = require("../models/Complaint");
const Student = require("../models/Student");
const Room = require("../models/Room");


// ----------------------------------------------------
// 1️⃣ FILE A COMPLAINT (Student)
// ----------------------------------------------------
exports.fileComplaint = async (req, res) => {
  try {
    const { clerkId, issue } = req.body;

    // Validate input
    if (!clerkId || !issue)
      return res.status(400).json({ error: "clerkId and issue are required" });

    // Find student using clerkId
    const student = await Student.findOne({ clerkId }).populate("room");
    if (!student)
      return res.status(404).json({ error: "Student not found" });

    // Create complaint
    const complaint = await Complaint.create({
      clerkId: student.clerkId,          // for fetching easily
      studentId: student._id,            // proper reference
      roomId: student.room ? student.room._id : null,
      issue,
      status: "Pending"
    });

    res.status(201).json({
      success: true,
      message: "Complaint filed successfully",
      complaint,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// ----------------------------------------------------
// 2️⃣ GET ALL COMPLAINTS (Admin)
// ----------------------------------------------------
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



// ----------------------------------------------------
// 3️⃣ GET COMPLAINTS BY STUDENT (using clerkId)
// ----------------------------------------------------
exports.getComplaintsByStudent = async (req, res) => {
  try {
    const { clerkId } = req.params;

    const student = await Student.findOne({ clerkId });
    if (!student)
      return res.status(404).json({ error: "Student not found" });

    const complaints = await Complaint.find({
      clerkId: student.clerkId          // ✔ correct field
    })
      .populate("roomId")
      .sort({ createdAt: -1 });

    res.json({ success: true, complaints });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// ----------------------------------------------------
// 4️⃣ UPDATE COMPLAINT STATUS (Admin)
// ----------------------------------------------------
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["Pending", "In Progress", "Resolved"];
    if (!validStatuses.includes(status))
      return res.status(400).json({ error: "Invalid status value" });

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
      complaint,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// ----------------------------------------------------
// 5️⃣ DELETE COMPLAINT
// ----------------------------------------------------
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
