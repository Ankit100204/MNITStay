import { Routes, Route } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/clerk-react";

// Admin Components
import Layout from "./components/Layout";
import AdminRoute from "./components/AdminRoute";

// Student Components
import StudentLayout from "./components/StudentLayout";
import StudentRoute from "./components/StudentRoute";

// Pages
import RootRedirect from "./components/RootRedirect";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import Rooms from "./pages/Rooms";
import AddRoom from "./pages/AddRoom";
import Inventory from "./pages/Inventory";
import AssignRoom from "./pages/AssignRoom";

import StudentsList from "./pages/students/StudentsList";
import AddStudent from "./pages/students/AddStudent";
import EditStudent from "./pages/students/EditStudent";

import AllComplaints from "./pages/complaints/AllComplaints";
import UpdateComplaint from "./pages/complaints/UpdateComplaint";

// Student Pages
import StudentDashboard from "./pages/students/StudentDashboard";
import MyRoom from "./pages/students/MyRoom";
import MyComplaints from "./pages/students/MyComplaints";
import FileComplaintStudent from "./pages/students/FileComplaintStudent";
import StudentProfile from "./pages/students/StudentProfile";
import CreateStudentProfile from "./pages/students/CreateStudentProfile";

function App() {
  return (
    <Routes>

      {/* PUBLIC AUTH ROUTES */}
      <Route path="/sign-in" element={<SignIn afterSignInUrl="/" />} />
      <Route path="/sign-up" element={<SignUp afterSignUpUrl="/" />} />

      {/* ROOT LOGIC */}
      <Route path="/" element={<RootRedirect />} />

      {/* ❗ FIXED: Correct route for new student profile */}
      <Route path="/student/create-profile" element={<CreateStudentProfile />} />

      {/* ---------------- ADMIN ROUTES ---------------- */}
      <Route element={<Layout />}>
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/rooms"
          element={
            <AdminRoute>
              <Rooms />
            </AdminRoute>
          }
        />

        <Route
          path="/rooms/add"
          element={
            <AdminRoute>
              <AddRoom />
            </AdminRoute>
          }
        />

        <Route
          path="/rooms/assign"
          element={
            <AdminRoute>
              <AssignRoom />
            </AdminRoute>
          }
        />

        <Route
          path="/rooms/inventory/:roomId"
          element={
            <AdminRoute>
              <Inventory />
            </AdminRoute>
          }
        />

        <Route
          path="/students"
          element={
            <AdminRoute>
              <StudentsList />
            </AdminRoute>
          }
        />

        <Route
          path="/students/add"
          element={
            <AdminRoute>
              <AddStudent />
            </AdminRoute>
          }
        />

        <Route
          path="/students/edit/:id"
          element={
            <AdminRoute>
              <EditStudent />
            </AdminRoute>
          }
        />

        <Route
          path="/complaints"
          element={
            <AdminRoute>
              <AllComplaints />
            </AdminRoute>
          }
        />

        <Route
          path="/complaints/update/:id"
          element={
            <AdminRoute>
              <UpdateComplaint />
            </AdminRoute>
          }
        />
      </Route>

      {/* ---------------- STUDENT ROUTES ---------------- */}
      <Route element={<StudentLayout />}>
        <Route
          path="/student"
          element={
            <StudentRoute>
              <StudentDashboard />
            </StudentRoute>
          }
        />

        <Route
          path="/student/room"
          element={
            <StudentRoute>
              <MyRoom />
            </StudentRoute>
          }
        />

        <Route
          path="/student/complaints"
          element={
            <StudentRoute>
              <MyComplaints />
            </StudentRoute>
          }
        />

        <Route
          path="/student/complaints/file"
          element={
            <StudentRoute>
              <FileComplaintStudent />
            </StudentRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <StudentRoute>
              <StudentProfile />
            </StudentRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
