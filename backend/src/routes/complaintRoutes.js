console.log("🔥 complaintRoutes loaded");

const express = require("express");
const router = express.Router();

const {
  fileComplaint,
  getAllComplaints,
  getComplaintsByStudent,
  updateComplaintStatus,
  deleteComplaint
} = require("../controllers/complaintController");


// ---------------------------------------------
// 1️⃣ FILE COMPLAINT (Student)
// ---------------------------------------------
router.post("/", fileComplaint);
console.log("🔥 POST /api/complaints");


// ---------------------------------------------
// 2️⃣ GET ALL COMPLAINTS (Admin)
// ---------------------------------------------
router.get("/", getAllComplaints);
console.log("🔥 GET /api/complaints");


// ---------------------------------------------
// 3️⃣ GET COMPLAINTS BY STUDENT (using clerkId)
// ---------------------------------------------
router.get("/student/:clerkId", getComplaintsByStudent);
console.log("🔥 GET /api/complaints/student/:clerkId");


// ---------------------------------------------
// 4️⃣ UPDATE COMPLAINT STATUS (Admin)
// ---------------------------------------------
router.put("/:id", updateComplaintStatus);
console.log("🔥 PUT /api/complaints/:id");


// ---------------------------------------------
// 5️⃣ DELETE COMPLAINT (Admin)
// ---------------------------------------------
router.delete("/:id", deleteComplaint);
console.log("🔥 DELETE /api/complaints/:id");


// ---------------------------------------------
module.exports = router;

console.log("🔥 complaintRoutes export complete");
