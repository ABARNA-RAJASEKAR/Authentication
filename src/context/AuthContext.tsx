"use client";
import { createContext, useState, useSyncExternalStore } from "react";
import { SUPER_ADMIN } from "@/lib/constants";
import { effectivePermissions } from "@/lib/permissions";
import { getDb, subscribe } from "@/lib/store";
import type { Db, User } from "@/types";
type Auth = { db: Db; user: User | null; permissions: string[]; isSuperAdmin: boolean; notify: (m: string) => void };
export const AuthContext = createContext<Auth | null>(null);
export function Providers({ children }: { children: React.ReactNode }) {
  const db = useSyncExternalStore(subscribe, getDb, () => null);
  const [toast, setToast] = useState("");
  if (!db) return <p className="p-10 text-center text-stone-500">Loading…</p>;
  const user = db.users.find((u) => u.id === db.sessionId) ?? null;
  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(""), 3000); };
  const isSuperAdmin = !!user && db.roles.some((r) => r.name === SUPER_ADMIN && user.roles.includes(r.id));
  return (
    <AuthContext.Provider value={{ db, user, permissions: user ? effectivePermissions(user, db.roles) : [], isSuperAdmin, notify }}>
      {children}
      {toast && <div role="status" className="fixed right-4 bottom-4 z-50 rounded-lg bg-stone-900 px-4 py-3 text-sm text-white shadow-lg">{toast}</div>}
    </AuthContext.Provider>
  );
}
