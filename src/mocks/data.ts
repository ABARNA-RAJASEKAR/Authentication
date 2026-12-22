import type { Db, Override, Role, Task, User } from "@/types";
const keys = ["get", "post", "put", "patch", "delete"].map((a) => `task:${a}`);
const role = (name: string, permissions: string[], is_system = false): Role => ({ id: name, name, permissions, is_system, description: `${name.replace("_", " ")} access` });
const inDays = (d: number) => new Date(Date.now() + d * 864e5).toISOString();
const user = (id: string, r: string, overrides: Override[] = []): User => ({ id, name: `${r.replace("_", " ")} Demo`, email: `${r.toLowerCase()}@demo.com`, password: "Password@123", status: "Active", roles: [r], overrides });
const task = (id: string, title: string, status: Task["status"], priority: Task["priority"]): Task => ({ id, title, status, priority, description: `Details for: ${title}`, created_at: inDays(-7), updated_at: inDays(-1) });

export const seed = (): Db => ({
  roles: [role("SUPER_ADMIN", keys, true), role("ADMIN", keys, true), role("EMPLOYEE", ["task:get"], true), role("DESIGNER", ["task:get", "task:patch"]), role("TESTER", ["task:get", "task:post", "task:patch"])],
  users: [
    user("1", "SUPER_ADMIN"), user("2", "ADMIN"),
    user("3", "EMPLOYEE", [{ key: "task:post", effect: "GRANT", expires_at: inDays(-1) }]),
    user("4", "DESIGNER", [{ key: "task:post", effect: "GRANT", expires_at: inDays(7) }]),
    user("5", "TESTER", [{ key: "task:post", effect: "DENY", expires_at: null }]),
  ],
  permissions: keys.map((key) => ({ key, description: `Allows ${key.split(":")[1]} on tasks` })),
  tasks: [task("1", "Design login screen", "Completed", "High"), task("2", "Write API test cases", "In Progress", "Medium"), task("3", "Prepare release notes", "Pending", "Low"), task("4", "Review role matrix", "Pending", "High")],
  activity: [{ at: inDays(-1), text: "Demo data loaded" }],
  sessionId: null,
});
