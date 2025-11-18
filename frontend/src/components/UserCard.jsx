export default function UserCard({ user, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "10px",
        background: "#fafafa",
      }}
    >
      <h3>
        {user.firstname} {user.lastname}
      </h3>

      <p><b>Email:</b> {user.email}</p>
      <p><b>Created:</b> {user.created_at}</p>
      <p><b>Updated:</b> {user.updated_at}</p>

      <button
        style={{
          background: "red",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
          marginTop: "10px",
        }}
        onClick={() => onDelete(user.id)}
      >
        Delete User
      </button>
    </div>
  );
}
