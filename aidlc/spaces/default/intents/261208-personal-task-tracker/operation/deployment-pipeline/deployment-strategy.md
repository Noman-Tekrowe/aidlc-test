# Deployment Strategy

| Step | Trigger | Evidence |
|---|---|---|
| Pull-request checks | Any pull request | Lockfile install, lint, full test suite and build result |
| Release build | Push created by the user's merge to `main` | Static Pages artifact produced from the merged revision |
| Publish | Successful release build | GitHub Pages deployment job succeeds and publishes the project URL |
| Smoke check | Successful publish | Entry page and project-path CSS and JavaScript return HTTP 200 |

One production site is sufficient for the browser-local tracker. A release replaces its static artifact. There is no database migration or server-side configuration to promote. Review and merge stay with the user. The workflow handles deployment automatically after a push to `main`.
