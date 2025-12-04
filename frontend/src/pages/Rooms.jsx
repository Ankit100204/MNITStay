import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Rooms.css";

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/rooms")
      .then((res) => setRooms(res.data.rooms))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="rooms-container">
      <h1 className="page-title">Hostel Rooms</h1>

      <button className="add-btn" onClick={() => navigate("/rooms/add")}>
        + Add Room
      </button>

      <div className="rooms-grid">
        {rooms.map((room) => {
          const occupied = room.students.length;
          const available = room.capacity - occupied;

          return (
            <div className="room-card" key={room._id}>
              <h2>Room {room.roomNumber}</h2>
              <p>
                <b>Capacity:</b> {room.capacity}
              </p>
              <p>
                <b>Occupied:</b> {occupied}
              </p>

              <p className={available > 0 ? "available" : "full"}>
                {available > 0 ? "Available" : "Full"}
              </p>

              <div className="room-actions">
                <button onClick={() => navigate(`/rooms/inventory/${room._id}`)}>
                  Inventory
                </button>

                <button onClick={() => navigate(`/rooms/assign?room=${room._id}`)}>
                  Assign
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Rooms;
