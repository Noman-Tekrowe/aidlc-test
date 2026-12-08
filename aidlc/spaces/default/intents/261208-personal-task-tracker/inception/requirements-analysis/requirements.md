# Personal Task Tracker Requirements

## Intent analysis

A person can capture and maintain a task list on a phone or desktop and return to it in the same browser. The first release is a single-page task tracker backed by local browser storage. [desc]

## Functional requirements

| ID | Requirement | Acceptance criteria | Source |
|---|---|---|---|
| FR1 | Add an active task with a required title and an optional due date. | Given an empty or populated list, submitting a nonblank title adds one active task. A date is optional. A whitespace-only title shows a validation message and adds no task. | [desc] |
| FR2 | Mark an active task done. | Given an active task, marking it done updates its status and places it in Done. If Active is selected, it disappears from that view and stays visible in All. | [desc] |
| FR3 | Edit the title and due date of any task. | Given an existing task, saving a valid edit updates that task in place and preserves its status. The date can be added, changed, or cleared. A blank title cannot replace the existing title. Cancelling an edit leaves the task intact. | [desc] |
| FR4 | Delete any task. | Given an existing task, completing the delete action removes only that task from all filters. Reloading leaves it deleted. | [desc] |
| FR5 | Filter tasks by All, Active, or Done. | Given a mix of statuses, All shows both, Active shows only active tasks, and Done shows only completed tasks. An empty result has a visible empty state. Switching filters preserves tasks and their status. | [desc] |
| FR6 | Save and restore the task list using localStorage. | Given a successful write, reloading or reopening the app in the same browser profile at the same origin restores titles, dates and done status, including edits and deletions. A new browser profile starts with an empty list. | [desc] |

## Non-functional requirements

| ID | Requirement | Acceptance criteria | Source |
|---|---|---|---|
| NFR1 | Make the tracker usable on mobile and with a keyboard. | At a 320 CSS pixel viewport, users can add, edit, complete, filter and delete without horizontal page scrolling. Long task titles wrap. The controls have accessible names, visible keyboard focus and touch targets with sufficient size or spacing for use on a phone. | [desc], [assumption] |
| NFR2 | Handle unavailable or invalid storage without crashing. | If loading fails, show a readable indication and allow the page to render. Do not overwrite unreadable saved data during load. If a save fails, indicate that current changes may be lost after reload. | [desc], [assumption] |
| NFR3 | Keep task data in the browser. | Adding, editing, completing, filtering and deleting tasks require no requests carrying task data, and the app has no server-side data store. | [desc] |
| NFR4 | Produce a static export for a GitHub Pages project site. | The production export loads the tracker and its assets under the GitHub repository path. The exported app performs all task operations when served from that path without a Next.js runtime server. | [desc] |
| NFR5 | Provide automated pull-request checks. | `.github/workflows/ci.yml` runs on every pull request and installs dependencies, lints, tests and builds. A failed step produces a failing check. | [desc] |
| NFR6 | Provide automated GitHub Pages deployment on pushes to main. | `.github/workflows/deploy.yml` builds and publishes the static export on pushes to `main`, using the official Pages actions to configure, upload and deploy the output. Validation during this work checks the build and workflow configuration. | [desc] |
| NFR7 | Trace implementation from Jira to GitHub. | After the design and units are approved, create an epic and one story per unit in `KAN` (AIDLC_Test), with each story under the epic. Each pull request is opened with the `gh` CLI from a feature branch and links its corresponding story. | [desc], [Q1], [scope] |

## Constraints

- Build from scratch using Next.js, TypeScript and Tailwind CSS. [desc]
- Use browser localStorage as the persistence layer. [desc]
- The workspace GitHub remote identifies `Noman-Tekrowe/aidlc-test` as the project repository. The Pages project path is `/aidlc-test`. [repo]
- The user retains control of merging and pushing to `main`. The authorized release work is workflow configuration and verification. Manual deployment and repository settings changes are outside this work. [desc]
- Get approval at each of the seven agreed stages. Create Jira issues only after design approval and after the unit list is approved. [scope]

## Assumptions & Open Questions

- [assumption] Due dates are calendar dates. Past dates are valid, and the displayed date stays the same after reload or a timezone change. This avoids time-of-day or timezone requirements for a date-only field.
- [assumption] The tracker begins on All with no sample tasks. Changing a filter only changes the view.
- [assumption] A 320 CSS pixel viewport is the minimum required responsive check. Keyboard operation and touch target checks make the mobile accessibility expectation concrete.
- [assumption] Storage can be blocked, full, or contain an unreadable record. Show the storage problem so a user knows when updates may not persist.
- GitHub Pages availability depends on the repository's existing configuration and a future user-controlled push to `main`. The Pages stage will verify what the workflow can establish within the agreed scope.

## Out of scope

Accounts, cross-device sync, sharing, reminders, drag-and-drop sorting, data import or export, and concurrent editing guarantees across tabs. Manual deployment, repository settings changes, and agent merges or pushes to `main`. [desc], [assumption]

## Sources

- [desc] Initial description: task tracker request stored in the project record.
- [scope] Workflow-selected scope: approved seven-stage `task-tracker-pages` plan.
- [Q1] Requirements clarification: confirmed `KAN` (AIDLC_Test).
- [repo] Workspace `origin` remote returned by `git remote -v`.
- [assumption] Proposed product defaults and quality criteria under Assumptions & Open Questions.
