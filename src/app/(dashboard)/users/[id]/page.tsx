"use client";
import { useParams } from "next/navigation";
import { Table, useAction } from "@/components/common/ui";
import { UserForm } from "@/components/users/UserForm";
import { useAuth } from "@/hooks/useAuth";
import { effectivePermissions, isExpired } from "@/lib/permissions";
import { removeOverride, setOverride } from "@/services/permission.service";
import type { Override } from "@/types";

export default function UserPage() {
  const { id } = useParams<{ id: string }>();
  const { db } = useAuth();
  const run = useAction();
  const user = db.users.find((u) => u.id === id);
  if (!user) return <p className="card">User not found.</p>;
  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("expires"));
    run(() => setOverride(id, { key: String(f.get("key")), effect: f.get("effect") as Override["effect"], expires_at: date ? new Date(date).toISOString() : null }), "Override saved");
  }
  return (
    <>
      <h1 className="text-xl font-semibold">{user.name}</h1>
      <UserForm key={user.id} user={user} />
      <section className="card text-sm"><h2 className="mb-2 font-semibold">Effective permissions</h2>{effectivePermissions(user, db.roles).map((k) => <span key={k} className="badge mr-1">{k}</span>)}</section>
      <h2 className="font-semibold">User overrides</h2>
      <form onSubmit={add} className="card grid gap-2 sm:grid-cols-4">
        <select name="key" aria-label="Permission" className="input">{db.permissions.map((p) => <option key={p.key}>{p.key}</option>)}</select>
        <select name="effect" aria-label="Effect" className="input"><option>GRANT</option><option>DENY</option></select>
        <input name="expires" type="datetime-local" aria-label="Expires (optional)" className="input" />
        <button className="btn">Set override</button>
      </form>
      <Table head={["Permission", "Effect", "Expires", ""]} rows={user.overrides.map((o) => [
        o.key,
        <span key="e" className={o.effect === "DENY" ? "text-red-700" : "text-green-700"}>{o.effect}</span>,
        o.expires_at ? `${new Date(o.expires_at).toLocaleString()}${isExpired(o) ? " (expired)" : ""}` : "Never",
        <button key="r" className="text-red-700" onClick={() => run(() => removeOverride(id, o.key), "Override removed")}>Remove</button>,
      ])} />
    </>
  );
}
