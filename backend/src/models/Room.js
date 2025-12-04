const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, unique: true },

    capacity: { type: Number, default: 2 },

    students: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Student" }
    ],

    // Inventory is optional → must allow null
    inventory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inventory",
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
