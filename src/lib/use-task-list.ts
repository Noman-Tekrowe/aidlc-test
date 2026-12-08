import { useEffect, useState } from "react";
import { loadTasks, saveTasks } from "./browser-task-storage";
import { createTask, deleteTask, editTask, toggleTask } from "./task-list";
import type { Task, TaskFields } from "./task";

type StorageState = "loading" | "available" | "unsaved" | "unavailable" | "unreadable";
type TaskListState = { tasks: Task[]; storage: StorageState };

export function useTaskList() {
  const [state, setState] = useState<TaskListState>({ tasks: [], storage: "loading" });

  useEffect(() => {
    let active = true;
    // Wait until hydration finishes before reading browser-only data.
    queueMicrotask(() => {
      if (!active) return;
      const result = loadTasks();
      setState(
        result.ok
          ? { tasks: result.tasks, storage: "available" }
          : { tasks: [], storage: result.reason },
      );
    });
    return () => {
      active = false;
    };
  }, []);

  function changeTasks(tasks: Task[]) {
    if (state.storage === "loading") return;
    // A failed read leaves an unknown existing snapshot, so never replace it.
    const canSave = state.storage === "available" || state.storage === "unsaved";
    const storage = canSave ? (saveTasks(tasks) ? "available" : "unsaved") : state.storage;
    setState({ tasks, storage });
  }

  return {
    ...state,
    add: (fields: TaskFields) => changeTasks([createTask(fields), ...state.tasks]),
    edit: (id: string, fields: TaskFields) => changeTasks(editTask(state.tasks, id, fields)),
    toggle: (id: string) => changeTasks(toggleTask(state.tasks, id)),
    remove: (id: string) => changeTasks(deleteTask(state.tasks, id)),
  };
}
