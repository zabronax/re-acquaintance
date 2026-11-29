# Wrangler web app

**wrangler-web-app** is the package entry point. It installs dependencies, attaches rapports, and returns the Wrangler bundle as `.#<app>`.

## Responsibilities

This type **owns**:

- **Composition** — [pnpm-project-dependencies](../pnpm-project-dependencies/README.md), [pnpm-project-rapports](../pnpm-project-rapports/README.md), and [wrangler-project-bundle](../wrangler-project-bundle/README.md), received as arguments from the scope, in that order.
- **The public outputs** — `.#<app>` is the bundle. `.#<app>.dependencies` and `.#<app>.rapports` stay on that derivation. `.#<app>.rapports.<name>` is one rapport.

## Usage

```nix
homepage = mkWranglerWebApp {
  root = ./packages/homepage;
  meta = {
    description = "Multilingual public web front door.";
  };
};
# nix build .#homepage
# nix build .#homepage.dependencies
# nix build .#homepage.rapports
# nix build .#homepage.rapports.lint
```
