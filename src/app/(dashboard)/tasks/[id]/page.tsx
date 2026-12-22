"use client";
import { useParams } from "next/navigation";
import { TaskForm } from "@/components/tasks/TaskForm";
import { useAuth } from "@/hooks/useAuth";
import { usePermissions } from "@/hooks/usePermissions";
export default function TaskPage() {
  const { id } = useParams<{ id: string }>();
  const { can } = usePermissions();
  const task = useAuth().db.tasks.find((t) => t.id === id);
  if (!task) return <p className="card">Task not found.</p>;
  return (
    <>
      <h1 className="text-xl font-semibold">{task.title}</h1>
      <p className="text-sm text-stone-500">Created {new Date(task.created_at).toLocaleString()} · Updated {new Date(task.updated_at).toLocaleString()}</p>
      <TaskForm key={task.id} task={task} readOnly={!can("task:patch") && !can("task:put")} />
    </>
  );
}
