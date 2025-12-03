import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import "./student.css";

function MyComplaints() {
  const { user } = useUser();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (!user) return;

    api
      .get(`/complaints/student/${user.id}`)
      .then((res) => setComplaints(res.data.complaints))
      .catch((err) => console.log(err));
  }, [user]);

  return (
    <div className="student-page">

      <h1 className="title">My Complaints</h1>

      {complaints.length === 0 ? (
        <p>No complaints filed yet.</p>
      ) : (
        <div className="complaints-list">
          {complaints.map((c) => (
            <div key={c._id} className="complaint-card">
              <h2>{c.title}</h2>
              <p><b>Category:</b> {c.category}</p>
              <p><b>Description:</b> {c.description}</p>
              <p><b>Date:</b> {new Date(c.createdAt).toLocaleDateString()}</p>

              {/* STATUS BADGE */}
              <span
                className={`status-badge ${
                  c.status === "pending"
                    ? "pending"
                    : c.status === "in-progress"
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
