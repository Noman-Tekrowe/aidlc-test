# Test Results

| Check | Exit code | Result |
|---|---|---|
| `npm ci` | 0 | Installed 448 packages from lockfile. |
| `npm run lint` | 0 | No lint errors. |
| `npm run build` | 0 | Next.js 16.5.1 compiled and generated `out/`. |
| U1 scoped Vitest command | 0 | Three test files, 23 passed, zero failed or skipped. |
| U2 scoped Vitest command | 0 | One test file, six passed, zero failed or skipped. |
| Assembled export, real Chrome | 0 | 320 CSS px, seven CSS/JS resources returned HTTP 200, no horizontal overflow, and a new task survived reload at `/aidlc-test/`. |
| Cross-unit traceability | 0 | Every requirement is covered and zero entries are uncovered. |

Test types include domain and storage unit tests, workflow contract tests, component integration tests in a DOM emulator, and a separate real Chrome smoke check on the assembled static export. There is no numeric coverage floor.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1–FR5 | Requirements | Task CRUD, completion and exact filter results | 23 U1 tests passed and Chrome verified the tracker interaction and focus paths | U1 tests, U1 Chrome smoke | Build and Test | Met |
| FR6 | Requirements | Successful writes survive reload | A newly added task returned after reload in real Chrome from static output | 320 CSS px Chrome smoke | Build and Test | Met |
| NFR1 | Requirements and Application Design | No overflow at 320 CSS px, accessible names and focus, 44 CSS px mobile targets | At 320 CSS px, scroll and viewport widths matched. U1 Chrome smoke confirmed focus, wrapped titles and 44 CSS px targets. | U1 Chrome smoke and assembled Chrome smoke | Build and Test | Met |
| NFR2 | Requirements and Application Design | Keep unreadable storage and show save failures | DOM integration and storage tests passed for unreadable snapshots and failed writes | U1 tests | Build and Test | Met |
| NFR3 | Requirements | Task data stays in browser storage | Browser smoke used the static server and localStorage. Implemented storage is a browser API. | Assembled Chrome smoke, browser-task-storage source | Build and Test | Met |
| NFR4 | Requirements | Static export works under `/aidlc-test/` | Export built. Entry page and seven loaded CSS/JS assets returned HTTP 200, and the app accepted a task. | Production build and assembled Chrome smoke | Build and Test | Met |
| NFR5 | Requirements | PR CI installs, lints, tests and builds | Four commands ran on PR #2 with a passing GitHub check. PR #1 predated the CI file. | [GitHub Actions CI](https://github.com/Noman-Tekrowe/aidlc-test/actions/runs/48041388133/job/147391309779) | CI Pipeline | Met |
| NFR6 | Requirements | Configure release on pushes to main via official Pages actions | Main-only workflow, build artifact and job dependency passed U2 tests. Live run is checked in Deployment Pipeline. | U2 tests, `deploy.yml` | Build and Test | Met |
| NFR7 | Requirements and Units of Work | Feature-branch PR linked to each story | PR #1 links KAN-2 and PR #2 links KAN-3. Both stories are under KAN-1. | [Tracker PR](https://github.com/Noman-Tekrowe/aidlc-test/pull/1), [Delivery PR](https://github.com/Noman-Tekrowe/aidlc-test/pull/2) | Build and Test | Met |
