import { useEffect, useState } from "react";
import api from "../../api/axios";

function AllComplaints() {
  const [complaints, setComplaints] = useState([]);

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
      await api.put(`/complaints/update/${id}`, { status });
      fetchComplaints(); // refresh list after update
    } catch (err) {
      console.log(err);
      alert("Failed to update complaint");
    }
  };

  return (
    <div>
      <h1>All Complaints</h1>

      {complaints.map((c) => (
        <div
          key={c._id}
          style={{
            border: "1px solid #bbb",
            margin: 10,
            padding: 10,
            borderRadius: 6,
          }}
        >
          <h3>Issue: {c.title || c.issue}</h3>
          <p>Description: {c.description}</p>
          <p>Category: {c.category}</p>
          <p>Status: {c.status}</p>
          <p>Student Clerk ID: {c.clerkId}</p>

          {/* Essential Status Update */}
          <select
            value={c.status}
            onChange={(e) => updateStatus(c._id, e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AllComplaints;
