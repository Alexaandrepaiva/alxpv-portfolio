# ADR 0005: Localized portfolio and article URLs

## Status
Accepted

## Context
Changing language in client state left search engines and shared article links with English content. The editorial homepage and articles need consistent language across navigation, metadata and direct visits.

## Decision
The App Router generates static pages under /en, /pt and /es. The root layout supplies the active dictionary to the existing language context. Changing language replaces the first URL segment while preserving the path, filters and fragment. Previous unprefixed URLs redirect to the English edition.

Each SQLite record retains its permanent slug and three required translations. The build derives localized titles, summaries, canonical URLs, language alternatives, Open Graph data, a sitemap and reading estimates. An optional local cover can be shared across translations. The public origin uses SITE_URL or VERCEL_PROJECT_PRODUCTION_URL.

## Consequences
Shared links open directly in the intended language. Each article adds three statically generated pages. The published domain must be configured when building outside Vercel.

## Alternatives considered
A client-only language selector cannot provide distinct initial HTML or reliably localized link previews. Separate databases would duplicate editing and synchronization work.

## Follow-ups
- Check the production domain in the sitemap after a domain change.
