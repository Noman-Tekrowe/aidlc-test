# Unit Story Map

| Requirement | Unit ID | Directory | Deliverable |
|---|---|---|---|
| FR1 | U1 | u1-task-tracker | Required title and optional due date |
| FR2 | U1 | u1-task-tracker | Task completion |
| FR3 | U1 | u1-task-tracker | Inline editing and validation |
| FR4 | U1 | u1-task-tracker | Confirmed task deletion |
| FR5 | U1 | u1-task-tracker | All, Active and Done filters |
| FR6 | U1 | u1-task-tracker | Restore saved tasks with localStorage |
| NFR1 | U1 | u1-task-tracker | Keyboard access and responsive task controls |
| NFR2 | U1 | u1-task-tracker | Visible storage errors and protection against overwrites |
| NFR3 | U1 | u1-task-tracker | Browser-local task data |
| NFR4 | U2 | u2-pages-delivery | Static export and base path |
| NFR5 | U2 | u2-pages-delivery | Pull-request CI |
| NFR6 | U2 | u2-pages-delivery | Automatic Pages deployment |
| NFR7 | U1; U2 | u1-task-tracker; u2-pages-delivery | Jira story and linked feature-branch PR for each unit |

Within U1, settle the task data operations and storage behavior, integrate the UI, and verify the user paths. Within U2, set the static export path, configure the workflows and verify the output under that path. Every requirements ID has an implementing unit, and both units have a Jira story.
