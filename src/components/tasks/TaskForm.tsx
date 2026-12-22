"use client";
import { useRouter } from "next/navigation";
import { Field, useAction } from "@/components/common/ui";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants";
import { saveTask } from "@/services/task.service";
import type { Task } from "@/types";

export function TaskForm({ task, readOnly }: { task?: Task; readOnly?: boolean }) {
  const run = useAction();
  const router = useRouter();
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input = { title: String(f.get("title")), description: String(f.get("description")), status: f.get("status") as Task["status"], priority: f.get("priority") as Task["priority"] };
    if (run(() => saveTask(input, task?.id), "Task saved")) router.push("/tasks");
  }
  return (
    <form onSubmit={submit} className="card">
      <fieldset disabled={readOnly} className="space-y-4">
        <Field label="Title"><input name="title" required maxLength={150} defaultValue={task?.title} className="input" /></Field>
        <Field label="Description"><textarea name="description" defaultValue={task?.description} className="input" /></Field>
        <Field label="Status"><select name="status" defaultValue={task?.status} className="input">{TASK_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Priority (frontend only)"><select name="priority" defaultValue={task?.priority} className="input">{TASK_PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select></Field>
        {!readOnly && <button className="btn">Save task</button>}
      </fieldset>
    </form>
  );
}
