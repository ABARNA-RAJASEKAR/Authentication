"use client";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { TASK_STATUSES } from "@/lib/constants";

function Bars({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (
    <section className="card space-y-2"><h2 className="font-semibold">{title}</h2>
      {data.map(([label, n]) => <div key={label} className="text-sm"><div className="flex justify-between"><span>{label}</span><span>{n}</span></div><div className="h-2 rounded bg-stone-100"><div className="h-2 rounded bg-maroon-600" style={{ width: `${(n / max) * 100}%` }} /></div></div>)}
    </section>
  );
}
export default function DashboardPage() {
  const { db, permissions, isSuperAdmin } = useAuth();
  const seesTasks = permissions.includes("task:get");
  const stats: [string, number][] = [["Users", db.users.length], ["Roles", db.roles.length], ["Permissions", db.permissions.length], ["Tasks", db.tasks.length]];
  return (
    <>
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([l, n]) => <div key={l} className="card"><p className="text-sm text-gold-700">Total {l}</p><p className="text-2xl font-bold">{n}</p></div>)}</div>
      <div className="flex flex-wrap gap-2">
        {isSuperAdmin && <Link href="/users/create" className="btn">Add user</Link>}
        {isSuperAdmin && <Link href="/roles/create" className="btn-light">Add role</Link>}
        {seesTasks && permissions.includes("task:post") && <Link href="/tasks/create" className="btn-light">Add task</Link>}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {seesTasks && <Bars title="Task status" data={TASK_STATUSES.map((s) => [s, db.tasks.filter((t) => t.status === s).length])} />}
        {isSuperAdmin && <Bars title="Role distribution" data={db.roles.map((r) => [r.name, db.users.filter((u) => u.roles.includes(r.id)).length])} />}
        {isSuperAdmin && <section className="card text-sm"><h2 className="font-semibold">Recent users</h2>{db.users.slice(-5).reverse().map((u) => <p key={u.id}>{u.name} · {u.email}</p>)}</section>}
        {isSuperAdmin && <section className="card text-sm"><h2 className="font-semibold">Recent activity</h2>{db.activity.slice(0, 6).map((a, i) => <p key={i}>{new Date(a.at).toLocaleString()}: {a.text}</p>)}</section>}
      </div>
    </>
  );
}
