import { useEffect, useState } from "react";
import { getAllUsers, getAllApiKeys, deleteUser, deleteApiKey } from "../api/admin";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [keys, setKeys] = useState([]);

  const token = localStorage.getItem("token");

  const loadData = async () => {
    setUsers((await getAllUsers(token)).data);
    setKeys((await getAllApiKeys(token)).data);
  };

  const removeUser = async (id) => {
    await deleteUser(id, token);
    loadData();
  };

  const removeKey = async (id) => {
    await deleteApiKey(id, token);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <h2>User List</h2>
      {users.map(u => (
        <div key={u.id}>
          {u.firstname} {u.lastname} - {u.email}
          <button onClick={() => removeUser(u.id)}>Delete</button>
        </div>
      ))}

      <h2>API Key List</h2>
      {keys.map(k => (
        <div key={k.id}>
          {k.key} - {k.status}
          <button onClick={() => removeKey(k.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
