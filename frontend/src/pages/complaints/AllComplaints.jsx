import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

function AllComplaints() {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  const fetchComplaints = () => {
    api
      .get("/complaints")
      .then((res) => setComplaints(res.data.complaints))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/complaints/${id}`, { status });
      fetchComplaints();
    } catch (err) {
      console.log(err);
      alert("Failed to update complaint");
    }
  };

  return (
    <div>
      <h1>All Complaints</h1>

      {complaints.length === 0 && <p>No complaints found.</p>}

      {complaints.map((c) => (
        <div
          key={c._id}
          style={{
            border: "1px solid #bbb",
            margin: 10,
            padding: 15,
            borderRadius: 8,
            background: "#fafafa"
          }}
        >
          <h3><b>Issue:</b></h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{c.issue}</pre>

          <p>
            <b>Status:</b> {c.status}
          </p>

          <p>
            <b>Student:</b> {c.studentId?.name || "Unknown"}
          </p>

          <p>
            <b>Room:</b> {c.roomId?.roomNumber || "N/A"}
          </p>

          <p>
            <b>Date:</b> {new Date(c.createdAt).toLocaleDateString()}
          </p>

          {/* UPDATE STATUS */}
          <select
            value={c.status}
            onChange={(e) => updateStatus(c._id, e.target.value)}
            style={{ padding: "6px", marginTop: "10px" }}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => navigate(`/complaints/update/${c._id}`)}
          >
            View / Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default AllComplaints;
