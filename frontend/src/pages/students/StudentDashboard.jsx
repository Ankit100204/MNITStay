import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";

function StudentDashboard() {
  const { user, isLoaded } = useUser();
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded || !user) return;

    // Load dashboard data ONLY (profile check is StudentRoute’s job)
    api
      .get(`/students/clerk/${user.id}/dashboard`)
      .then((res) => {
        setInfo(res.data);
        setLoading(false);
      })
      .catch(() => {
        setInfo({
          roomNumber: null,
          totalComplaints: 0,
          pendingComplaints: 0,
        });
        setLoading(false);
      });
  }, [isLoaded, user]);

  if (loading || !isLoaded) return <h2>Loading Dashboard...</h2>;

  return (
    <div className="student-dashboard">
      <h1>Welcome, {user.fullName} 👋</h1>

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
