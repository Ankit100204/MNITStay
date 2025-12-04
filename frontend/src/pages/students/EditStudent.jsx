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

  const [rooms, setRooms] = useState([]);

  // ----------------------------------------------------
  // 1️⃣ Load student details
  // ----------------------------------------------------
  useEffect(() => {
    api.get(`/students/id/${id}`)
      .then((res) => {
        const s = res.data.student;

        setForm({
          name: s.name,
          email: s.email,
          room: s.room?._id || ""  // Only store ObjectId
        });
      })
      .catch((err) => console.log("Student load error:", err));
  }, [id]);

  // ----------------------------------------------------
  // 2️⃣ Load available rooms
  // ----------------------------------------------------
  useEffect(() => {
    api
      .get("/rooms")
      .then((res) => setRooms(res.data.rooms))
      .catch((err) => console.log("Room load error:", err));
  }, []);

  // ----------------------------------------------------
  // 3️⃣ Handle Inputs
  // ----------------------------------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ----------------------------------------------------
  // 4️⃣ Submit Update
  // ----------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...form };

      // ❗ If room is empty → remove from update
      if (!payload.room) {
        delete payload.room;
      }

      await api.put(`/students/id/${id}`, payload);

      alert("Student updated successfully!");
      navigate("/students");

    } catch (err) {
      console.log("UPDATE ERROR:", err.response?.data || err);
      alert("Failed to update student");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Student</h1>

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "400px", display: "flex", flexDirection: "column" }}
      >

        {/* Name */}
        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <label>Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Room dropdown */}
        <label>Assign Room</label>
        <select name="room" value={form.room} onChange={handleChange}>
          <option value="">-- No Room Assigned --</option>

          {rooms.map((room) => (
            <option key={room._id} value={room._id}>
              {room.roomNumber} (Capacity: {room.capacity}, Occupied: {room.students.length})
            </option>
          ))}
        </select>

        <button type="submit" style={{ marginTop: "15px", padding: "10px" }}>
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditStudent;
