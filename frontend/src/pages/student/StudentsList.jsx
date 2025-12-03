import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router-dom";

function StudentsList() {
  const [students, setStudents] = useState([]);

  const fetchStudents = () => {
    api.get("/students")
      .then((res) => setStudents(res.data.students))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await api.delete(`/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.log(err);
      alert("Failed to delete student");
    }
  };

  return (
    <div>
      <h1>Students</h1>

      <Link to="/students/add">
        <button style={{ marginBottom: "10px" }}>Add Student</button>
      </Link>

      {students.map((s) => (
        <div
          key={s._id}
          style={{
            border: "1px solid #bbb",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p><b>Name:</b> {s.name}</p>
          <p><b>Email:</b> {s.email}</p>
          <p><b>Clerk ID:</b> {s.clerkId}</p>
          <p><b>Room:</b> {s.room}</p>

          <Link to={`/students/edit/${s._id}`}>
            <button>Edit</button>
          </Link>

          <button
            onClick={() => deleteStudent(s._id)}
            style={{ marginLeft: "10px", background: "red", color: "white" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentsList;
