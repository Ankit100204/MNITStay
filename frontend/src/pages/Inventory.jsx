import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import "./Form.css";

function Inventory() {
  const { roomId } = useParams();

  const [inventory, setInventory] = useState({
    chair: "",
    table: "",
    fan: "",
    light: "",
    other: "",
  });

  const [loading, setLoading] = useState(true);

  // Load existing inventory when page opens
  useEffect(() => {
    api.get("/rooms")
      .then((res) => {
        const room = res.data.rooms.find((r) => r._id === roomId);
        if (room?.inventory) {
          setInventory({
            chair: room.inventory.chair || "",
            table: room.inventory.table || "",
            fan: room.inventory.fan || "",
            light: room.inventory.light || "",
            other: room.inventory.other || "",
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [roomId]);

  const updateInventory = async () => {
    try {
      await api.put(`/rooms/inventory/${roomId}`, {
        chair: Number(inventory.chair),
        table: Number(inventory.table),
        fan: Number(inventory.fan),
        light: Number(inventory.light),
        other: inventory.other,
      });

      alert("Inventory updated successfully!");
    } catch (err) {
      console.log(err);
      alert("Failed to update inventory");
    }
  };

  if (loading) return <h2>Loading Inventory...</h2>;

  return (
    <div className="form-container">
      <h1>Update Room Inventory</h1>

      <div className="form-card">
        <label>Chairs</label>
        <input
          type="number"
          value={inventory.chair}
          onChange={(e) =>
            setInventory({ ...inventory, chair: e.target.value })
          }
        />

        <label>Tables</label>
        <input
          type="number"
          value={inventory.table}
          onChange={(e) =>
            setInventory({ ...inventory, table: e.target.value })
          }
        />

        <label>Fans</label>
        <input
          type="number"
          value={inventory.fan}
          onChange={(e) =>
            setInventory({ ...inventory, fan: e.target.value })
          }
        />

        <label>Lights</label>
        <input
          type="number"
          value={inventory.light}
          onChange={(e) =>
            setInventory({ ...inventory, light: e.target.value })
          }
        />

        <label>Other Items</label>
        <input
          type="text"
          value={inventory.other}
          onChange={(e) =>
            setInventory({ ...inventory, other: e.target.value })
          }
        />

        <button className="submit-btn" onClick={updateInventory}>
          Update Inventory
        </button>
      </div>
    </div>
  );
}

export default Inventory;
