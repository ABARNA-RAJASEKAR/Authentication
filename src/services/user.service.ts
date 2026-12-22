import { getDb, newId, setDb } from "@/lib/store";
import type { User } from "@/types";
export function saveUser(input: Omit<User, "id">, id?: string) {
  const { users } = getDb();
  const data = { ...input, overrides: input.overrides ?? [], name: input.name.trim(), email: input.email.trim().toLowerCase() };
  if (!data.name || data.name.length > 100) throw new Error("Name must be 1 to 100 characters");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error("Invalid email address");
  if (users.some((u) => u.email === data.email && u.id !== id)) throw new Error("Email already registered");
  if (data.password.length < 8) throw new Error("Password must contain at least 8 characters");
  if (!data.roles.length) throw new Error("Select at least one role");
  setDb({ users: id ? users.map((u) => (u.id === id ? { ...u, ...data } : u)) : [...users, { ...data, id: newId() }] }, `${id ? "Updated" : "Created"} user ${data.name}`);
}
export function deleteUser(id: string, reason: string) {
  const { users, sessionId } = getDb();
  if (id === sessionId) throw new Error("You cannot delete your own account");
  if (!reason.trim() || reason.length > 500) throw new Error("A reason of 1 to 500 characters is required");
  setDb({ users: users.filter((u) => u.id !== id) }, `Deleted user ${users.find((u) => u.id === id)?.name}: ${reason.trim()}`);
}
