import { seed } from "@/mocks/data";
import type { Db } from "@/types";
const KEY = "accesshub-session";
let db: Db | null = null;
const listeners = new Set<() => void>();
export function getDb(): Db {
  if (!db) db = { ...seed(), sessionId: localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY) };
  return db;
}
export const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
export function setDb(patch: Partial<Db>, log?: string) {
  const current = getDb();
  db = { ...current, ...patch, activity: log ? [{ at: new Date().toISOString(), text: log }, ...current.activity] : current.activity };
  listeners.forEach((fn) => fn());
}
export function saveSession(id: string | null, remember = true) {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
  if (id) (remember ? localStorage : sessionStorage).setItem(KEY, id);
  setDb({ sessionId: id });
}
export const newId = () => crypto.randomUUID();
