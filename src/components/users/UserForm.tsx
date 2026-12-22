"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Checks, Field, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { SUPER_ADMIN } from "@/lib/constants";
import { saveUser } from "@/services/user.service";
import { saveRole } from "@/services/role.service";
import { getDb } from "@/lib/store";
import type { Override, User } from "@/types";

export function UserForm({ user }: { user?: User }) {
  const { db } = useAuth();
  const run = useAction();
  const router = useRouter();
  const isRoot = !!user?.roles.includes(SUPER_ADMIN);
  const [createRole, setCreateRole] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [rolePermissions, setRolePermissions] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<Override[]>(user?.overrides ?? []);
  const [selectedOverrideKeys, setSelectedOverrideKeys] = useState<string[]>([]);
  const [overrideEffect, setOverrideEffect] = useState<"GRANT" | "DENY">("GRANT");
  const [overrideExpiry, setOverrideExpiry] = useState("");

  function addOverrides() {
    if (!selectedOverrideKeys.length) {
      run(() => { throw new Error("Select one or more permissions first"); }, "");
      return;
    }
    const expiry = overrideExpiry ? new Date(overrideExpiry) : null;
    if (expiry && expiry.getTime() <= Date.now()) {
      run(() => { throw new Error("Expiry must be in the future"); }, "");
      return;
    }
    setOverrides((current) => {
      const additions = selectedOverrideKeys.map((key) => ({
        key,
        effect: overrideEffect,
        expires_at: expiry ? expiry.toISOString() : null,
      }));
      return [...current.filter((item) => !selectedOverrideKeys.includes(item.key)), ...additions];
    });
    setSelectedOverrideKeys([]);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    let roles = f.getAll("roles").map(String);
    if (isRoot) roles = [user!.roles[0]];
    if (createRole) {
      const name = roleName.trim().toUpperCase().replace(/\s+/g, "_");
      if (!name) { run(() => { throw new Error("Enter a role name"); }, ""); return; }
      if (!rolePermissions.length) { run(() => { throw new Error("Select at least one permission for the new role"); }, ""); return; }
      const created = run(() => saveRole({ name, description: roleDescription, permissions: rolePermissions }), "Role created");
      if (!created) return;
      const newRole = getDb().roles.find((r) => r.name === name);
      if (newRole) roles = [...roles.filter((id) => id !== newRole.id), newRole.id];
    }
    const input = {
      name: String(f.get("name")), email: String(f.get("email")),
      password: user?.password ?? String(f.get("password")),
      status: isRoot ? "Active" as const : f.get("status") as User["status"],
      roles, overrides,
    };
    if (run(() => saveUser(input, user?.id), "User saved")) router.push("/users");
  }

  return (
    <form onSubmit={submit} className="card space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name"><input name="name" required maxLength={100} defaultValue={user?.name} className="input" /></Field>
        <Field label="Email"><input name="email" type="email" required defaultValue={user?.email} className="input" /></Field>
        {!user && <Field label="Password"><input name="password" type="password" required minLength={8} className="input" /></Field>}
        <Field label="Status"><select name="status" disabled={isRoot} defaultValue={user?.status ?? "Active"} className="input"><option>Active</option><option>Inactive</option></select></Field>
      </div>

      <section className="space-y-3 border-t border-stone-100 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Assign roles</h2><button type="button" className="btn-light" onClick={() => setCreateRole((v) => !v)}>{createRole ? "Choose existing role" : "+ Create new role"}</button></div>
        {!createRole ? <Checks name="roles" selected={user?.roles ?? []} options={db.roles.filter((r) => r.name !== SUPER_ADMIN).map((r) => [r.id, r.name])} /> : <div className="space-y-3 rounded-xl border border-maroon-100 bg-maroon-50/40 p-4">
          <Field label="New role name"><input value={roleName} onChange={(e) => setRoleName(e.target.value)} required maxLength={50} placeholder="e.g. CONTENT_MANAGER" className="input" /></Field>
          <Field label="Description"><textarea value={roleDescription} onChange={(e) => setRoleDescription(e.target.value)} className="input" placeholder="What can this role do?" /></Field>
          <h3 className="text-sm font-semibold">Default role permissions</h3>
          <div className="grid gap-2 sm:grid-cols-2">{db.permissions.map((p) => <label key={p.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={rolePermissions.includes(p.key)} onChange={(e) => setRolePermissions((old) => e.target.checked ? [...old, p.key] : old.filter((x) => x !== p.key))} />{p.key}</label>)}</div>
        </div>}
      </section>

      <section className="space-y-3 border-t border-stone-100 pt-4">
        <h2 className="font-semibold">User-specific permission overrides</h2>
        <p className="text-xs text-stone-500">DENY overrides role permissions. GRANT adds a permission. Set no expiry for a permanent override.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Effect for selected permissions"><select className="input" value={overrideEffect} onChange={(e) => setOverrideEffect(e.target.value as "GRANT" | "DENY")}><option value="GRANT">GRANT</option><option value="DENY">DENY</option></select></Field>
          <Field label="Expires at (optional)"><input type="datetime-local" className="input" value={overrideExpiry} onChange={(e) => setOverrideExpiry(e.target.value)} /></Field>
        </div>
        <div className="rounded-xl border border-stone-200 p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">Select multiple permissions</h3>
            <button type="button" className="text-xs font-medium text-maroon-700" onClick={() => setSelectedOverrideKeys(selectedOverrideKeys.length === db.permissions.length ? [] : db.permissions.map((p) => p.key))}>
              {selectedOverrideKeys.length === db.permissions.length ? "Clear selection" : "Select all"}
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {db.permissions.map((p) => <label key={p.key} className="flex items-center gap-2 rounded-lg bg-stone-50 p-2 text-sm">
              <input type="checkbox" checked={selectedOverrideKeys.includes(p.key)} onChange={(e) => setSelectedOverrideKeys((old) => e.target.checked ? [...old, p.key] : old.filter((key) => key !== p.key))} />
              <span>{p.key}</span>
            </label>)}
          </div>
          <p className="text-xs text-stone-500">{selectedOverrideKeys.length} permission(s) selected</p>
        </div>
        <button type="button" className="btn-light" onClick={addOverrides}>Apply to selected permissions</button>
        {overrides.length > 0 && <div className="space-y-2">{overrides.map((item) => <div key={item.key} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 p-2 text-sm"><span>{item.key} · <strong className={item.effect === "DENY" ? "text-red-700" : "text-green-700"}>{item.effect}</strong> · {item.expires_at ? new Date(item.expires_at).toLocaleString() : "No expiry"}</span><button type="button" className="text-red-700" onClick={() => setOverrides((old) => old.filter((x) => x.key !== item.key))}>Remove</button></div>)}</div>}
      </section>
      <button className="btn">Save user</button>
    </form>
  );
}
