import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Dashboard.css";

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/dashboard/summary")
      .then(res => setSummary(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!summary) return <h2>Loading...</h2>;

  return (
    <div className="dashboard-container">
      <h1 className="dash-title">Admin Dashboard</h1>

      <div className="cards-grid">

        {/* Total Rooms */}
        <div
          className="dash-card"
          onClick={() => navigate("/rooms")}
        >
          <h3>{summary.rooms}</h3>
          <p>Total Rooms</p>
        </div>

        {/* Total Students */}
        <div
          className="dash-card"
          onClick={() => navigate("/students")}
        >
          <h3>{summary.students}</h3>
          <p>Total Students</p>
        </div>

        {/* Total Complaints */}
        <div
          className="dash-card"
          onClick={() => navigate("/complaints")}
        >
          <h3>{summary.complaints}</h3>
          <p>Total Complaints</p>
        </div>

        {/* Pending Complaints */}
        <div
          className="dash-card"
          onClick={() => navigate("/complaints")}
        >
          <h3>{summary.pending}</h3>
          <p>Pending Complaints</p>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
