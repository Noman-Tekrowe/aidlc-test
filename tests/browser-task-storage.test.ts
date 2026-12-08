import { describe, expect, it, vi } from "vitest";
import { loadTasks, saveTasks, TASK_STORAGE_KEY } from "../src/lib/browser-task-storage";
import type { Task } from "../src/lib/task";

const task: Task = { id: "task-1", title: "Read a chapter", dueDate: "2026-02-18", done: true };

function fixture(contents: string | null) {
  const storage = {
    getItem: vi.fn(() => contents),
    setItem: vi.fn((key: string, value: string) => {
      if (key === TASK_STORAGE_KEY) contents = value;
    }),
  };
  return storage;
}

describe("browser task storage", () => {
  it("returns an empty list when no snapshot exists", () => {
    const storage = fixture(null);
    expect(loadTasks(() => storage)).toEqual({ ok: true, tasks: [] });
    expect(storage.getItem).toHaveBeenCalledWith(TASK_STORAGE_KEY);
  });

  it("restores a valid snapshot", () => {
    const storage = fixture(JSON.stringify({ version: 1, tasks: [task] }));
    expect(loadTasks(() => storage)).toEqual({ ok: true, tasks: [task] });
  });

  it("reports corrupt JSON and never writes during loading", () => {
    const storage = fixture("{corrupt");
    expect(loadTasks(() => storage)).toEqual({ ok: false, reason: "unreadable" });
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it("rejects an unsupported version", () => {
    const storage = fixture(JSON.stringify({ version: 2, tasks: [task] }));
    expect(loadTasks(() => storage)).toEqual({ ok: false, reason: "unreadable" });
  });

  it("rejects bad task dates and duplicate IDs", () => {
    const badDate = fixture(JSON.stringify({ version: 1, tasks: [{ ...task, dueDate: "2026-02-31" }] }));
    const duplicate = fixture(JSON.stringify({ version: 1, tasks: [task, task] }));
    expect(loadTasks(() => badDate)).toEqual({ ok: false, reason: "unreadable" });
    expect(loadTasks(() => duplicate)).toEqual({ ok: false, reason: "unreadable" });
  });

  it("reports storage access denied before reading", () => {
    const getStorage = () => {
      throw new Error("Storage is blocked");
    };
    expect(loadTasks(getStorage)).toEqual({ ok: false, reason: "unavailable" });
  });

  it("reports a failed write", () => {
    const storage = fixture(null);
    storage.setItem.mockImplementation(() => {
      throw new Error("Quota exceeded");
    });
    expect(saveTasks([task], () => storage)).toBe(false);
  });

  it("round trips a versioned snapshot and its completed date-only task", () => {
    const storage = fixture(null);
    expect(saveTasks([task], () => storage)).toBe(true);
    expect(loadTasks(() => storage)).toEqual({ ok: true, tasks: [task] });
  });
});
