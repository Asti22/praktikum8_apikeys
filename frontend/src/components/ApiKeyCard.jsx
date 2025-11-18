import UserCard from "../components/UserCard";
{users.map((u) => (
  <UserCard key={u.id} user={u} onDelete={handleDelete} />
))}
import ApiKeyCard from "../components/ApiKeyCard";
{keys.map((k) => (
  <ApiKeyCard key={k.id} apiKey={k} onDelete={handleDelete} />
))} 