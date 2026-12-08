import { isTask, type Task } from "./task";

export const TASK_STORAGE_KEY = "personal-task-tracker:tasks";
const SNAPSHOT_VERSION = 1;

type StorageAccess = () => Pick<Storage, "getItem" | "setItem">;

type LoadResult =
  | { ok: true; tasks: Task[] }
  | { ok: false; reason: "unavailable" | "unreadable" };

const browserStorage: StorageAccess = () => window.localStorage;

export function loadTasks(getStorage = browserStorage): LoadResult {
  let contents: string | null;
  try {
    contents = getStorage().getItem(TASK_STORAGE_KEY);
  } catch {
    return { ok: false, reason: "unavailable" };
  }

  if (contents === null) return { ok: true, tasks: [] };

  try {
    const snapshot = JSON.parse(contents);
    if (
      snapshot?.version === SNAPSHOT_VERSION &&
      Array.isArray(snapshot.tasks) &&
      snapshot.tasks.every(isTask) &&
      new Set(snapshot.tasks.map((task: Task) => task.id)).size === snapshot.tasks.length
    ) {
      return { ok: true, tasks: snapshot.tasks };
    }
  } catch {
    return { ok: false, reason: "unreadable" };
  }
  return { ok: false, reason: "unreadable" };
}

export function saveTasks(tasks: readonly Task[], getStorage = browserStorage): boolean {
  try {
    const snapshot = { version: SNAPSHOT_VERSION, tasks };
    getStorage().setItem(TASK_STORAGE_KEY, JSON.stringify(snapshot));
    return true;
  } catch {
    return false;
  }
}
