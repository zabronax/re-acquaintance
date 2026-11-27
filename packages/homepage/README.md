# Homepage

The **homepage** package is the project’s **multilingual public web front door**: SvelteKit on the edge, aimed at anonymous discovery and hand-off into the rest of the system. Locale policy lives in [`docs/i18n-policy.md`](docs/i18n-policy.md).

## Responsibilities

This package **owns**:

- **SEO anonymous entry** — Public pages and routing for visitors who are not signed in.
- **Referral and sharing landing** — Stable URLs meant to be distributed (referrals, campaigns, shares).
- **Registration handler** — Entry paths for new users and accounts joining the platform.
- **Product and service catalogue** — Presentation of what the organization sells and delivers.
- **Documentation and service map** — Help, documentation, and how visitors find offerings and support.
- **Company contact information and legalese** — Contact details and legal or policy copy for the organization.

## Distribution / flow architecture

**Cloudflare Workers** (`@sveltejs/adapter-cloudflare`), **SSR** for application routes, static files via the asset binding (`wrangler.jsonc`). Built with SvelteKit, Vite, Paraglide, and Wrangler.

```mermaid
flowchart LR
  Browser --> Worker[SvelteKit SSR worker]
  Worker --> Routes[Routes + hooks]
  Routes --> UI[Paraglide messages]
  Routes --> Content["#lib/content"]
  Browser --> Assets[Static assets]
  Content --> ContentFiles["content/{locale}/"]
```

On each request, the worker resolves locale, renders the route, and combines UI strings with organization copy from `content/{locale}/`. Static paths are served from the asset binding.

## Development

```sh
# from the repository root
nix develop --command sh -c 'cd packages/homepage && pnpm install && pnpm run dev'
```

### Introspection rapports

Offline lab checks only. Coverage is defined by implementation (`src/**/*.spec.ts`, `e2e/`, [`docs/perf-lighthouse.md`](docs/perf-lighthouse.md)).

| Concept               | Run                                                             |
| --------------------- | --------------------------------------------------------------- |
| Functional invariants | `pnpm run test:unit` · `pnpm run check` · `pnpm run i18n:check` |
| Visual regression     | `pnpm run test:vrt` · `pnpm run test:vrt:update`                |
| Content parity        | `pnpm run test:unit`                                            |
| Flows                 | `pnpm run test:e2e`                                             |
| Compliance            | `pnpm run test:e2e`                                             |
| Lab performance       | `pnpm run perf:lighthouse`                                      |
