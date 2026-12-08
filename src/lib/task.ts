export type TaskFields = {
  title: string;
  dueDate: string | null;
};

export type Task = TaskFields & {
  id: string;
  done: boolean;
};

export function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function validateTaskFields(title: string, dueDate: string) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    return { ok: false, field: "title", message: "Enter a task title." } as const;
  }
  if (dueDate && !isCalendarDate(dueDate)) {
    return { ok: false, field: "dueDate", message: "Enter a valid calendar date." } as const;
  }
  return {
    ok: true,
    fields: { title: trimmedTitle, dueDate: dueDate || null },
  } as const;
}

export function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  const task = value as Partial<Task>;
  return (
    typeof task.id === "string" &&
    task.id.trim().length > 0 &&
    typeof task.title === "string" &&
    task.title.trim().length > 0 &&
    (task.dueDate === null ||
      (typeof task.dueDate === "string" && isCalendarDate(task.dueDate))) &&
    typeof task.done === "boolean"
  );
}
