import { Link } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import "./StudentLayout.css";

function StudentLayout({ children }) {
  return (
    <div className="student-layout">

      <aside className="sidebar">
        <h2 className="brand">MNITStay</h2>

        <nav>
          <Link to="/student">Dashboard</Link>
          <Link to="/student/room">My Room</Link>
          <Link to="/student/complaints">My Complaints</Link>
          <Link to="/student/complaints/file">File Complaint</Link>
          <Link to="/student/profile">Profile</Link>
        </nav>

        <UserButton afterSignOutUrl="/sign-in" />
      </aside>

      <main className="content">{children}</main>
    </div>
  );
}

export default StudentLayout;
