import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

const ciWorkflow = readFileSync(
  new URL("../.github/workflows/ci.yml", import.meta.url),
  "utf8",
);
const deployWorkflow = readFileSync(
  new URL("../.github/workflows/deploy.yml", import.meta.url),
  "utf8",
);
const deployJob = deployWorkflow.split(/^  deploy:\s*$/m)[1] ?? "";

function commands(workflow: string): string[] {
  return [...workflow.matchAll(/^\s*- run: (.+)$/gm)].map(([, command]) => command.trim());
}

describe("GitHub Pages delivery", () => {
  it("exports the site at the project base path", () => {
    expect(nextConfig).toMatchObject({ output: "export", basePath: "/aidlc-test" });
  });

  it("runs CI on pull requests with read-only access", () => {
    expect(ciWorkflow).toMatch(/^on: pull_request$/m);
    expect(ciWorkflow).toMatch(/^permissions:\n  contents: read\n\njobs:/m);
    expect(ciWorkflow).toMatch(/^\s+persist-credentials: false$/m);
  });

  it("installs, lints, tests, and builds in order", () => {
    expect(commands(ciWorkflow)).toEqual(["npm ci", "npm run lint", "npm test", "npm run build"]);
  });

  it("deploys only on pushes to main", () => {
    expect(deployWorkflow).toMatch(/^on:\n  push:\n    branches: \[main\]\n\nconcurrency:/m);
  });

  it("builds and uploads the exported directory with the Pages actions", () => {
    expect(commands(deployWorkflow)).toEqual(["npm ci", "npm run build"]);
    expect(deployWorkflow).toMatch(/^      - uses: actions\/configure-pages@v\d+$/m);
    expect(deployWorkflow).toMatch(
      /^      - uses: actions\/upload-pages-artifact@v\d+\n        with:\n          path: out$/m,
    );
    expect(deployWorkflow).not.toMatch(/^\s+enablement:/m);
  });

  it("deploys the completed build with Pages and OIDC permissions", () => {
    expect(deployJob).toMatch(/^    needs: build$/m);
    expect(deployJob).toMatch(/^    permissions:\n      pages: write\n      id-token: write$/m);
    expect(deployJob).toMatch(/^      name: github-pages$/m);
    expect(deployJob).toMatch(/^      - uses: actions\/deploy-pages@v\d+$/m);
  });
});
