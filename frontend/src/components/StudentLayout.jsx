import { Link, Outlet, Navigate } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./StudentLayout.css";

function StudentLayout() {
  const { user, isLoaded } = useUser();
  const [allowed, setAllowed] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const email = user.primaryEmailAddress.emailAddress;

    // 🚫 Prevent admin from seeing student UI
    if (email === "admin@mnit.ac.in") {
      setAllowed("admin");
      return;
    }

    // Check if student profile exists
    api.get(`/students/clerk/${user.id}/exists`)
      .then(res => {
        if (res.data.exists) setAllowed(true);
        else setAllowed("create");
      })
      .catch(() => setAllowed("create"));
  }, [isLoaded, user]);

  if (!isLoaded || allowed === null) return <h2>Loading...</h2>;

  if (allowed === "admin") return <Navigate to="/admin-dashboard" />;

  if (allowed === "create") return <Navigate to="/create-profile" />;

  return (
    <div className="student-layout">
      <aside className="sidebar">
        <h2 className="brand">MNITStay</h2>

        <nav className="menu">
          <Link to="/student">Dashboard</Link>
          <Link to="/student/room">My Room</Link>
          <Link to="/student/complaints">My Complaints</Link>
          <Link to="/student/complaints/file">File Complaint</Link>
          <Link to="/student/profile">Profile</Link>
        </nav>
      </aside>

      <main className="content-area">
        <div className="user-btn">
          <UserButton afterSignOutUrl="/sign-in" />
        </div>

        <Outlet />
      </main>
    </div>
  );
}

export default StudentLayout;
