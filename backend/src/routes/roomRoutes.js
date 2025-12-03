console.log("🔥 roomRoutes loaded");

const express = require("express");
const router = express.Router();

console.log("🔥 After creating router");

const {
  addRoom,
  getRooms,
  assignStudent,
  updateInventory
} = require("../controllers/roomController");

console.log("🔥 Controller loaded successfully");

// ADD ROOM
router.post("/add", addRoom);
console.log("🔥 Route /add created");

// GET ROOMS
router.get("/", getRooms);
console.log("🔥 Route / (get rooms) created");

// ASSIGN STUDENT
router.post("/assign", assignStudent);
console.log("🔥 Route /assign created");

// UPDATE INVENTORY
router.put("/inventory/:roomId", updateInventory);
console.log("🔥 Route /inventory/:roomId created");

module.exports = router;

console.log("🔥 roomRoutes export complete");
