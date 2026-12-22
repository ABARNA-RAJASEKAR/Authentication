"use client";
import { Table, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { isExpired } from "@/lib/permissions";
import { createPermission } from "@/services/permission.service";

export default function PermissionsPage() {
  const { db } = useAuth();
  const run = useAction();
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (run(() => createPermission(String(f.get("key")), String(f.get("description"))), "Permission created")) form.reset();
  }
  return (
    <>
      <h1 className="text-xl font-semibold">Permissions</h1>
      <form onSubmit={submit} className="card grid gap-2 sm:grid-cols-3">
        <input name="key" required placeholder="resource:action" className="input" />
        <input name="description" placeholder="Description" className="input" />
        <button className="btn">Create permission</button>
      </form>
      <Table head={["Resource", "Action", "Key", "Roles"]} rows={[...db.permissions].sort((a, b) => a.key.localeCompare(b.key)).map((p) => [
        ...p.key.split(":"), p.key,
        db.roles.filter((r) => r.permissions.includes(p.key)).map((r) => <span key={r.id} className="badge mr-1">{r.name}</span>),
      ])} />
      <h2 className="font-semibold">User overrides (edit them on the user’s page)</h2>
      <Table head={["User", "Key", "Effect", "Expires"]} rows={db.users.flatMap((u) => u.overrides.map((o) => [
        u.name, o.key,
        <span key="e" className={o.effect === "DENY" ? "text-red-700" : "text-green-700"}>{o.effect}</span>,
        o.expires_at ? `${new Date(o.expires_at).toLocaleString()}${isExpired(o) ? " (expired)" : ""}` : "Never",
      ]))} />
    </>
  );
}
