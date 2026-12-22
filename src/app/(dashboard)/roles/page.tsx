import Link from "next/link";
import { RoleTable } from "@/components/roles/RoleTable";
export default function RolesPage() {
  return <><div className="flex justify-between"><h1 className="text-xl font-semibold">Roles</h1><Link href="/roles/create" className="btn">Add role</Link></div><RoleTable /></>;
}
