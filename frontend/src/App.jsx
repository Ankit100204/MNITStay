import { Routes, Route } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/clerk-react";

// Layouts
import Layout from "./components/Layout";
import AdminRoute from "./components/AdminRoute";
import StudentLayout from "./components/StudentLayout";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import Rooms from "./pages/Rooms";
import AddRoom from "./pages/AddRoom";
import Inventory from "./pages/Inventory";
import AssignRoom from "./pages/AssignRoom";
import StudentsList from "./pages/student/StudentsList";
import AddStudent from "./pages/student/AddStudent";
import EditStudent from "./pages/student/EditStudent";
import AllComplaints from "./pages/complaints/AllComplaints";
import UpdateComplaint from "./pages/complaints/UpdateComplaint";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import MyRoom from "./pages/student/MyRoom";
import MyComplaints from "./pages/student/MyComplaints";
import FileComplaintStudent from "./pages/student/FileComplaintStudent";
import StudentProfile from "./pages/student/StudentProfile";

function App() {
  return (
    <Routes>

      {/* ====================== PUBLIC ======================= */}
      <Route path="/sign-in" element={<SignIn afterSignInUrl="/" />} />
      <Route path="/sign-up" element={<SignUp afterSignUpUrl="/" />} />

      {/* ====================== ADMIN ROUTES ======================= */}
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* Rooms */}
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
          path="/rooms/inventory/:roomId"
          element={
            <AdminRoute>
              <Inventory />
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

        {/* Students */}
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

        {/* Complaints */}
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

      {/* ====================== STUDENT ROUTES ======================= */}
      <Route element={<StudentLayout />}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/room" element={<MyRoom />} />
        <Route path="/student/complaints" element={<MyComplaints />} />
        <Route path="/student/complaints/file" element={<FileComplaintStudent />} />
        <Route path="/student/profile" element={<StudentProfile />} />
      </Route>

    </Routes>
  );
}

export default App;
