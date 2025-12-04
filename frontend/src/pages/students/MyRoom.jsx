import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import "./student.css";

function MyRoom() {
  const { user, isLoaded } = useUser();
  const [roomInfo, setRoomInfo] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    api
      .get(`/students/clerk/${user.id}/room`)
      .then((res) => setRoomInfo(res.data))
      .catch((err) => console.log(err));
  }, [user, isLoaded]);

  if (!isLoaded || !roomInfo) return <h2>Loading Room Details...</h2>;

  const { room, inventory = {}, roommates = [] } = roomInfo;

  return (
    <div className="student-page">
      <h1 className="title">My Room</h1>

      {!room ? (
        <div className="no-room">You are not assigned to any room yet.</div>
      ) : (
        <>
          {/* Room Details */}
          <div className="room-card">
            <h2>Room {room.roomNumber}</h2>
            <p><b>Capacity:</b> {room.capacity}</p>
            <p><b>Current Students:</b> {room.students?.length || 0}</p>
          </div>

          {/* Roommates */}
          <h2 className="section-title">Roommates</h2>
          <ul className="list">
            {roommates.length === 0 ? (
              <li>No roommates</li>
            ) : (
              roommates.map((s) => <li key={s._id}>{s.name}</li>)
            )}
          </ul>

          {/* Inventory Section */}
          <h2 className="section-title">Room Inventory</h2>
          <div className="inventory-grid">
            <div className="inventory-item"><b>Chairs:</b> {inventory.chair ?? 0}</div>
            <div className="inventory-item"><b>Tables:</b> {inventory.table ?? 0}</div>
            <div className="inventory-item"><b>Fans:</b> {inventory.fan ?? 0}</div>
            <div className="inventory-item"><b>Lights:</b> {inventory.light ?? 0}</div>
            {inventory.other && (
              <div className="inventory-item"><b>Other:</b> {inventory.other}</div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default MyRoom;
