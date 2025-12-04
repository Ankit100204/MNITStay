const Room = require("../models/Room");
const Student = require("../models/Student");
const Inventory = require("../models/Inventory");


// -----------------------------------------------------
// 1️⃣ ADD ROOM (with inventory correctly linked)
// -----------------------------------------------------
exports.addRoom = async (req, res) => {
  try {
    const { roomNumber, capacity } = req.body;

    // create room first
    const room = await Room.create({
      roomNumber,
      capacity
    });

    // create inventory linked to room
    const inventory = await Inventory.create({
      roomId: room._id
    });

    // update room with inventory reference
    room.inventory = inventory._id;
    await room.save();

    res.status(201).json({
      success: true,
      message: "Room created successfully",
      room
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};



// -----------------------------------------------------
// 2️⃣ GET ALL ROOMS WITH STUDENTS + INVENTORY
// -----------------------------------------------------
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



// -----------------------------------------------------
// 3️⃣ ASSIGN STUDENT TO ROOM
//    * removes from previous room
//    * respects room capacity
// -----------------------------------------------------
exports.assignStudent = async (req, res) => {
  try {
    const { studentId, roomId } = req.body;

    const room = await Room.findById(roomId);
    const student = await Student.findById(studentId);

    if (!room || !student)
      return res.status(404).json({ error: "Room or Student not found" });

    // prevent duplicate assignment
    if (student.room?.toString() === roomId)
      return res.status(400).json({ error: "Student already in this room" });

    // check capacity
    if (room.students.length >= room.capacity)
      return res.status(400).json({ error: "Room is full" });

    // remove from previous room
    if (student.room) {
      await Room.findByIdAndUpdate(student.room, {
        $pull: { students: studentId }
      });
    }

    // update student room
    student.room = roomId;
    await student.save();

    // add student to room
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



// -----------------------------------------------------
// 4️⃣ UPDATE ROOM INVENTORY
// -----------------------------------------------------
exports.updateInventory = async (req, res) => {
  try {
    const { roomId } = req.params;
    const updates = req.body;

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
