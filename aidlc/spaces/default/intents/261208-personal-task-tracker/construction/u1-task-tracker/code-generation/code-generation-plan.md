# Code Generation Plan — U1 Task Tracker

## Summary

- Builds: The mobile task tracker, including inline editing, filters and browser persistence.
- Touches: src/app, src/components, src/lib, tests, package manifest and toolchain configuration.
- Tests: At least 15 focused tests across task rules, browser storage and UI behavior, including integration of the tracker and storage.
- Adds: 2 snapshot fields, version and tasks. See Assumptions.

## Implementation

- [x] Step 1. Scaffold the Next.js, TypeScript and Tailwind application in the existing repo. Install and lock dependencies, and add lint, test and build scripts. Keep existing framework onboarding files intact. Isolate work on a feature branch. (NFR1, NFR7)
- [x] Step 2. Configure Vitest with a browser-like environment for component tests and an explicit unit command. Make the runner available before writing executable tests. (FR1–FR6, NFR1–NFR3)
- [x] Step 3. Define Task fields `id`, `title`, `dueDate`, and `done` as in the component catalogue. Provide stable task IDs, trim and validate titles, and preserve date-only values. (FR1–FR4, FR6)
- [x] Step 4. Implement the browser storage adapter with versioned snapshot metadata, a namespaced key, validated reads, and explicit read and write errors. Leave existing unreadable storage intact. (FR6, NFR2, NFR3)
- [x] Step 5. Write and run storage tests covering missing, valid, corrupt and unsupported stored values, failed writes and round trips. (FR6, NFR2)
- [x] Step 6. Implement task state operations, filtering, and client-side loading and save handling. A valid edit updates the visible list even when a save fails. Keep the list editable in memory after a load failure without attempting a write. (FR1–FR6, NFR2)
- [x] Step 7. Write and run task-state tests for creation, edits, completion, deletion, filter behavior, invalid values and stable dates. (FR1–FR6)
- [x] Step 8. Build the responsive add form, filters, task list and inline editor. Add a confirm-delete interaction, status and storage messages, meaningful focus handling and accessible control names. Use 44-by-44 CSS pixel mobile targets and stable UI test IDs. (FR1–FR5, NFR1–NFR3)
- [x] Step 9. Write and run task-tracker tests through real user controls and the storage adapter using isolated storage fixtures. Check the mobile viewport during verification. (FR1–FR6, NFR1–NFR3)
- [x] Step 10. Run lint, the unit test command and production build. Record source ownership and traceability. Prepare the feature-branch PR with a link to the U1 Jira story. (NFR7)

## Assumptions

- Step 4 adds the snapshot `version` envelope field to distinguish unreadable future formats safely. The application design calls for versioned snapshots.
- Step 4 wraps the saved collection in a snapshot `tasks` field to hold the Task records under that version.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "express",
  "test_strategy": "standard",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:1e45fc9010ab4085f29f0aace08dbf5db06df40fb520254b22aa5215d86b9111",
  "contract_sha256": "sha256:cbf32c83f8803cb712081895f00822eff95ac4b96c00554e45f9906ad179dbb4"
}
```
