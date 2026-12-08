# Application Design

```yaml
components:
  - name: TaskTrackerView
    summary: Presents the task list and task controls.
    behaviour: >
      Starts on All with an add form. Edits one task inline and preserves
      the selected filter. Shows validation, empty states and storage errors.
    responsibilities:
      - Display the add form, filters and task rows.
      - Manage temporary form inputs and keyboard focus.
      - Ask for confirmation before deleting a task.
    depends_on:
      - component: TaskList
        interaction: Read filtered tasks and invoke task actions.
        style: sync
    dependents: []
    entities: []
  - name: TaskList
    summary: Owns task state and the rules for changing it.
    behaviour: >
      Creates task IDs, validates titles and due dates, and updates the
      intended task by ID. The selected filter only affects the displayed list.
      Saves accepted changes after attempting to load saved data.
    responsibilities:
      - Own task creation, editing, completion and deletion.
      - Derive All, Active and Done views from one task collection.
      - Track storage availability and whether changes are saved.
    depends_on:
      - component: BrowserTaskStorage
        interaction: Read and save a versioned task snapshot.
        style: sync
    dependents:
      - component: TaskTrackerView
        interaction: Uses task actions and filtered results.
    entities:
      - name: Task
        identifier: id
        attributes: [id, title, dueDate, done]
  - name: BrowserTaskStorage
    summary: Reads and writes task snapshots in localStorage.
    behaviour: >
      Uses an app-specific storage key. Distinguishes a missing record from
      an unreadable record, reports read and write failures and leaves an
      unreadable record intact.
    responsibilities:
      - Decode and validate saved snapshots before restoring them.
      - Save complete snapshots and report write failures.
    depends_on: []
    dependents:
      - component: TaskList
        interaction: Reads and saves task snapshots.
    external_dependencies:
      - name: Browser localStorage
        kind: other
        purpose: Retains saved tasks in the same browser profile and origin.
    entities: []
```

## Component Diagram

```mermaid
flowchart LR
    TaskTrackerView["Task tracker view"]
    TaskList["Task list"]
    BrowserTaskStorage["Browser task storage"]
    TaskTrackerView -->|Task actions and filter| TaskList
    TaskList -->|Load and save snapshots| BrowserTaskStorage
```

<!-- Text fallback: The task tracker view calls the task list. The task list loads and saves snapshots through browser task storage. -->

## Component Summary

| Component | Purpose | Depends On | Dependents | Entities Owned |
|---|---|---|---|---|
| TaskTrackerView | Add, edit and display tasks with accessible controls | TaskList | None | None |
| TaskList | Own task state, task actions and filtered views | BrowserTaskStorage | TaskTrackerView | Task |
| BrowserTaskStorage | Decode and persist snapshots with explicit failure results | None | TaskList | None |

## Entity Ownership

| Entity | Owning Component | Identifier | Attributes | References |
|---|---|---|---|---|
| Task | TaskList | id | id, title, dueDate, done | None |

## External Dependencies

| Component | Dependency | Kind | Purpose |
|---|---|---|---|
| BrowserTaskStorage | Browser localStorage | Browser API | Load and save task snapshots on the current origin |

## Rationale

| Component | Why it is separate |
|---|---|
| TaskTrackerView | Layout, input drafts and focus change independently from task rules. |
| TaskList | A single owner applies task changes consistently across filters. |
| BrowserTaskStorage | Parsing and write failures can be tested independently of UI and task rules. |

The three components remain in one app. Combining view, task rules and storage in one component would reduce initial wiring but entangle domain and failure tests with rendering. Introducing a server would add a runtime dependency and conflict with static export and browser-local persistence. See ADR-001.

## Mobile layout and interaction

- Stack the title, optional date and Add action on small screens. Put All, Active and Done above the task list. Preserve the selected filter while adding or editing.
- Use a labelled completion control, the title and due date, and Edit and Delete actions in each row. Wrap long titles and allow actions to reflow at 320 CSS pixels. Size interactive targets to at least 44 by 44 CSS pixels on the mobile layout.
- Open the editor in the task row, focus the title input, and provide Save and Cancel. Preserve draft text on validation failure. Restore focus to the task action when the row is still visible, or to the selected filter when a task disappears. Confirm deletion before changing the collection.
- Keep the saved calendar day stable across timezones. Display a missing date without an empty date label.
- Render the same initial shell for the static export and the browser's first paint. Load saved tasks client-side before enabling changes. After an unreadable snapshot or failed read, allow edits for the current session with a visible unsaved-state message and leave stored data intact, including after the first edit. When a write fails after a successful load, retain current visible edits, show the failure and allow a subsequent action to retry saving the full snapshot.

## Delivery constraints

The view has no runtime network dependency for task actions. Verification must exercise the static output under `/aidlc-test`, the PR checks and the automatic Pages workflow. Jira remains a delivery tool external to the app. See the approved requirements for NFR4 through NFR7.
