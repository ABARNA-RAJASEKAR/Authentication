"use client";
import Link from "next/link";
import { DeleteButton, Table, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { deleteRole } from "@/services/role.service";

export function RoleTable() {
  const { db } = useAuth();
  const run = useAction();
  return <Table head={["Role", "Description", "Permissions", "Type", ""]} rows={db.roles.map((r) => [
    <Link key="n" href={`/roles/${r.id}`} className="font-medium text-maroon-600">{r.name}</Link>,
    r.description, r.permissions.length, <span key="t" className="badge">{r.is_system ? "System" : "Custom"}</span>,
    r.is_system ? "Protected" : <DeleteButton key={r.id} title={`Delete ${r.name}?`} onConfirm={() => run(() => deleteRole(r.id), "Role deleted")} />,
  ])} />;
}
