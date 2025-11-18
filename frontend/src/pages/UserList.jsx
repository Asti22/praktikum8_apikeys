import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../api/admin";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  const loadUsers = async () => {
    try {
      const res = await getAllUsers(token);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteUser(id, token);
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>
      <h1>User List</h1>

      {users.length === 0 && <p>No users found.</p>}

      {users.map((u) => (
        <div key={u.id} style={{ marginBottom: "10px" }}>
          <p>
            <b>Name:</b> {u.firstname} {u.lastname}
          </p>
          <p><b>Email:</b> {u.email}</p>
          <p><b>Created:</b> {u.created_at}</p>
          <p><b>Updated:</b> {u.updated_at}</p>

          <button onClick={() => handleDelete(u.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
}
