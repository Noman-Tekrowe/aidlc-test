# Code Generation Plan — U2 Pages Delivery

## Summary

- Builds: Static GitHub Pages export under /aidlc-test, pull-request CI, and automatic Pages deployment on pushes to main.
- Touches: next.config.ts, .github/workflows/ci.yml, .github/workflows/deploy.yml and a delivery test file.
- Tests: Focused config and workflow tests, an assembled production build, and a browser smoke check of the static export under the project path.

## Implementation

- [x] Step 1. Start the KAN-3 feature branch from the verified KAN-2 app. Reuse its locked toolchain and existing Vitest runner. Prepare the U2 unit-only test command. (NFR7)
- [x] Step 2. Configure Next.js to export static files under `out/` and embed the `/aidlc-test` base path. Check that the root page and assets resolve when hosted under that path. (NFR4)
- [x] Step 3. Add a pull-request workflow using a supported Node LTS, `npm ci`, lint, test and build. Apply only the GitHub token permissions required to read the source. (NFR5)
- [x] Step 4. Add a workflow for pushes to `main` only. Build and upload `out/` with official Pages actions, then deploy from the successful build job with the `github-pages` environment and required Pages and OIDC permissions. Do not enable Pages through the workflow or change repository settings. (NFR6)
- [x] Step 5. Add and run `tests/pages-delivery.test.ts` after implementation. Check static output configuration, both event scopes, install/lint/test/build steps and the official artifact/deploy job connection. (NFR4–NFR6)
- [x] Step 6. Run lint, the U2 tests and production build. Serve the export locally at `/aidlc-test/` and check its HTML, CSS and JavaScript load and a browser task survives reload. Record results and source paths, and prepare a PR linked to KAN-3. (NFR4–NFR7)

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
