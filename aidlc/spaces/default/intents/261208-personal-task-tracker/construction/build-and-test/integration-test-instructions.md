# Integration Test Instructions

The [tracker unit instructions](../u1-task-tracker/code-generation/unit-test-instructions.md) exercise the view, task state and browser storage in a DOM emulator. The [delivery unit instructions](../u2-pages-delivery/code-generation/unit-test-instructions.md) check export configuration and workflow contracts. The [tracker implementation summary](../u1-task-tracker/code-generation/code-summary.md) and [delivery implementation summary](../u2-pages-delivery/code-generation/code-summary.md) contain unit-local results.

After building, open the export through a static web server mounted at `/aidlc-test/` in Chrome at 320 CSS pixels. Check that the page and its CSS and JavaScript load, the page has no horizontal overflow, and a newly added task is present after reload. Use a fresh browser profile and local test data. During the tracker check, also exercise keyboard focus, editing, filters and confirmed deletion.

The boundary under test is the built export, browser interface and actual localStorage. No numeric coverage floor applies.
