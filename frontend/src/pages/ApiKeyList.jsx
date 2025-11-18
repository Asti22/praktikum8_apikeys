import { useEffect, useState } from "react";
import { getAllApiKeys, deleteApiKey } from "../api/admin";

export default function ApiKeyList() {
  const [keys, setKeys] = useState([]);
  const token = localStorage.getItem("token");

  const loadKeys = async () => {
    try {
      const res = await getAllApiKeys(token);
      setKeys(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteApiKey(id, token);
    loadKeys();
  };

  useEffect(() => {
    loadKeys();
  }, []);

  return (
    <div>
      <h1>API Key List</h1>
      {keys.length === 0 && <p>No API Keys found.</p>}

      {keys.map((k) => (
        <div key={k.id} style={{ marginBottom: "10px" }}>
          <p><b>Key:</b> {k.key}</p>
          <p><b>User ID:</b> {k.user_id}</p>
          <p><b>Status:</b> {k.status}</p>
          <p><b>Created:</b> {k.created_at}</p>
          <p><b>Expired:</b> {k.out_of_date}</p>

          <button onClick={() => handleDelete(k.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
}
