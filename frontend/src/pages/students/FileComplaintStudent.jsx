import { useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import "./student.css";

function FileComplaintStudent() {
  const { user, isLoaded } = useUser();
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

    if (!isLoaded || !user) {
      alert("You must be logged in to file a complaint!");
      return;
    }

    // Convert title + category + description → backend "issue" field (string)
    const issueText = `
Title: ${form.title}
Category: ${form.category}
Description: ${form.description}
    `.trim();

    try {
      await api.post("/complaints", {
        clerkId: user.id,     // backend uses clerkId
        issue: issueText,     // backend requires "issue"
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
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange} required>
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
          value={form.description}
          onChange={handleChange}
          required
        />

        <button className="submit-btn">Submit Complaint</button>
      </form>
    </div>
  );
}

export default FileComplaintStudent;
