# pnpm project rapports

**pnpm-project-rapports** builds the checks declared in a project's `nix/rapports.nix`. Each check runs inside the installed dependency workspace.

## Responsibilities

This type **owns**:

- **Loading `nix/rapports.nix`** — A missing file yields an aggregate with no children.
- **One derivation per rapport** — The phase runs with `dependencies` as its source, so it sees the installed tree.
- **The aggregate** — `.#<app>.rapports` links every rapport. `.#<app>.rapports.<name>` is that rapport.

## Usage

```nix
mkPnpmProjectRapports = callPackage ../pnpm-project-rapports { };

rapports = mkPnpmProjectRapports {
  inherit (workspace) src packageJson dependencies;
};
# nix build .#homepage.rapports
# nix build .#homepage.rapports.lint
```
