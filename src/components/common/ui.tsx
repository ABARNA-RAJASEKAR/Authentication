"use client";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
export function useAction() {
  const { notify } = useAuth();
  return (fn: () => void, success: string) => {
    try { fn(); notify(success); return true; }
    catch (e) { notify((e as Error).message); return false; }
  };
}
export const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block space-y-1 text-sm font-medium"><span>{label}</span>{children}</label>
);
export function Checks({ name, options, selected }: { name: string; options: string[][]; selected: string[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {options.map(([value, label]) => <label key={value} className="flex gap-2 text-sm"><input type="checkbox" name={name} value={value} defaultChecked={selected.includes(value)} />{label}</label>)}
    </div>
  );
}
export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  if (!rows.length) return <p className="card text-center text-sm text-stone-500">Nothing to show.</p>;
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr>{head.map((h) => <th key={h} className="p-2 text-stone-500">{h}</th>)}</tr></thead>
        <tbody>{rows.map((cells, i) => <tr key={i} className="border-t border-stone-100">{cells.map((c, j) => <td key={j} className="p-2">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
export function DeleteButton({ title, needsReason, onConfirm }: { title: string; needsReason?: boolean; onConfirm: (reason: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <>
      <button className="cursor-pointer text-sm text-red-700" onClick={() => setOpen(true)}>Delete</button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 p-4">
          <div className="card w-full max-w-sm space-y-3">
            <h2 className="font-semibold">{title}</h2>
            <p className="text-sm text-stone-500">This cannot be undone.</p>
            {needsReason && <textarea className="input" maxLength={500} placeholder="Reason (required)" value={reason} onChange={(e) => setReason(e.target.value)} />}
            <div className="flex justify-end gap-2">
              <button className="btn-light" onClick={() => setOpen(false)}>Cancel</button>
              <button className="btn" disabled={needsReason && !reason.trim()} onClick={() => { if (onConfirm(reason)) setOpen(false); }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
