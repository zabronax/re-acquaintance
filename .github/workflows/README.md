# Workflows

GitHub Actions workflows schedule Nix derivations onto runners.

## Steps

A workflow step is one of:

- **Set up dependencies** — The runner and the inputs a materialization needs.
- **Materialize derivations** — Build a named set of derivations.
- **Authenticate** — Credentials for a service that receives a store path.
- **Push derivations/summary** — Send a store path or derived message to a service, and sign it when the service requires a signature.

Parsing a derivation's output, summarizing it, or copying pieces of `$out` into a new tree belongs in a derivation.

## Continuous Integration

This workflow (`continuous-integration.yml`) **owns**:

- **The mainline integration point** — The gate a change on the main line has to pass.
- **The system matrix** — The systems that evaluate the derivations.
- **Derivation groups** — Sets of derivations that policies bind against.
- **Compute allocation** — How evaluation spend is distributed across the matrix.
- **Projecting rapports** — Uploading rapport derivations into other systems.
