# CI Configuration

The CI workflow is [.github/workflows/ci.yml](../../../../../../../.github/workflows/ci.yml). GitHub Actions runs the `checks` job for pull requests without a branch or path filter. The job uses Node 24, grants read-only repository access and avoids persisting checkout credentials. It runs `npm ci`, `npm run lint`, `npm test` and `npm run build` in order. No extra CI artifact store is required.

GitHub Actions reported all four steps successful for PR #2 at commit `e7da11c`. The tracker PR #1 used local checks because the workflow first reached GitHub with PR #2. [GitHub Actions run](https://github.com/Noman-Tekrowe/aidlc-test/actions/runs/48041388133)

Inputs: [U1 code summary](../u1-task-tracker/code-generation/code-summary.md), [U2 code summary](../u2-pages-delivery/code-generation/code-summary.md), [Build and Test summary](../build-and-test/build-and-test-summary.md), [test results](../build-and-test/test-results.md).
