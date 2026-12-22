"use client";
import { CheckSquare, ChevronDown, KeyRound, LayoutDashboard, Menu, PanelLeftClose, PanelLeftOpen, Search, Shield, Users, Bell, LogOut, UserCircle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { APP_NAME } from "@/lib/constants";
import { saveSession } from "@/lib/store";
import { logout } from "@/services/auth.service";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { db, user, permissions, isSuperAdmin } = useAuth();
  const path = usePathname(); const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false); const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false); const [notificationsOpen, setNotificationsOpen] = useState(false); const [query, setQuery] = useState("");
  useEffect(() => { if (!user) router.replace("/login"); }, [user, router]);
  if (!user) return null;
  const links = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, show: true },
    { href: "/users", label: "Users", icon: Users, show: isSuperAdmin },
    { href: "/roles", label: "Roles", icon: Shield, show: isSuperAdmin },
    { href: "/permissions", label: "Permissions", icon: KeyRound, show: isSuperAdmin },
    { href: "/tasks", label: "Tasks", icon: CheckSquare, show: permissions.includes("task:get") },
  ];
  const section = links.find((l) => path.startsWith(l.href));
  const allowed = !!section?.show && (path !== "/tasks/create" || permissions.includes("task:post"));
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase(); if (!q) return [];
    return [...db.users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(q)).map((u) => ({ label: u.name, href: `/users/${u.id}`, type: "User" })), ...db.tasks.filter((t) => t.title.toLowerCase().includes(q)).map((t) => ({ label: t.title, href: `/tasks/${t.id}`, type: "Task" }))].slice(0, 6);
  }, [db.users, db.tasks, query]);
  const sidebar = <aside className={`${mobileOpen ? "block" : "hidden"} ${collapsed ? "md:w-[76px]" : "md:w-60"} shrink-0 border-r border-stone-200 bg-white p-4 md:block transition-[width] duration-200`}>
    <div className="mb-8 flex items-center justify-between"><Link href="/dashboard" className="flex items-center gap-2 font-bold text-maroon-700"><span className="grid size-9 place-items-center rounded-xl bg-maroon-50 text-maroon-700">A</span>{!collapsed && <span>{APP_NAME}</span>}</Link><button className="hidden rounded-lg p-2 text-stone-500 hover:bg-stone-100 md:block" aria-label="Collapse sidebar" onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button></div>
    <p className={`${collapsed ? "md:hidden" : ""} mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-stone-400`}>Workspace</p>
    <nav className="space-y-1">{links.filter((l) => l.show).map(({ href, label, icon: Icon }) => <Link title={collapsed ? label : undefined} key={href} href={href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${path.startsWith(href) ? "bg-maroon-50 font-semibold text-maroon-700" : "text-stone-600 hover:bg-stone-50"}`}><Icon size={19}/><span className={collapsed ? "md:hidden" : ""}>{label}</span></Link>)}</nav>
    {!collapsed && <div className="mt-10 rounded-2xl bg-gradient-to-br from-maroon-50 to-gold-100/60 p-4"><p className="text-sm font-semibold text-maroon-800">Access control</p><p className="mt-1 text-xs leading-5 text-stone-600">Manage people, roles and permissions from one workspace.</p></div>}
  </aside>;
  return <div className="min-h-screen md:flex">{sidebar}<div className="min-w-0 flex-1">
    <header className="sticky top-0 z-30 flex min-h-[68px] items-center gap-3 border-b border-stone-200/80 bg-white/90 px-4 backdrop-blur-xl md:px-6">
      <button className="rounded-lg p-2 hover:bg-stone-100 md:hidden" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}><Menu/></button>
      <div className="mr-auto hidden text-sm text-stone-500 sm:block">Workspace <span className="mx-2 text-stone-300">/</span><span className="font-semibold text-stone-800">{section?.label ?? "Page"}</span></div>
      <div className="relative hidden w-56 lg:block"><Search className="absolute left-3 top-2.5 text-stone-400" size={16}/><input className="input pl-9" placeholder="Search users and tasks…" value={query} onChange={(e) => setQuery(e.target.value)}/>{query && <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-xl border border-stone-200 bg-white p-1 shadow-xl">{matches.length ? matches.map((m) => <button key={m.href} onClick={() => { router.push(m.href); setQuery(""); }} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-stone-50"><span>{m.label}</span><span className="text-xs text-stone-400">{m.type}</span></button>) : <p className="p-3 text-xs text-stone-500">No matching results</p>}</div>}</div>
      <div className="relative"><button className="relative rounded-xl p-2 text-stone-500 hover:bg-stone-100" aria-label="Notifications" onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false); }}><Bell size={19}/>{db.activity.length > 0 && <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-gold-500 ring-2 ring-white"/>}</button>{notificationsOpen && <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-stone-200 bg-white p-3 shadow-xl"><p className="px-2 pb-2 text-sm font-semibold">Recent activity</p>{db.activity.slice(0, 5).map((a, i) => <div key={i} className="border-t border-stone-100 px-2 py-2"><p className="text-sm">{a.text}</p><p className="mt-1 text-xs text-stone-400">{new Date(a.at).toLocaleString()}</p></div>)}</div>}</div>
      <select aria-label="Switch demo account" className="input max-w-40" value={user.id} onChange={(e) => saveSession(e.target.value)}>{db.users.filter((u) => u.status === "Active").map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
      <div className="relative"><button className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-stone-50" onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false); }}><span className="grid size-8 place-items-center rounded-full bg-maroon-50 text-maroon-700"><UserCircle size={19}/></span><span className="hidden max-w-28 text-left sm:block"><span className="block truncate text-xs font-semibold">{user.name}</span><span className="block text-[10px] text-stone-400">{user.roles.join(", ")}</span></span><ChevronDown size={14}/></button>{profileOpen && <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-stone-200 bg-white p-2 shadow-xl"><p className="truncate px-3 py-2 text-xs text-stone-500">{user.email}</p><button onClick={() => { logout(); router.replace("/login"); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-700 hover:bg-red-50"><LogOut size={16}/> Sign out</button></div>}</div>
    </header><main className="mx-auto max-w-[1440px] space-y-5 p-4 md:p-7">{allowed ? children : <div className="card"><p className="font-semibold">Access restricted</p><p className="mt-1 text-sm text-stone-500">Your current demo account does not have permission to view this page.</p></div>}</main>
  </div></div>;
}
