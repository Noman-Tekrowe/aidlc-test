# Build Instructions

Run from the repository root with Node.js 24 LTS, as configured in CI. Install from the lockfile, then lint and compile.

```sh
npm ci
npm run lint
npm run build
```

Confirm that `out/index.html` exists and references CSS and JavaScript under `/aidlc-test/`. The export needs no secrets, runtime service or environment configuration. For development, run `npm run dev` and open the project path. For a production preview, serve `out/` with a static server mounted at `/aidlc-test/`.

Use the lockfile rather than regenerating it to diagnose an install failure. If the page loads without styling or interactivity, check that the server maps `/aidlc-test/_next/` to `out/_next/`.

Inputs: [U1 code generation plan](../u1-task-tracker/code-generation/code-generation-plan.md) and [U2 code generation plan](../u2-pages-delivery/code-generation/code-generation-plan.md).
