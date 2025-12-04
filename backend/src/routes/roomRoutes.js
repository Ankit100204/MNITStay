console.log("🔥 roomRoutes loaded");

const express = require("express");
const router = express.Router();

const {
  addRoom,
  getRooms,
  assignStudent,
  updateInventory
} = require("../controllers/roomController");

router.post("/add", addRoom);
console.log("🔥 POST /api/rooms/add");

router.get("/", getRooms);
console.log("🔥 GET /api/rooms");

router.post("/assign", assignStudent);
console.log("🔥 POST /api/rooms/assign");

router.put("/inventory/:roomId", updateInventory);
console.log("🔥 PUT /api/rooms/inventory/:roomId");

console.log("🔥 roomRoutes export complete");
module.exports = router;
