"use client";
import Link from "next/link";
import { useState } from "react";
import { DeleteButton, Table, useAction } from "@/components/common/ui";
import { useAuth } from "@/hooks/useAuth";
import { usePermissions } from "@/hooks/usePermissions";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants";
import { deleteTask } from "@/services/task.service";

export function TaskTable() {
  const { db } = useAuth();
  const { can } = usePermissions();
  const run = useAction();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const list = db.tasks.filter((t) => t.title.toLowerCase().includes(q.toLowerCase()) && (!status || t.status === status) && (!priority || t.priority === priority));
  return (
    <>
      <div className="grid gap-2 sm:grid-cols-3">
        <input className="input" placeholder="Search tasks" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{TASK_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Priority" className="input" value={priority} onChange={(e) => setPriority(e.target.value)}><option value="">All priorities</option>{TASK_PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
      </div>
      <Table head={["Title", "Status", "Priority", "Updated", ""]} rows={list.map((t) => [
        <Link key="n" href={`/tasks/${t.id}`} className="font-medium text-maroon-600">{t.title}</Link>,
        t.status,
        <span key="p" className={t.priority === "High" ? "font-semibold text-red-700" : "badge"}>{t.priority}</span>,
        new Date(t.updated_at).toLocaleDateString(),
        can("task:delete") && <DeleteButton key={t.id} title={`Delete ${t.title}?`} onConfirm={() => run(() => deleteTask(t.id), "Task deleted")} />,
      ])} />
    </>
  );
}
