import { useState } from "react";
import { adminRegister } from "../api/admin";

export default function AdminRegister() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      await adminRegister(data);
      alert("Admin Registered Successfully!");
      window.location.href = "/admin/login";
    } catch (err) {
      alert("Failed to register admin");
    }
  };

  return (
    <div>
      <h1>Admin Register</h1>

      <input
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
