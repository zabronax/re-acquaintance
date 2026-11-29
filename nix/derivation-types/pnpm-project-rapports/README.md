# pnpm project rapports

**pnpm-project-rapports** builds the checks declared in a project's `nix/rapports.nix`. Each check runs inside the installed dependency workspace.

## Responsibilities

This type **owns**:

- **Loading `nix/rapports.nix`** — A missing file yields an empty attribute set.
- **One derivation per rapport** — The phase runs with `dependencies` as its source, so it sees the installed tree.

## Usage

```nix
mkPnpmProjectRapports = import ../pnpm-project-rapports {
  inherit stdenvNoCC nodejs pnpm;
};

rapports = mkPnpmProjectRapports {
  inherit (workspace) src packageJson dependencies;
};
# rapports.lint, rapports.i18n, …
```
