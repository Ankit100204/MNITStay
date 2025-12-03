import { useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import "./student.css";

function FileComplaintStudent() {
  const { user } = useUser();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return alert("You must be logged in");

    try {
      await api.post("/complaints/add", {
        ...form,
        clerkId: user.id, // ⭐ attach student ID
      });

      alert("Complaint submitted successfully!");
      navigate("/student/complaints");

    } catch (err) {
      console.log(err);
      alert("Failed to file complaint");
    }
  };

  return (
    <div className="student-page">
      <h1 className="title">File a Complaint</h1>

      <form className="form-container" onSubmit={handleSubmit}>
        
        <label>Complaint Title</label>
        <input
          type="text"
          name="title"
          placeholder="e.g. Water leakage"
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select name="category" onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Electricity">Electricity</option>
          <option value="Water">Water</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Other">Other</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Describe the issue..."
          rows="5"
          onChange={handleChange}
          required
        />

        <button className="submit-btn">Submit Complaint</button>
      </form>
    </div>
  );
}

export default FileComplaintStudent;
