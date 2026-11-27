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

## Messages

Author in `messages/en-GB.json`, keep `nb-NO.json` in parity. Run `pnpm run i18n:check`.
