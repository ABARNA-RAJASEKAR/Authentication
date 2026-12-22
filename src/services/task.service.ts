import { getDb, newId, setDb } from "@/lib/store";
import type { Task } from "@/types";
export function saveTask(input: Pick<Task, "title" | "description" | "status" | "priority">, id?: string) {
  const { tasks } = getDb();
  const title = input.title.trim();
  if (!title || title.length > 150) throw new Error("Title must be 1 to 150 characters");
  const now = new Date().toISOString();
  const data = { ...input, title, updated_at: now };
  setDb({ tasks: id ? tasks.map((t) => (t.id === id ? { ...t, ...data } : t)) : [...tasks, { ...data, id: newId(), created_at: now }] }, `Saved task ${title}`);
}
export const deleteTask = (id: string) => setDb({ tasks: getDb().tasks.filter((t) => t.id !== id) }, "Deleted a task");
