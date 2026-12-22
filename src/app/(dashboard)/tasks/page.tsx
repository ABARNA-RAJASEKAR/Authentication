"use client";
import Link from "next/link";
import { TaskTable } from "@/components/tasks/TaskTable";
import { usePermissions } from "@/hooks/usePermissions";
export default function TasksPage() {
  const { can } = usePermissions();
  return <><div className="flex justify-between"><h1 className="text-xl font-semibold">Tasks</h1>{can("task:post") && <Link href="/tasks/create" className="btn">Create task</Link>}</div><TaskTable /></>;
}
