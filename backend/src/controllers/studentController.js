const Student = require("../models/Student");

// ----------------------------------------------------
// CREATE STUDENT PROFILE (Frontend calls this once)
// ----------------------------------------------------
exports.createStudent = async (req, res) => {
  try {
    const { clerkId, name, email, phone } = req.body;

    // Check if student already exists
    let existing = await Student.findOne({ clerkId });

    if (existing) {
      return res.json({
        success: true,
        alreadyExists: true,
        student: existing,
      });
    }

    // Create minimal profile
    const student = await Student.create({
      clerkId,
      name,
      email,
      phone,
      enrollment: "",
      year: "",
      branch: "",
      room: null,
    });

    res.status(201).json({
      success: true,
      message: "Student profile created successfully",
      student,
    });

  } catch (err) {
    console.log("❌ CREATE PROFILE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// ----------------------------------------------------
// GET ALL STUDENTS
// ----------------------------------------------------
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("room");
    res.json({ success: true, students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------------------------------------------
// GET STUDENT BY ID
// ----------------------------------------------------
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("room");

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({ success: true, student });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------------------------------------------
// UPDATE STUDENT
// ----------------------------------------------------
exports.updateStudent = async (req, res) => {
  try {
    const allowed = req.body; // can add field restrictions

    const student = await Student.findByIdAndUpdate(req.params.id, allowed, {
      new: true,
    });

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({
      success: true,
      message: "Student updated",
      student,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------------------------------------------
// DELETE STUDENT
// ----------------------------------------------------
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({
      success: true,
      message: "Student deleted",
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
