const Room = require("../models/Room");
const Student = require("../models/Student");
const Inventory = require("../models/Inventory");

// 1️⃣ ADD ROOM
exports.addRoom = async (req, res) => {
  try {
    const { roomNumber, capacity } = req.body;

    // Create inventory entry for room
    const inventory = await Inventory.create({});

    const room = await Room.create({
      roomNumber,
      capacity,
      inventory: inventory._id
    });

    res.status(201).json({
      success: true,
      message: "Room created successfully",
      room
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// 2️⃣ GET ALL ROOMS
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate("students")
      .populate("inventory");

    res.json({ success: true, rooms });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3️⃣ ALLOCATE STUDENT TO ROOM
exports.assignStudent = async (req, res) => {
  try {
    const { studentId, roomId } = req.body;

    const room = await Room.findById(roomId);
    const student = await Student.findById(studentId);

    if (!room || !student)
      return res.status(404).json({ error: "Room or Student not found" });

    if (room.students.length >= room.capacity)
      return res.status(400).json({ error: "Room is full" });

    // Update student room
    student.room = roomId;
    await student.save();

    // Add student to room list
    room.students.push(studentId);
    await room.save();

    res.json({
      success: true,
      message: "Student assigned to room",
      room
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4️⃣ UPDATE ROOM INVENTORY
exports.updateInventory = async (req, res) => {
  try {
    const { roomId } = req.params;
    const updates = req.body; // { chair: 2, table: 1, ... }

    const room = await Room.findById(roomId).populate("inventory");
    if (!room) return res.status(404).json({ error: "Room not found" });

    const inventory = await Inventory.findByIdAndUpdate(
      room.inventory._id,
      updates,
      { new: true }
    );

    res.json({
      success: true,
      message: "Inventory updated",
      inventory
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
