import { Link } from "react-router-dom";
import "./Navbar.css";
import { UserButton } from "@clerk/clerk-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="brand">MNITStay</h2>
      </div>

      <div className="nav-middle">
        <Link to="/">Dashboard</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/students">Students</Link>
        <Link to="/complaints">Complaints</Link>
      </div>

      <div className="nav-right">
        {/* Clerk User Profile Button */}
        <UserButton afterSignOutUrl="/sign-in" />
      </div>
    </nav>
  );
}

export default Navbar;

