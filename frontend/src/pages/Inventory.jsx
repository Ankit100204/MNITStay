import { useParams } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import "./Form.css";

function Inventory() {
  const { roomId } = useParams();
  const [inventory, setInventory] = useState({});

  const updateInventory = async () => {
    await api.put(`/rooms/inventory/${roomId}`, inventory);
    alert("Inventory Updated!");
  };

  return (
    <div className="form-container">
      <h1>Update Inventory</h1>

      <div className="form-card">
        <input
          placeholder="Chairs"
          onChange={(e) =>
            setInventory({ ...inventory, chair: e.target.value })
          }
        />

        <input
          placeholder="Tables"
          onChange={(e) =>
            setInventory({ ...inventory, table: e.target.value })
          }
        />

        <input
          placeholder="Fans"
          onChange={(e) =>
            setInventory({ ...inventory, fan: e.target.value })
          }
        />

        <input
          placeholder="Lights"
          onChange={(e) =>
            setInventory({ ...inventory, light: e.target.value })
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
