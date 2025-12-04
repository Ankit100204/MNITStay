import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Assign.css";

function AssignRoom() {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");

  const [roomDetails, setRoomDetails] = useState(null);

  // Load students + rooms on page load
  useEffect(() => {
    api.get("/students")
      .then(res => setStudents(res.data.students || []))
      .catch(console.log);

    api.get("/rooms")
      .then(res => setRooms(res.data.rooms || []))
      .catch(console.log);
  }, []);

  // When room changes, show room details
  const handleRoomChange = (roomId) => {
    setSelectedRoom(roomId);

    const room = rooms.find(r => r._id === roomId);
    setRoomDetails(room || null);
  };

  const handleAssign = async () => {
    if (!selectedStudent || !selectedRoom) {
      alert("Please select both student and room");
      return;
    }

    // Extra safety: Block assigning when room is full
    if (roomDetails && roomDetails.students.length >= roomDetails.capacity) {
      alert("Room is full! Choose another room.");
      return;
    }

    try {
      await api.post("/rooms/assign", {
        studentId: selectedStudent,
        roomId: selectedRoom,
      });

      alert("Student assigned successfully!");

      // Refresh room list to reflect updated occupancy
      const updated = await api.get("/rooms");
      setRooms(updated.data.rooms || []);

      // Reset selections
      setSelectedStudent("");
      setSelectedRoom("");
      setRoomDetails(null);

    } catch (err) {
      console.log(err);
      alert("Failed to assign student");
    }
  };

  return (
    <div className="assign-container">
      <h1>Assign Student to Room</h1>

      <div className="assign-card">

        {/* Student Dropdown */}
        <div className="form-group">
          <label>Select Student</label>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">-- Select Student --</option>
            {students.map((s) => (
              <option value={s._id} key={s._id}>
                {s.name} ({s.enrollment || "No Enrollment"})
              </option>
            ))}
          </select>
        </div>

        {/* Room Dropdown */}
        <div className="form-group">
          <label>Select Room</label>
          <select
            value={selectedRoom}
            onChange={(e) => handleRoomChange(e.target.value)}
          >
            <option value="">-- Select Room --</option>
            {rooms.map((r) => (
              <option value={r._id} key={r._id}>
                Room {r.roomNumber}
              </option>
            ))}
          </select>
        </div>

        {/* Live Room Details */}
        {roomDetails && (
          <div className="room-info">
            <p><b>Capacity:</b> {roomDetails.capacity}</p>
            <p><b>Occupied:</b> {roomDetails.students.length}</p>
            <p><b>Available:</b> {roomDetails.capacity - roomDetails.students.length}</p>

            <p
              className={
                roomDetails.capacity - roomDetails.students.length > 0
                  ? "available"
                  : "full"
              }
            >
              {roomDetails.capacity - roomDetails.students.length > 0
                ? "Available"
                : "Full"}
            </p>
          </div>
        )}

        <button className="assign-btn" onClick={handleAssign}>
          Assign
        </button>
      </div>
    </div>
  );
}

export default AssignRoom;
