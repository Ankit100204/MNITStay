const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    roomId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Room", 
      required: true, 
      unique: true 
    },

    chair: { type: Number, default: 1 },
    table: { type: Number, default: 1 },
    fan: { type: Number, default: 1 },
    light: { type: Number, default: 1 },

    other: { type: String, default: "" }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Inventory", inventorySchema);
