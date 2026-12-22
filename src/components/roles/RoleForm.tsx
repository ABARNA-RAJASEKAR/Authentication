"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { SUPER_ADMIN } from "@/lib/constants";
import { saveRole } from "@/services/role.service";
import type { Role } from "@/types";

export function RoleForm({ role }: { role?: Role }) {
  const { db } = useAuth(); const run = useAction(); const router = useRouter();
  const [selected, setSelected] = useState<string[]>(role?.permissions ?? []);
  const resources = [...new Set(db.permissions.map((p) => p.key.split(":")[0]))];
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    if (run(() => saveRole({ name: String(f.get("name")), description: String(f.get("description")), permissions: selected }, role?.id), "Role saved")) router.push("/roles");
  }
  return <form onSubmit={submit} className="card space-y-4"><fieldset disabled={role?.name === SUPER_ADMIN} className="space-y-4">
    <Field label="Role name"><input name="name" required maxLength={50} readOnly={role?.is_system} defaultValue={role?.name} placeholder="e.g. CONTENT_MANAGER" className="input" /></Field>
    <Field label="Description"><textarea name="description" defaultValue={role?.description} className="input" /></Field>
    <h2 className="font-semibold">Default permissions for this role</h2>
    {resources.map((res) => {
      const group = db.permissions.filter((p) => p.key.startsWith(`${res}:`));
      const allSelected = group.length > 0 && group.every((p) => selected.includes(p.key));
      return <section key={res} className="space-y-2 rounded-xl border border-stone-200 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold capitalize">{res}</p><button type="button" className="text-xs font-medium text-maroon-700" onClick={() => setSelected((old) => allSelected ? old.filter((key) => !group.some((p) => p.key === key)) : [...new Set([...old, ...group.map((p) => p.key)])])}>{allSelected ? "Clear group" : "Select group"}</button></div>
        <div className="grid gap-2 sm:grid-cols-2">{group.map((p) => <label key={p.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={selected.includes(p.key)} onChange={(e) => setSelected((old) => e.target.checked ? [...old, p.key] : old.filter((x) => x !== p.key))} />{p.key}<span className="text-xs text-stone-500">{p.description}</span></label>)}</div>
      </section>;
    })}
    <p className="text-xs text-stone-500">{selected.length} permission(s) selected</p>
    {!selected.length && <p className="text-xs text-amber-700">Select at least one permission.</p>}
    <button className="btn" disabled={!selected.length}>Save role</button>
  </fieldset></form>;
}
