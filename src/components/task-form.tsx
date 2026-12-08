import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { validateTaskFields, type TaskFields } from "../lib/task";

type TaskFormProps = {
  initialFields?: TaskFields;
  onSubmit: (fields: TaskFields) => void;
  onCancel?: () => void;
  disabled?: boolean;
};

export function TaskForm({ initialFields, onSubmit, onCancel, disabled = false }: TaskFormProps) {
  const id = useId();
  const titleInput = useRef<HTMLInputElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(initialFields?.title ?? "");
  const [date, setDate] = useState(initialFields?.dueDate ?? "");
  const [error, setError] = useState<Extract<ReturnType<typeof validateTaskFields>, { ok: false }> | null>(
    null,
  );
  const isEditing = !!onCancel;
  const controlPrefix = isEditing ? "edit-task" : "add-task";

  useEffect(() => {
    if (isEditing) titleInput.current?.focus();
  }, [isEditing]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateTaskFields(title, date);
    if (!result.ok) {
      setError(result);
      const invalidInput = result.field === "title" ? titleInput : dateInput;
      invalidInput.current?.focus();
      return;
    }
    setError(null);
    onSubmit(result.fields);
    if (!isEditing) {
      setTitle("");
      setDate("");
      titleInput.current?.focus();
    }
  }

  const inputClass =
    "block min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base text-ink";

  return (
    <form aria-label={isEditing ? "Edit task" : "Add task"} data-testid={controlPrefix} onSubmit={handleSubmit} noValidate>
      <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,0.6fr)_auto] sm:items-end">
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          Task title
          <input
            ref={titleInput}
            required
            disabled={disabled}
            value={title}
            data-testid={`${controlPrefix}-title`}
            className={inputClass}
            placeholder="e.g. Plan next week"
            onChange={(event) => setTitle(event.currentTarget.value)}
            aria-invalid={error?.field === "title"}
            aria-describedby={error?.field === "title" ? id : undefined}
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          <span>Due date <span className="font-normal text-muted">(optional)</span></span>
          <input
            ref={dateInput}
            type="date"
            disabled={disabled}
            value={date}
            data-testid={`${controlPrefix}-date`}
            className={inputClass}
            onChange={(event) => setDate(event.currentTarget.value)}
            aria-invalid={error?.field === "dueDate"}
            aria-describedby={error?.field === "dueDate" ? id : undefined}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={disabled}
            data-testid={`${controlPrefix}-submit`}
            className="min-h-11 flex-1 rounded-xl bg-leaf px-4 text-sm font-bold whitespace-nowrap text-white hover:bg-leaf-dark"
          >
            {isEditing ? "Save" : "Add task"}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              data-testid="edit-task-cancel"
              className="min-h-11 flex-1 rounded-xl border border-line px-4 text-sm font-bold hover:bg-leaf-light"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
      {error && <p id={id} role="alert" className="mt-2 text-sm font-semibold text-warning">{error.message}</p>}
    </form>
  );
}
