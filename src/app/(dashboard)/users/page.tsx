import Link from "next/link";
import { UserTable } from "@/components/users/UserTable";
export default function UsersPage() {
  return <><div className="flex justify-between"><h1 className="text-xl font-semibold">Users</h1><Link href="/users/create" className="btn">Add user</Link></div><UserTable /></>;
}
