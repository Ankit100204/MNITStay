import { useState } from "react";
import api from "../../api/axios";

function FileComplaint() {
  const [studentId, setStudentId] = useState("");
  const [issue, setIssue] = useState("");

  const submitComplaint = async (e) => {
    e.preventDefault();
    await api.post("/complaints/add", { studentId, issue });
    alert("Complaint Filed Successfully!");
  };

  return (
    <div>
      <h1>File a Complaint</h1>

      <form onSubmit={submitComplaint}>
        <input
          placeholder="Student ID"
          onChange={(e) => setStudentId(e.target.value)}
        />
        <textarea
          placeholder="Describe the issue"
          onChange={(e) => setIssue(e.target.value)}
        />
        <button type="submit">Submit Complaint</button>
      </form>
    </div>
  );
}

export default FileComplaint;
