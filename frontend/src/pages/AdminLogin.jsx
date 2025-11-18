import { useState } from "react";
import { adminLogin } from "../api/admin";

export default function AdminLogin() {
  const [data, setData] = useState({ email: "", password: "" });

  const handleSubmit = async () => {
    const res = await adminLogin(data);
    localStorage.setItem("token", res.data.token);
    window.location.href = "/admin/dashboard";
  };

  return (
    <div>
      <h1>Admin Login</h1>
      <input name="email" onChange={(e)=>setData({...data, email:e.target.value})} />
      <input name="password" type="password" onChange={(e)=>setData({...data, password:e.target.value})} />
      <button onClick={handleSubmit}>Login</button>
    </div>
  );
}
