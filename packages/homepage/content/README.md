# Organization content (static)

Locale-specific **organization concepts** live here as JSON: products, services, marketing copy, legalese metadata, and contact facts. This is not UI chrome—writers can change tone and structure per locale without matching keys word-for-word in a TMS.

Each supported locale has its own directory (`en-GB/`, `nb-NO/`). Load at runtime via `#lib/content` using the active Paraglide locale.

Future legal pages should source body copy from here (or linked markdown under this tree), not from Paraglide message files.
