import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import "./student.css";

function MyComplaints() {
  const { user, isLoaded } = useUser();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (!isLoaded || !user) return;

    api
      .get(`/complaints/student/${user.id}`)  // ✔ backend expects clerkId
      .then((res) => setComplaints(res.data.complaints || []))
      .catch((err) => console.log(err));
  }, [user, isLoaded]);

  return (
    <div className="student-page">
      <h1 className="title">My Complaints</h1>

      {complaints.length === 0 ? (
        <p>No complaints filed yet.</p>
      ) : (
        <div className="complaints-list">
          {complaints.map((c) => (
            <div key={c._id} className="complaint-card">

              {/* Issue text (title + category + description) */}
              <p>
                <b>Issue:</b><br />
                {c.issue.split("\n").map((line, idx) => (
                  <span key={idx}>
                    {line}<br />
                  </span>
                ))}
              </p>

              <p><b>Date:</b> {new Date(c.createdAt).toLocaleDateString()}</p>

              {/* STATUS BADGE */}
              <span
                className={`status-badge ${
                  c.status === "Pending"
                    ? "pending"
                    : c.status === "In Progress"
                    ? "progress"
                    : "resolved"
                }`}
              >
                {c.status}
              </span>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyComplaints;
