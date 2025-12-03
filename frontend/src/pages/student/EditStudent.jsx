import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    room: ""
  });

  useEffect(() => {
    api.get(`/students/${id}`)
      .then((res) => {
        const s = res.data.student;
        setForm({
          name: s.name,
          email: s.email,
          room: s.room || "",
        });
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/students/${id}`, form);
      navigate("/students");
    } catch (err) {
      console.log(err);
      alert("Failed to update student");
    }
  };

  return (
    <div>
      <h1>Edit Student</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} required />

        <label>Room</label>
        <input
          name="room"
          value={form.room}
          onChange={handleChange}
          placeholder="Optional"
        />

        <button type="submit" style={{ marginTop: "10px" }}>
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditStudent;
