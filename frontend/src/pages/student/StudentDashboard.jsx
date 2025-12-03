import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";

function StudentDashboard() {
  const { user } = useUser();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!user) return;

    api.get(`/students/${user.id}/dashboard`)
      .then(res => setInfo(res.data))
      .catch(err => console.log(err));

  }, [user]);

  if (!info) return <h2>Loading Dashboard...</h2>;

  return (
    <div className="student-dashboard">

      <h1>Welcome, {user.firstName} 👋</h1>

      <div className="card-grid">

        <div className="dash-card">
          <h3>{info.roomNumber || "Not Assigned"}</h3>
          <p>Your Room Number</p>
        </div>

        <div className="dash-card">
          <h3>{info.totalComplaints}</h3>
          <p>Total Complaints</p>
        </div>

        <div className="dash-card">
          <h3>{info.pendingComplaints}</h3>
          <p>Pending Complaints</p>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;
