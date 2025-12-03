import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./student.css";

function StudentProfile() {
  const { user } = useUser();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!user) return;

    api
      .get(`/students/${user.id}/dashboard`)
      .then((res) => setInfo(res.data))
      .catch((err) => console.log(err));
  }, [user]);

  if (!user) return <h2>Loading Profile...</h2>;
  if (!info) return <h2>Loading Student Info...</h2>;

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
