const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
  issue: { type: String, required: true },
  status: { type: String, default: "Pending" }, // Pending, In Progress, Resolved
}, {
  timestamps: true
});

module.exports = mongoose.model("Complaint", complaintSchema);
