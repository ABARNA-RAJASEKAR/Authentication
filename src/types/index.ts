import type { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants";
export type Override = { key: string; effect: "GRANT" | "DENY"; expires_at: string | null };
export type User = { id: string; name: string; email: string; password: string; status: "Active" | "Inactive"; roles: string[]; overrides: Override[] };
export type Role = { id: string; name: string; description: string; is_system: boolean; permissions: string[] };
export type Permission = { key: string; description: string };
export type Task = { id: string; title: string; description: string; status: (typeof TASK_STATUSES)[number]; priority: (typeof TASK_PRIORITIES)[number]; created_at: string; updated_at: string };
export type Db = { users: User[]; roles: Role[]; permissions: Permission[]; tasks: Task[]; activity: { at: string; text: string }[]; sessionId: string | null };
