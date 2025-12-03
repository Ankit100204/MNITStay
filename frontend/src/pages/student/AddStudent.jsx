import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    clerkId: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/students/add", form);
      navigate("/students");
    } catch (err) {
      console.log(err);
      alert("Failed to add student");
    }
  };

  return (
    <div>
      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" onChange={handleChange} required />

        <label>Email</label>
        <input name="email" onChange={handleChange} required />

        <label>Clerk ID</label>
        <input name="clerkId" onChange={handleChange} required />

        <button type="submit" style={{ marginTop: "10px" }}>
          Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudent;
