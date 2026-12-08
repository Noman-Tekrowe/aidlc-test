# Cross-Unit Traceability

**Verdict** — Pass. The cross-unit traceability check reported 13 covered IDs and no uncovered IDs. NFR7 is delivery evidence rather than application source.

| ID | Unit | Target |
|---|---|---|
| FR1 | u1-task-tracker | src/components/task-form.tsx |
| FR2 | u1-task-tracker | src/lib/task-list.ts |
| FR3 | u1-task-tracker | src/components/task-tracker.tsx |
| FR4 | u1-task-tracker | src/components/task-tracker.tsx |
| FR5 | u1-task-tracker | src/lib/task-list.ts |
| FR6 | u1-task-tracker | src/lib/browser-task-storage.ts |
| NFR1 | u1-task-tracker | src/components/task-tracker.tsx |
| NFR2 | u1-task-tracker | src/lib/use-task-list.ts |
| NFR3 | u1-task-tracker | src/lib/browser-task-storage.ts |
| NFR4 | u2-pages-delivery | next.config.ts |
| NFR5 | u2-pages-delivery | .github/workflows/ci.yml |
| NFR6 | u2-pages-delivery | .github/workflows/deploy.yml |
| NFR7 | Both units | Feature-branch PRs #1 and #2 with corresponding Jira links |
