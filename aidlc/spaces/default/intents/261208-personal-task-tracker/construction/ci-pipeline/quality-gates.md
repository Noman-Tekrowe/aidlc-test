# CI Quality Gates

| Check | Failure condition | Result on PR #2 |
|---|---|---|
| Install | Dependency install from the lockfile fails | Passed |
| Lint | ESLint exits nonzero | Passed |
| Tests | Vitest exits nonzero | Passed |
| Build | Next compile or static export exits nonzero | Passed |

Each step must succeed for the `checks` job to pass. CI publishes its result to the pull request. Repository settings are outside this work, so this check does not claim any branch-protection enforcement. Merge decisions remain with the user.
