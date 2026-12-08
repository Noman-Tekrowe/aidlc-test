import type { Task } from "../lib/task";

const dueDateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}: {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="grid min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-x-2 gap-y-0.5 sm:grid-cols-[2.75rem_minmax(0,1fr)_auto]">
      <div className="relative size-11">
        <input
          type="checkbox"
          checked={task.done}
          onChange={onToggle}
          aria-label={`Mark ${task.title} ${task.done ? "active" : "done"}`}
          data-testid="task-complete"
          className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
        />
        <span
          aria-hidden="true"
          className="grid size-full place-items-center rounded-xl border border-line bg-white text-xl font-bold text-leaf peer-checked:border-leaf peer-checked:bg-leaf-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf"
        >
          {task.done ? "✓" : ""}
        </span>
      </div>
      <div className="min-w-0 py-1">
        <p className={`font-semibold wrap-anywhere ${task.done ? "text-muted line-through" : ""}`}>
          {task.title}
        </p>
        {task.dueDate && (
          <p className="mt-0.5 text-sm text-muted">
            Due <time dateTime={task.dueDate}>{dueDateFormat.format(new Date(`${task.dueDate}T00:00:00Z`))}</time>
          </p>
        )}
      </div>
      <div className="col-start-2 flex flex-wrap gap-x-1 sm:col-start-3">
        <button
          id={`edit-${task.id}`}
          onClick={onEdit}
          type="button"
          aria-label={`Edit ${task.title}`}
          data-testid="task-edit"
          className="min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold text-leaf hover:bg-leaf-light"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          type="button"
          aria-label={`Delete ${task.title}`}
          data-testid="task-delete"
          className="min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold text-warning hover:bg-warning-light"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
