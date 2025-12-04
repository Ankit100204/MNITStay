import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./student.css";

function StudentProfile() {
  const { user, isLoaded } = useUser();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    api
      .get(`/students/clerk/${user.id}/dashboard`)
      .then((res) => setInfo(res.data))
      .catch((err) => console.log("Profile load error:", err));
  }, [user, isLoaded]);

  if (!isLoaded || !info) return <h2>Loading Profile...</h2>;

  return (
    <div className="student-page">
      <h1 className="title">My Profile</h1>

      <div className="profile-card">
        <img
          src={user.imageUrl}
          alt="profile"
          className="profile-pic"
        />

        <h2>{user.fullName}</h2>
        <p className="email">{user.primaryEmailAddress.emailAddress}</p>

        <div className="profile-info">
          <p><b>Room Number:</b> {info.roomNumber || "Not Assigned"}</p>
          <p><b>Total Complaints:</b> {info.totalComplaints}</p>
          <p><b>Pending Complaints:</b> {info.pendingComplaints}</p>
        </div>

      </div>
    </div>
  );
}

export default StudentProfile;
