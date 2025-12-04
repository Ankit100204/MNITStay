import { Link, Outlet, Navigate } from "react-router-dom";
import { UserButton, useUser } from "@clerk/clerk-react";
import "./Layout.css";

function Layout() {
  const { user, isLoaded } = useUser();

  // 🔒 Block students and non-admin users from accessing admin layout
  if (isLoaded) {
    const email = user?.primaryEmailAddress?.emailAddress;

    if (!email) {
      return <Navigate to="/sign-in" />;
    }

    // ✅ Allow ONLY this email as Admin
    if (email !== "2023ucp1594@mnit.ac.in") {
      return <Navigate to="/student" />;
    }
  }

  return (
    <div className="layout-wrapper">
      <aside className="sidebar">
        <h2 className="brand">MNITStay</h2>

        <nav className="menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/students">Students</Link>
          <Link to="/complaints">Complaints</Link>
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

export default Layout;
