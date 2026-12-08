"use client";

import { useEffect, useRef, useState } from "react";
import { filterTasks, TASK_FILTERS, type TaskFilter } from "../lib/task-list";
import type { Task, TaskFields } from "../lib/task";
import { useTaskList } from "../lib/use-task-list";
import { TaskForm } from "./task-form";
import { TaskRow } from "./task-row";

const emptyMessage: Record<TaskFilter, string> = {
  All: "No tasks yet.",
  Active: "No active tasks.",
  Done: "No completed tasks yet.",
};

const storageMessage = {
  unreadable: "Saved tasks could not be read. New changes are available for this session only.",
  unavailable: "Browser storage is unavailable. Changes are available for this session only.",
  unsaved: "Your latest changes could not be saved. They may be lost when you reload.",
};

export function TaskTracker() {
  const { tasks, storage, add, edit, toggle, remove } = useTaskList();
  const [filter, setFilter] = useState<TaskFilter>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const pendingFocus = useRef<string | null>(null);
  const visibleTasks = filterTasks(tasks, filter);
  const doneCount = filterTasks(tasks, "Done").length;

  useEffect(() => {
    if (!pendingFocus.current) return;
    const control = document.getElementById(pendingFocus.current);
    (control ?? document.getElementById(`filter-${filter}`))?.focus();
    pendingFocus.current = null;
  }, [editingId, filter, tasks]);

  function selectFilter(nextFilter: TaskFilter) {
    if (editingId && !filterTasks(tasks, nextFilter).some((task) => task.id === editingId)) {
      setEditingId(null);
    }
    setFilter(nextFilter);
  }

  function closeEditor(id: string) {
    pendingFocus.current = `edit-${id}`;
    setEditingId(null);
  }

  function changeCompletion(task: Task) {
    if (filter !== "All") pendingFocus.current = `filter-${filter}`;
    toggle(task.id);
    setStatus(task.done ? "Task marked active." : "Task marked done.");
  }

  function confirmDelete(task: Task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    pendingFocus.current = `filter-${filter}`;
    remove(task.id);
    setStatus("Task deleted.");
  }

  function saveEdit(task: Task, fields: TaskFields) {
    edit(task.id, fields);
    closeEditor(task.id);
    setStatus("Task updated.");
  }

  const loading = storage === "loading";
  const warning = storage in storageMessage ? storageMessage[storage as keyof typeof storageMessage] : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-3 pt-5 pb-12 sm:px-8 sm:pt-12">
      <header className="flex flex-wrap items-end justify-between gap-5 rounded-[1.75rem] bg-linear-to-br from-leaf-dark to-leaf px-5 py-6 text-white sm:px-8 sm:py-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">New tasks</h1>
        <dl className="flex gap-5 text-sm text-leaf-light" aria-label="Task counts">
          <div>
            <dt>Active</dt>
            <dd className="text-2xl font-semibold text-white">{tasks.length - doneCount}</dd>
          </div>
          <div>
            <dt>Done</dt>
            <dd className="text-2xl font-semibold text-white">{doneCount}</dd>
          </div>
        </dl>
      </header>

      <section aria-label="New task" className="mt-4 rounded-3xl border border-line bg-panel p-4 sm:mt-6 sm:p-6">
        <TaskForm
          onSubmit={(fields) => {
            add(fields);
            setStatus(filter === "Done" ? "Task added to Active." : "Task added.");
          }}
          disabled={loading}
        />
      </section>
      {warning && (
        <p role="alert" className="mt-3 rounded-xl border border-warning/25 bg-warning-light px-4 py-3 text-sm text-warning">
          {warning}
        </p>
      )}

      <section aria-labelledby="tasks-heading" className="mt-5 rounded-3xl border border-line bg-panel p-4 sm:mt-6 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="tasks-heading" className="text-xl font-bold tracking-tight">Task list</h2>
          <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-leaf-light p-1 sm:w-auto" role="group" aria-label="Filter tasks">
            {TASK_FILTERS.map((name) => (
              <button
                key={name}
                id={`filter-${name}`}
                type="button"
                data-testid={`filter-${name.toLowerCase()}`}
                onClick={() => selectFilter(name)}
                aria-pressed={filter === name}
                className="min-h-11 min-w-11 rounded-lg px-3 text-sm font-semibold text-leaf-dark hover:bg-white/60 aria-pressed:bg-leaf aria-pressed:text-white"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        {loading || visibleTasks.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
            {loading ? "Loading tasks…" : emptyMessage[filter]}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {visibleTasks.map((task) => (
              <li key={task.id} data-testid="task-row" className="py-2 first:pt-0 last:pb-0">
                {task.id === editingId ? (
                  <TaskForm
                    initialFields={task}
                    onCancel={() => closeEditor(task.id)}
                    onSubmit={(fields) => saveEdit(task, fields)}
                  />
                ) : (
                  <TaskRow
                    task={task}
                    onToggle={() => changeCompletion(task)}
                    onEdit={() => setEditingId(task.id)}
                    onDelete={() => confirmDelete(task)}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
      <p role="status" className="sr-only">{status}</p>
    </main>
  );
}
