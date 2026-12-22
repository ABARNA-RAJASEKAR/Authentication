"use client";
import { useParams } from "next/navigation";
import { RoleForm } from "@/components/roles/RoleForm";
import { useAuth } from "@/hooks/useAuth";
export default function RolePage() {
  const { id } = useParams<{ id: string }>();
  const role = useAuth().db.roles.find((r) => r.id === id);
  if (!role) return <p className="card">Role not found.</p>;
  return <><h1 className="text-xl font-semibold">{role.name} {role.is_system && <span className="badge">System</span>}</h1><RoleForm key={role.id} role={role} /></>;
}
