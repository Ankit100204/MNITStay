import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import "./Sidebar.css";

function Sidebar() {
  const { user } = useUser();
  const role = user?.publicMetadata?.role; // "admin" or undefined

  return (
    <div className="sidebar">
      <h2 className="logo">MNITStay</h2>

      {role === "admin" ? (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/students">Students</Link>
          <Link to="/complaints">Complaints</Link>
        </>
      ) : (
        <>
          <Link to="/student/dashboard">My Dashboard</Link>
          <Link to="/student/room">My Room</Link>
          <Link to="/student/complaints">My Complaints</Link>
          <Link to="/student/complaints/file">File Complaint</Link>
          <Link to="/student/profile">My Profile</Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;
