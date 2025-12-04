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


// ---------------------------------------------------
// CHECK IF STUDENT EXISTS  (used on login redirect)
// ---------------------------------------------------
router.get("/clerk/:clerkId/exists", async (req, res) => {
  try {
    const student = await Student.findOne({ clerkId: req.params.clerkId });
    res.json({ exists: !!student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("🔥 GET /students/clerk/:clerkId/exists");


// ---------------------------------------------------
// STUDENT DASHBOARD  ✔ FIXED COMPLAINT LOOKUP
// ---------------------------------------------------
router.get("/clerk/:clerkId/dashboard", async (req, res) => {
  try {
    const { clerkId } = req.params;

    const student = await Student.findOne({ clerkId }).populate("room");
    if (!student) return res.status(404).json({ error: "Student not found" });

    // FIX: Correct complaint filtering by studentId
    const complaints = await Complaint.find({ studentId: student._id });

    const pending = complaints.filter(c => c.status === "Pending").length;

    res.json({
      roomNumber: student.room?.roomNumber || null,
      totalComplaints: complaints.length,
      pendingComplaints: pending,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("🔥 GET /students/clerk/:clerkId/dashboard");


// ---------------------------------------------------
// STUDENT ROOM INFO  ✔ FIXED ROOMMATES LOGIC
// ---------------------------------------------------
router.get("/clerk/:clerkId/room", async (req, res) => {
  try {
    const { clerkId } = req.params;

    const student = await Student.findOne({ clerkId })
      .populate({
        path: "room",
        populate: [
          { path: "students" },
          { path: "inventory" }
        ],
      });

    if (!student) return res.status(404).json({ error: "Student not found" });

    const roommates = student.room?.students
      ? student.room.students.filter(s => s._id.toString() !== student._id.toString())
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
console.log("🔥 GET /students/clerk/:clerkId/room");


// ---------------------------------------------------
// CREATE STUDENT PROFILE
// ---------------------------------------------------
router.post("/create-profile", createStudent);
console.log("🔥 POST /students/create-profile");


// ---------------------------------------------------
// ADMIN CRUD ROUTES
// ---------------------------------------------------
router.get("/", getAllStudents);
router.get("/id/:id", getStudentById);
router.put("/id/:id", updateStudent);
router.delete("/id/:id", deleteStudent);

console.log("🔥 studentRoutes export complete");
module.exports = router;
