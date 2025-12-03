console.log("🔥 complaintRoutes loaded");

const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

const {
  fileComplaint,
  getAllComplaints,
  getComplaintsByStudent,
  updateComplaintStatus,
  deleteComplaint
} = require("../controllers/complaintController");

// ----------------------------------------------------
// FILE COMPLAINT (Student)
// ----------------------------------------------------
router.post("/add", fileComplaint);
console.log("🔥 Route POST /complaints/add created");

// ----------------------------------------------------
// GET ALL COMPLAINTS (Admin)
// ----------------------------------------------------
router.get("/", getAllComplaints);
console.log("🔥 Route GET /complaints created");

// ----------------------------------------------------
// GET COMPLAINTS OF A STUDENT (Using Clerk ID)
// ----------------------------------------------------
router.get("/student/:clerkId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      clerkId: req.params.clerkId,
    }).sort({ createdAt: -1 });

    res.json({ complaints });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("🔥 Route GET /complaints/student/:clerkId created");

// ----------------------------------------------------
// UPDATE COMPLAINT STATUS (Admin)
// ----------------------------------------------------
router.put("/update/:id", updateComplaintStatus);
console.log("🔥 Route PUT /complaints/update/:id created");

// ----------------------------------------------------
// DELETE COMPLAINT (Optional)
// ----------------------------------------------------
router.delete("/:id", deleteComplaint);
console.log("🔥 Route DELETE /complaints/:id created");

// ----------------------------------------------------
// EXPORT ROUTER
// ----------------------------------------------------
module.exports = router;

console.log("🔥 complaintRoutes export complete");
