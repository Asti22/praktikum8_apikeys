import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#eee" }}>
      <Link to="/">User</Link> | 
      <Link to="/admin/login"> Admin</Link>
    </nav>
  );
}
