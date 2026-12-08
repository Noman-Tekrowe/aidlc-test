# Rollback Runbook

If a later release regresses, identify the revision in the latest successful Pages run and the pull request that introduced the problem. Prepare a feature-branch revert or fix, run CI, and have the repository owner decide whether to merge. The push to `main` starts the same Pages workflow. Wait for a successful run and verify the site URL, assets and a browser-local task through reload.

No server data migration is needed. Do not clear browser storage as part of rollback. Preserve the existing snapshot format for ordinary fixes.
