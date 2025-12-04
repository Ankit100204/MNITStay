const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

  // Clerk ID for quick complaint mapping (student login)
  clerkId: { type: String, required: true },

  // Student reference (admin mapping & room linking)
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },

  // Room auto-linked from student.room
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },

  // Complaint issue text
  issue: { type: String, required: true },

  // Complaint status
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Complaint", complaintSchema);
