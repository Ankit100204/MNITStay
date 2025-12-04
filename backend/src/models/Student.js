const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true }, // Clerk User
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  enrollment: { type: String, default: "" }, // e.g., 2023UCP1594
  year: { type: Number, default: null }, // 1,2,3,4
  branch: { type: String, default: "" }, // CSE, ECE ...
  room: { type: mongoose.Schema.Types.ObjectId, ref: "Room", default: null }
}, {
  timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);
