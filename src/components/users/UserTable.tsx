"use client";
import Link from "next/link";
import { useState } from "react";
import { DeleteButton, Table, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { deleteUser } from "@/services/user.service";

export function UserTable() {
  const { db } = useAuth();
  const run = useAction();
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const list = db.users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()) && (!role || u.roles.includes(role)) && (!status || u.status === status));
  return (
    <>
      <div className="grid gap-2 sm:grid-cols-3">
        <input className="input" placeholder="Search users" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Role" className="input" value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option>{db.roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
        <select aria-label="Status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option>Active</option><option>Inactive</option></select>
      </div>
      <Table head={["Name", "Email", "Roles", "Status", "Actions"]} rows={list.map((u) => [
        <Link key="n" href={`/users/${u.id}`} className="font-medium text-maroon-600">{u.name}</Link>, u.email,
        db.roles.filter((r) => u.roles.includes(r.id)).map((r) => <span key={r.id} className="badge mr-1">{r.name}</span>),
        u.status,
        <DeleteButton key={u.id} title={`Delete ${u.name}?`} needsReason onConfirm={(reason) => run(() => deleteUser(u.id, reason), "User deleted")} />,
      ])} />
    </>
  );
}
