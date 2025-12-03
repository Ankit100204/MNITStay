import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

function UpdateComplaint() {
  const { id } = useParams();
  const [status, setStatus] = useState("");

  const updateStatus = async () => {
    await api.put(`/complaints/${id}`, { status });
    alert("Status Updated!");
  };

  return (
    <div>
      <h1>Update Complaint Status</h1>

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="">Choose status</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <button onClick={updateStatus}>Update</button>
    </div>
  );
}

export default UpdateComplaint;
