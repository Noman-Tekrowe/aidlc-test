# Units of Work

The [component catalogue](../domain-design/components.md) and [design decisions](../domain-design/decisions.md) define the app boundary. The [requirements](../requirements-analysis/requirements.md) define the app and delivery acceptance criteria.

| Unit ID | Directory | Kind | Complexity | Deployment model |
|---|---|---|---|---|
| U1 | u1-task-tracker | ui | M | Frontend in the shared static site |
| U2 | u2-pages-delivery | packaging | S | CI and release configuration for the same site |

## U1 — Task tracker

Implements TaskTrackerView, TaskList and BrowserTaskStorage. Owns the Next.js, TypeScript and Tailwind app, the locked dependency manifest, lint and test commands, and tests for task behavior, persistence, storage failures and mobile interaction. Users can add, edit, mark done, delete and filter tasks in one screen. A successful save survives a reload.

**Boundary.** Owns application source, app styling, toolchain initialization and the root build command. U1 is runnable locally without U2. U2 owns the Pages-specific settings and workflows.

## U2 — Pages delivery

Packages U1 as a static export for the `/aidlc-test` path and delivers `.github/workflows/ci.yml` and `.github/workflows/deploy.yml`. The first runs install, lint, test and build on every PR. The second builds and deploys with official Pages actions on pushes to `main`. Local verification serves the exported app and checks its asset URLs locally under the project path.

**Boundary.** Owns Pages-specific export configuration and GitHub workflows. Uses U1's package scripts and does not change task behavior. The CI Pipeline and GitHub Pages Deployment Pipeline stages verify their corresponding workflows before completion.

## Jira and pull requests

After unit approval, create one epic in `KAN` and one story under it per unit. Open a feature-branch PR with `gh` for each unit and link its Jira story in the PR body. If U1 has not reached `main` when U2 is ready, base the U2 PR on the U1 feature branch so U2 can build and its diff shows the packaging changes. U2 cannot be merged until U1 has reached `main` and the U2 PR targets `main`. Leave merge and push-to-main actions to the user. No manual Pages deploy or repository settings changes.
