import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useUser } from "@clerk/clerk-react";
import "./student.css";

function MyRoom() {
  const { user } = useUser();
  const [roomInfo, setRoomInfo] = useState(null);

  useEffect(() => {
    if (!user) return;

    api
      .get(`/students/${user.id}/room`)
      .then((res) => setRoomInfo(res.data))
      .catch((err) => console.log(err));
  }, [user]);

  if (!roomInfo) return <h2>Loading Room Details...</h2>;

  const { room, inventory, roommates } = roomInfo;

  return (
    <div className="student-page">
      <h1 className="title">My Room</h1>

      {!room ? (
        <div className="no-room">You are not assigned to any room yet.</div>
      ) : (
        <>
          <div className="room-card">
            <h2>Room {room.roomNumber}</h2>
            <p><b>Capacity:</b> {room.capacity}</p>
            <p><b>Current Students:</b> {room.students.length}</p>
          </div>

          <h2 className="section-title">Roommates</h2>
          <ul className="list">
            {roommates.length === 0 ? (
              <li>No roommates</li>
            ) : (
              roommates.map((s) => (
                <li key={s._id}>{s.name}</li>
              ))
            )}
          </ul>

          <h2 className="section-title">Room Inventory</h2>
          <div className="inventory-grid">
            <div className="inventory-item"><b>Chairs:</b> {inventory.chair}</div>
            <div className="inventory-item"><b>Tables:</b> {inventory.table}</div>
            <div className="inventory-item"><b>Fans:</b> {inventory.fan}</div>
            <div className="inventory-item"><b>Lights:</b> {inventory.light}</div>
            {inventory.bed && (
              <div className="inventory-item"><b>Beds:</b> {inventory.bed}</div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default MyRoom;
