# Homepage i18n policy

## Locales

| Tag     | Language               | Public URL       |
| ------- | ---------------------- | ---------------- |
| `en-GB` | British English (base) | Unprefixed paths |
| `nb-NO` | Norwegian Bokmål       | `/nb-NO/...`     |

British English is the default. Use formal locale tags everywhere (settings, `html[lang]`, Paraglide).

Prefixed `en-GB` URLs (e.g. `/en-GB/registration`) are **not** canonical: `hooks.server.ts` issues a **307** to the unprefixed path (`/registration`). Prefer unprefixed links for `en-GB`. Use `localizedResolve()` from `#lib/i18n/navigation.js` for internal hrefs so `nb-NO` keeps the `/nb-NO` prefix.

## Split locale strategy

**Public marketing and shareable flows** (home, registration, errors, etc.):

- Locale from the **URL** (`strategy: url` via default route rules).
- `en-GB` has no prefix; `nb-NO` is prefixed for SEO and shareable links.

**Private authenticated areas** (e.g. `/dashboard/...` when added):

- URLs stay **unprefixed** (same path for every locale).
- Locale from **localStorage**, then **cookie**, then **baseLocale** (`routeStrategies` in `vite.config.ts`).

Add new private roots under `urlPatterns` (identical path per locale) and matching `routeStrategies` entries before shipping those routes.

## Two kinds of localized text

### Organization content (`content/{locale}/`)

Products, services, organization profile, home marketing narrative, legalese metadata, and contact facts live as **static JSON per locale**. Load with `#lib/content` (`organizationContent()`, `productsContent()`, etc.). Locales may differ in structure and wording—this is not a mirror of a single master string table.

See `content/README.md`.

### UI / flow copy (Paraglide, colocated)

Chrome and interaction strings are authored next to the route they serve (`src/routes/.../messages/{locale}.json`). Inlang merges them into Paraglide at build time. Call `#lib/paraglide/messages.js` from Svelte (`m.nav_products()`, etc.).

Keep flow copy colocated so translators and engineers can adapt phrasing per locale (not word-for-word UI translation). Run `pnpm run i18n:check`.

Public language switcher links use `data-sveltekit-reload` so locale changes perform a full document load (Paraglide and SSR re-run for the new URL). Private routes that keep locale in storage rather than the path should not rely on that pattern.
