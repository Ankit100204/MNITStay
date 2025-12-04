import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Form.css";

function AddRoom() {
  const [roomNumber, setRoomNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!roomNumber || !capacity) {
      alert("Room number and capacity are required!");
      return;
    }

    try {
      await api.post("/rooms/add", {
        roomNumber,
        capacity: Number(capacity), // ensure number
      });

      alert("Room Added Successfully!");
      navigate("/rooms"); // 🔥 Smooth React navigation
    } catch (err) {
      console.log(err);
      alert("Failed to add room");
    }
  };

  return (
    <div className="form-container">
      <h1>Add New Room</h1>

      <form className="form-card" onSubmit={submit}>
        <input
          type="text"
          placeholder="Room Number"
          value={roomNumber}
          onChange={(e) => setRoomNumber(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          required
        />

        <button type="submit" className="submit-btn">
          Add Room
        </button>
      </form>
    </div>
  );
}

export default AddRoom;
