import type { Override, Role, User } from "@/types";
// Same rule as the backend middleware: expired when expires_at <= now
export const isExpired = (o: Override, now = Date.now()) => !!o.expires_at && Date.parse(o.expires_at) <= now;
export function effectivePermissions(user: User, roles: Role[], now = Date.now()): string[] {
  const result = new Set(roles.filter((r) => user.roles.includes(r.id)).flatMap((r) => r.permissions));
  for (const o of user.overrides) {
    if (isExpired(o, now)) continue;
    if (o.effect === "DENY") result.delete(o.key);
    else result.add(o.key);
  }
  return [...result];
}
