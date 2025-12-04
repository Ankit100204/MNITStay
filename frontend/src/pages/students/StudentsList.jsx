import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./Students.css";   // optional styling file

function StudentsList() {
  const [students, setStudents] = useState([]);

  // Load Students List
  useEffect(() => {
    api
      .get("/students")
      .then((res) => setStudents(res.data.students || []))
      .catch((err) => console.log(err));
  }, []);

  // Delete Student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await api.delete(`/students/id/${id}`);
      setStudents(students.filter((s) => s._id !== id));
      alert("Student deleted successfully!");
    } catch (err) {
      console.log(err);
      alert("Failed to delete student");
    }
  };

  return (
    <div className="students-container">
      <h1 className="page-title">Students List</h1>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="students-grid">
          {students.map((s) => (
            <div key={s._id} className="student-card">

              <h2>{s.name}</h2>
              <p><b>Email:</b> {s.email}</p>
              <p><b>Phone:</b> {s.phone || "N/A"}</p>
              <p><b>Enrollment:</b> {s.enrollment || "Not set"}</p>
              <p><b>Branch:</b> {s.branch || "Not set"}</p>
              <p><b>Year:</b> {s.year || "Not set"}</p>
              <p>
                <b>Room:</b>{" "}
                {s.room ? s.room.roomNumber : "Not Assigned"}
              </p>

              <div className="actions">
                <button
                  className="edit-btn"
                  onClick={() => (window.location.href = `/students/edit/${s._id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(s._id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentsList;
