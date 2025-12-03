console.log("🔥 studentRoutes loaded");

const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Complaint = require("../models/Complaint");

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// ----------------------------------------------------
// STUDENT DASHBOARD (must come BEFORE /:id routes)
// ----------------------------------------------------
router.get("/:clerkId/dashboard", async (req, res) => {
  try {
    const student = await Student.findOne({ clerkId: req.params.clerkId })
      .populate("room");

    if (!student) return res.status(404).json({ error: "Student not found" });

    const complaints = await Complaint.find({
      clerkId: req.params.clerkId,
    });

    const pending = complaints.filter((c) => c.status === "pending").length;

    res.json({
      roomNumber: student.room?.roomNumber || null,
      totalComplaints: complaints.length,
      pendingComplaints: pending,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("🔥 Route GET /students/:clerkId/dashboard created");

// ----------------------------------------------------
// MY ROOM INFO FOR STUDENT (must also be before /:id)
// ----------------------------------------------------
router.get("/:clerkId/room", async (req, res) => {
  try {
    const student = await Student.findOne({ clerkId: req.params.clerkId })
      .populate({
        path: "room",
        populate: [{ path: "students" }, { path: "inventory" }],
      });

    if (!student) return res.status(404).json({ error: "Student not found" });

    const roommates = student.room
      ? student.room.students.filter(
          (s) => s._id.toString() !== student._id.toString()
        )
      : [];

    res.json({
      room: student.room,
      inventory: student.room?.inventory || {},
      roommates,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("🔥 Route GET /students/:clerkId/room created");

// ----------------------------------------------------
// ADMIN CRUD ROUTES
// ----------------------------------------------------

// CREATE STUDENT
router.post("/add", createStudent);
console.log("🔥 Route POST /students/add created");

// GET ALL STUDENTS
router.get("/", getAllStudents);
console.log("🔥 Route GET /students created");

// GET STUDENT BY DATABASE ID
router.get("/:id", getStudentById);
console.log("🔥 Route GET /students/:id created");

// UPDATE STUDENT
router.put("/:id", updateStudent);
console.log("🔥 Route PUT /students/:id created");

// DELETE STUDENT
router.delete("/:id", deleteStudent);
console.log("🔥 Route DELETE /students/:id created");

// ----------------------------------------------------
// EXPORT ROUTER
// ----------------------------------------------------
module.exports = router;
console.log("🔥 studentRoutes export complete");
