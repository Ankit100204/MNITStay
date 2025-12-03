import { useState } from "react";
import api from "../api/axios";
import "./Form.css";

function AddRoom() {
  const [roomNumber, setRoomNumber] = useState("");
  const [capacity, setCapacity] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/rooms/add", { roomNumber, capacity });
    alert("Room Added!");
    window.location.href = "/rooms";
  };

  return (
    <div className="form-container">
      <h1>Add New Room</h1>

      <form className="form-card" onSubmit={submit}>
        <input
          type="text"
          placeholder="Room Number"
          onChange={(e) => setRoomNumber(e.target.value)}
        />

        <input
          type="number"
          placeholder="Capacity"
          onChange={(e) => setCapacity(e.target.value)}
        />

        <button type="submit" className="submit-btn">
          Add Room
        </button>
      </form>
    </div>
  );
}

export default AddRoom;
