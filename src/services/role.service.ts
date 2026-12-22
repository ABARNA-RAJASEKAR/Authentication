import { SUPER_ADMIN } from "@/lib/constants";
import { getDb, newId, setDb } from "@/lib/store";
export function saveRole(input: { name: string; description: string; permissions: string[] }, id?: string) {
  const { roles } = getDb();
  const old = roles.find((r) => r.id === id);
  const name = old?.is_system ? old.name : input.name.trim().toUpperCase().replace(/\s+/g, "_");
  if (old?.name === SUPER_ADMIN) throw new Error("SUPER_ADMIN cannot be edited");
  if (!name || name.length > 50) throw new Error("Role name must be 1 to 50 characters");
  if (roles.some((r) => r.name === name && r.id !== id)) throw new Error("Role already exists");
  const data = { ...input, name };
  setDb({ roles: old ? roles.map((r) => (r.id === id ? { ...r, ...data } : r)) : [...roles, { ...data, id: newId(), is_system: false }] }, `Saved role ${name}`);
}
export function deleteRole(id: string) {
  const { roles, users } = getDb();
  const role = roles.find((r) => r.id === id);
  if (!role || role.is_system) throw new Error("System roles cannot be deleted");
  if (users.some((u) => u.roles.includes(id))) throw new Error("Unassign this role from all users first");
  setDb({ roles: roles.filter((r) => r.id !== id) }, `Deleted role ${role.name}`);
}
