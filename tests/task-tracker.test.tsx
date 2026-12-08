// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TaskTracker } from "../src/components/task-tracker";
import { saveTasks, TASK_STORAGE_KEY } from "../src/lib/browser-task-storage";
import type { Task } from "../src/lib/task";

const activeTask: Task = { id: "active", title: "Write notes", dueDate: null, done: false };
const doneTask: Task = { id: "done", title: "Read book", dueDate: "2024-02-29", done: true };

async function openTracker() {
  const view = render(<TaskTracker />);
  await waitFor(() => {
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Add task" }).disabled).toBe(false);
  });
  return view;
}

function addTask(title: string, date = "") {
  const form = within(screen.getByRole("form", { name: "Add task" }));
  fireEvent.change(form.getByLabelText("Task title"), { target: { value: title } });
  if (date) fireEvent.change(form.getByLabelText(/due date/i), { target: { value: date } });
  fireEvent.click(form.getByRole("button", { name: "Add task" }));
}

function selectFilter(name: "All" | "Active" | "Done") {
  fireEvent.click(screen.getByRole("button", { name }));
}

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("task tracker", () => {
  it("adds tasks with or without a due date and restores them on reload", async () => {
    const view = await openTracker();
    expect(screen.getByText("No tasks yet.")).toBeTruthy();
    addTask("Buy bread");
    addTask("Return book", "2024-02-29");
    view.unmount();

    await openTracker();

    expect(screen.getByText("Buy bread")).toBeTruthy();
    expect(screen.getByText("Feb 29, 2024").getAttribute("datetime")).toBe("2024-02-29");
    expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "Mark Return book done" }).checked).toBe(false);
  });

  it("shows title validation and preserves an empty list", async () => {
    await openTracker();
    addTask("   ");
    expect(screen.getByRole("alert").textContent).toBe("Enter a task title.");
    expect(screen.getByText("No tasks yet.")).toBeTruthy();
    expect(localStorage.getItem(TASK_STORAGE_KEY)).toBeNull();
  });

  it("moves the completed task between filters and restores its status on reload", async () => {
    saveTasks([activeTask, doneTask]);
    const view = await openTracker();
    selectFilter("Active");
    expect(screen.queryByText(doneTask.title)).toBeNull();
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Write notes done" }));
    expect(screen.getByText("No active tasks.")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Active" }));
    selectFilter("Done");
    expect(screen.getByText(activeTask.title)).toBeTruthy();
    selectFilter("All");
    expect(screen.getAllByTestId("task-row")).toHaveLength(2);
    view.unmount();

    await openTracker();
    expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "Mark Write notes active" }).checked).toBe(true);
  });

  it("clears a task's due date inline and keeps it Done", async () => {
    saveTasks([doneTask]);
    await openTracker();
    selectFilter("Done");
    fireEvent.click(screen.getByRole("button", { name: "Edit Read book" }));
    const form = within(screen.getByRole("form", { name: "Edit task" }));
    expect(document.activeElement).toBe(form.getByLabelText("Task title"));
    fireEvent.change(form.getByLabelText("Task title"), { target: { value: "Read another book" } });
    fireEvent.change(form.getByLabelText(/due date/i), { target: { value: "" } });
    fireEvent.click(form.getByRole("button", { name: "Save" }));

    const editButton = screen.getByRole("button", { name: "Edit Read another book" });
    expect(document.activeElement).toBe(editButton);
    expect(screen.queryByText("Feb 29, 2024")).toBeNull();
    expect(screen.getByRole("button", { name: "Done" }).getAttribute("aria-pressed")).toBe("true");
    expect(JSON.parse(localStorage.getItem(TASK_STORAGE_KEY) ?? "").tasks).toEqual([
      { ...doneTask, title: "Read another book", dueDate: null },
    ]);
  });

  it("keeps a draft open after invalid input and discards it on cancel", async () => {
    saveTasks([activeTask]);
    await openTracker();
    fireEvent.click(screen.getByRole("button", { name: "Edit Write notes" }));
    const form = within(screen.getByRole("form", { name: "Edit task" }));
    fireEvent.change(form.getByLabelText("Task title"), { target: { value: "" } });
    fireEvent.click(form.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert").textContent).toBe("Enter a task title.");
    fireEvent.click(form.getByRole("button", { name: "Cancel" }));
    expect(screen.getByText(activeTask.title)).toBeTruthy();
    expect(screen.queryByRole("form", { name: "Edit task" })).toBeNull();
  });

  it("removes only a confirmed task and persists the deletion", async () => {
    saveTasks([activeTask, doneTask]);
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    const view = await openTracker();
    const deleteButton = screen.getByRole("button", { name: "Delete Write notes" });
    fireEvent.click(deleteButton);
    expect(screen.getByText(activeTask.title)).toBeTruthy();
    fireEvent.click(deleteButton);
    expect(confirm).toHaveBeenCalledTimes(2);
    expect(screen.queryByText(activeTask.title)).toBeNull();
    view.unmount();

    await openTracker();
    expect(screen.queryByText(activeTask.title)).toBeNull();
    expect(screen.getByText(doneTask.title)).toBeTruthy();
  });

  it("retains the original unreadable data after a session-only change", async () => {
    localStorage.setItem(TASK_STORAGE_KEY, "{incomplete");
    await openTracker();
    expect(screen.getByRole("alert").textContent).toContain("Saved tasks could not be read.");
    addTask("Buy bread");
    expect(screen.getByText("Buy bread")).toBeTruthy();
    expect(localStorage.getItem(TASK_STORAGE_KEY)).toBe("{incomplete");
  });

  it("keeps an edit visible after a write fails and retries the full list on the next edit", async () => {
    saveTasks([activeTask]);
    await openTracker();
    const write = vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new Error("Quota exceeded");
    });
    fireEvent.click(screen.getByRole("button", { name: "Edit Write notes" }));
    const form = within(screen.getByRole("form", { name: "Edit task" }));
    fireEvent.change(form.getByLabelText("Task title"), { target: { value: "Finish notes" } });
    fireEvent.click(form.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert").textContent).toContain("latest changes could not be saved");
    expect(screen.getByText("Finish notes")).toBeTruthy();
    write.mockRestore();

    addTask("Buy bread");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(JSON.parse(localStorage.getItem(TASK_STORAGE_KEY) ?? "").tasks).toEqual([
      expect.objectContaining({ title: "Buy bread" }),
      { ...activeTask, title: "Finish notes" },
    ]);
  });
});
