require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Clerk (disabled for testing)
// const { clerkMiddleware, requireAuth } = require("@clerk/express");

const app = express();
app.use(express.json());
app.use(cors());

// ========================
// DATABASE CONNECTION
// ========================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ========================
// PUBLIC ROUTE
// ========================
app.get("/", (req, res) => {
  res.send("Backend Running...");
});

// ========================
// IMPORT ROUTES
// ========================
const roomRoutes = require("./src/routes/roomRoutes");
const studentRoutes = require("./src/routes/studentRoutes");
const complaintRoutes = require("./src/routes/complaintRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");
// ========================
// USE ROUTES
// ========================
app.use("/api/rooms", roomRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);



// ========================
// START SERVER
// ========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


