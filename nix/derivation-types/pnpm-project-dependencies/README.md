# pnpm project dependencies

**pnpm-project-dependencies** copies a project and installs its pnpm dependencies offline. The result is the workspace later builders run against.

## Responsibilities

This type **owns**:

- **The filtered source** — A flake path with any on-disk `node_modules` removed.
- **The installed workspace** — `package.json`, the lockfile, and `node_modules` from `pnpm-deps.hash`.

## Usage

```nix
mkPnpmProjectDependencies = callPackage ../pnpm-project-dependencies { };

workspace = mkPnpmProjectDependencies {
  root = ./packages/homepage;
};
# workspace.src, workspace.packageJson, workspace.dependencies
```
