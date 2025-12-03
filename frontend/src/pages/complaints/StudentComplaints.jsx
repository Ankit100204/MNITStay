import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

function StudentComplaints() {
  const { id } = useParams();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get(`/complaints/student/${id}`)
      .then(res => setComplaints(res.data.complaints))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Your Complaints</h1>
      {complaints.map((c) => (
        <div key={c._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <p>Issue: {c.issue}</p>
          <p>Status: {c.status}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentComplaints;
