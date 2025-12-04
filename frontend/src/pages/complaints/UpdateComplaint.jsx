import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function UpdateComplaint() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("");

  // ----------------------------------------------------
  // 1️⃣ Load Complaint Details
  // ----------------------------------------------------
  useEffect(() => {
    api
      .get(`/complaints`)
      .then((res) => {
        const found = res.data.complaints.find((c) => c._id === id);

        if (found) {
          setComplaint(found);
          setStatus(found.status);
        }
      })
      .catch((err) => console.log("Load error:", err));
  }, [id]);

  // ----------------------------------------------------
  // 2️⃣ Handle update submit
  // ----------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/complaints/${id}`, { status });

      alert("Complaint updated successfully!");
      navigate("/complaints");

    } catch (err) {
      console.log("UPDATE ERROR:", err);
      alert("Failed to update complaint");
    }
  };

  if (!complaint) return <h2>Loading complaint...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Update Complaint</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "20px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Complaint Details</h3>
        <p>
          <b>Student:</b> {complaint.studentId?.name || "Unknown"}
        </p>
        <p>
          <b>Room:</b> {complaint.roomId?.roomNumber || "N/A"}
        </p>

        <p>
          <b>Issue:</b> <br />
          {complaint.issue}
        </p>

        <p>
          <b>Filed On:</b>{" "}
          {new Date(complaint.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* UPDATE FORM */}
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <button
          style={{
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Update Complaint
        </button>
      </form>
    </div>
  );
}

export default UpdateComplaint;
