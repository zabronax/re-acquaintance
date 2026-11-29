# Workflows

GitHub Actions workflows schedule Nix derivations onto runners.

## Steps

A workflow step is one of:

- **Set up dependencies** — The runner and the inputs a materialization needs.
- **Materialize derivations** — Build a named set of derivations.
- **Summarize** — Transform a derivation's output into a log a policy can assert against.
- **Authenticate/Sign** — Authenticate against another service or brand artifact with proof of own identity.
- **Push derived data** — Send a nix derivation or another derived value to a service.

Copying pieces of `$out` into a new tree belongs in a derivation.

## Continuous Integration

This workflow (`continuous-integration.yml`) **owns**:

- **The mainline integration point** — The gate a change on the main line has to pass.
- **The system matrix** — The systems that evaluate the derivations.
- **Derivation groups** — Sets of derivations that policies bind against.
- **Compute allocation** — How evaluation spend is distributed across the matrix.
- **Projecting rapports** — Uploading rapport derivations into other systems.
