import type { Task, TaskFields } from "./task";

export const TASK_FILTERS = ["All", "Active", "Done"] as const;
export type TaskFilter = (typeof TASK_FILTERS)[number];

export function createTask(fields: TaskFields): Task {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return {
    id: Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(""),
    ...fields,
    done: false,
  };
}

export function editTask(tasks: readonly Task[], id: string, fields: TaskFields): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, ...fields } : task));
}

export function toggleTask(tasks: readonly Task[], id: string): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

export function deleteTask(tasks: readonly Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks: readonly Task[], filter: TaskFilter): readonly Task[] {
  if (filter === "All") return tasks;
  return tasks.filter((task) => task.done === (filter === "Done"));
}
