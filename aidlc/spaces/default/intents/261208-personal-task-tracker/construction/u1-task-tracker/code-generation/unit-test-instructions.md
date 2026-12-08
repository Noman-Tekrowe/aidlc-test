# Unit Test Instructions — U1 Task Tracker

## Test setup

Use Vitest for task logic and the storage adapter. Use React Testing Library with a DOM environment for the tracker. Run through actual task controls for integration coverage. Use isolated storage fixtures and inject read or write failures for unavailable storage. Reset fixtures before each test and use fixed date-only values.

## Unit-scoped command

Run from the repository root after installing the locked dependencies.

```sh
npm exec -- vitest run tests/task-list.test.ts tests/browser-task-storage.test.ts tests/task-tracker.test.tsx
```

## Expected coverage targets

Five to eight focused tests per component, at least fifteen total, with integration coverage for the view and storage boundary. Cover successful and invalid create/edit, completion and filter selection, confirmed deletion, persistence on reload, the first edit after a failed load, and a failed save after a successful load. Check minimum touch targets, keyboard access and horizontal overflow in the mobile verification pass. No numerical line coverage floor applies.
