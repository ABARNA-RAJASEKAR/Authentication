import { getDb, setDb } from "@/lib/store";
import type { Override } from "@/types";
export function createPermission(key: string, description: string) {
  const { permissions, roles } = getDb();
  const clean = key.trim().toLowerCase();
  if (!/^[a-z_]+:[a-z_]+$/.test(clean)) throw new Error("Use the resource:action format");
  if (permissions.some((p) => p.key === clean)) throw new Error("Permission already exists");
  setDb({ permissions: [...permissions, { key: clean, description }], roles: roles.map((r) => (r.name === "SUPER_ADMIN" ? { ...r, permissions: [...r.permissions, clean] } : r)) }, `Created permission ${clean}`);
}
const update = (userId: string, fn: (list: Override[]) => Override[], log: string) =>
  setDb({ users: getDb().users.map((u) => (u.id === userId ? { ...u, overrides: fn(u.overrides) } : u)) }, log);
export function setOverride(userId: string, o: Override) {
  if (o.expires_at && Date.parse(o.expires_at) <= Date.now()) throw new Error("Expiry must be in the future");
  update(userId, (l) => [...l.filter((x) => x.key !== o.key), o], `${o.effect} override for ${o.key}`);
}
export const removeOverride = (userId: string, key: string) => update(userId, (l) => l.filter((x) => x.key !== key), `Removed override ${key}`);
