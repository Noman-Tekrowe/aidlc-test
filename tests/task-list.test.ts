import { describe, expect, it } from "vitest";
import { createTask, deleteTask, editTask, filterTasks, toggleTask } from "../src/lib/task-list";
import { validateTaskFields, type Task } from "../src/lib/task";

const active: Task = { id: "active", title: "Write", dueDate: null, done: false };
const done: Task = { id: "done", title: "Read", dueDate: "2024-02-29", done: true };

describe("task list", () => {
  it("creates active tasks with unique IDs and no required date", () => {
    const fields = { title: "Write", dueDate: null };
    const first = createTask(fields);
    const second = createTask(fields);
    expect(first).toMatchObject({ ...fields, done: false });
    expect(first.id).not.toBe(second.id);
  });

  it("trims valid titles and rejects whitespace-only titles", () => {
    expect(validateTaskFields("  Draft notes ", "")).toEqual({
      ok: true,
      fields: { title: "Draft notes", dueDate: null },
    });
    expect(validateTaskFields("   ", "")).toMatchObject({ ok: false, field: "title" });
  });

  it("preserves calendar dates and rejects invalid calendar days", () => {
    expect(validateTaskFields("Read", "2024-02-29")).toMatchObject({
      ok: true,
      fields: { dueDate: "2024-02-29" },
    });
    expect(validateTaskFields("Read", "2025-02-29")).toMatchObject({ ok: false, field: "dueDate" });
  });

  it("edits a completed task and can clear its date without changing the status", () => {
    expect(editTask([active, done], done.id, { title: "Read notes", dueDate: null })).toEqual([
      active,
      { ...done, title: "Read notes", dueDate: null },
    ]);
  });

  it("marks only the selected task done and permits reopening it", () => {
    const tasks = toggleTask([active, done], active.id);
    expect(tasks).toEqual([{ ...active, done: true }, done]);
    expect(toggleTask(tasks, active.id)).toEqual([active, done]);
  });

  it("deletes only the specified task", () => {
    expect(deleteTask([active, done], done.id)).toEqual([active]);
  });

  it("derives All, Active and Done without altering the input", () => {
    const tasks = [active, done];
    expect(filterTasks(tasks, "Active")).toEqual([active]);
    expect(filterTasks(tasks, "Done")).toEqual([done]);
    expect(filterTasks(tasks, "All")).toEqual([active, done]);
  });
});
