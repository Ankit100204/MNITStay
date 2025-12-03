const Student = require("../models/Student");

// 1️⃣ CREATE STUDENT
exports.createStudent = async (req, res) => {
  try {
    const { clerkId, name, email, enrollment, year, branch } = req.body;

    const student = await Student.create({
      clerkId,
      name,
      email,
      enrollment,
      year,
      branch
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      student
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2️⃣ GET ALL STUDENTS
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("room");
    res.json({ success: true, students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3️⃣ GET STUDENT BY ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("room");

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({ success: true, student });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4️⃣ UPDATE STUDENT
exports.updateStudent = async (req, res) => {
  try {
    const updates = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({
      success: true,
      message: "Student updated",
      student
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5️⃣ DELETE STUDENT
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({
      success: true,
      message: "Student deleted"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
