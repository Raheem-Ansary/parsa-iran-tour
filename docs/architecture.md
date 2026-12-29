# Architecture

The master specification sets the stack and the modular monolith boundary. The frontend and backend run independently in Phase 1. Content, authentication and inquiry records remain future work.

## Phase 1

Use one independent Next.js App Router frontend with TypeScript and Sass, a FastAPI application with Pydantic and SQLAlchemy, and one PostgreSQL database. Use Alembic for schema history. Keep source and dependencies inside this project. Local Docker Compose is configured to bind development ports to loopback, use persistent database storage and wait for database readiness before migration. Use environment configuration without credential defaults.

### Implemented boundaries

Next.js statically renders both localized routes from typed JSON fixtures through `frontend/lib/content.ts`. The locale map and route builder form a small internal i18n layer. Unknown locales return 404. Each of the eight previews has a canonical URL and four alternates. All fixtures are drafts. Both robots directives and an empty sitemap keep the preview out of search. Before launch, implement per-locale publication filtering, unavailable translations and sitemap inclusion, then remove the preview-wide indexing block.

The backend uses a lifespan-managed engine, a per-request session dependency and versioned Pydantic responses. The initial Alembic revision only establishes the baseline. It creates no business tables. The dev stack runs a one-shot migration before the API, with local mounts for editing. The frontend requires no API keys or database access.

### Frontend

- Resolve locale at the route boundary `/[locale]/`. Render HTML language and direction on the server. Reject invalid locales. Use a central route map for home, tours, private and group categories, tour details, visa, partnerships, about, contact and privacy. Preserve section anchors across language changes.
- Expose typed homepage content through one server-side loader. Fixtures contain per-language strings and media descriptions, stable content identifiers and optional verified contact destinations. Keep the same contract for a later API adapter. Never silently display English copy under another language's metadata.
- Keep navigation state and image controls in small client components. Server-render other sections. Build canonical, Open Graph and alternate URLs from the same route map, and gate sitemap inclusion by published locale. Exclude admin and staging routes.

### Backend

- Separate configuration, session creation, schemas, services and versioned routers. Use `/api/v1/health` for process status and `/api/v1/ready` for a bounded database query. Return a generic 503 for database failure. Avoid leaking configuration, exception details and user data.
- Test upgrades from an empty PostgreSQL database and repeat the upgrade at head. Keep migrations a separate startup step from request handling. Use separate runtime and migration permissions in production.
- Favor same-origin requests through the future Nginx proxy. Avoid permissive CORS. Keep development docs private to local use and require production HTTPS.

## Later data and operational boundaries

Group stable parent records with locale-specific translations for pages, sections, slides, travel methods, attractions, tours and settings. Enforce unique locale per parent, locale-specific publication and slug constraints. Order hero slides and itinerary days explicitly. Store gallery references, alt text, asset ownership and file metadata separately. Keep duration, travel methods, starting point, inclusions, exclusions, conditions and optional experiences distinct.

Keep agency and traveler inquiries separate and associate each email attempt with its originating record. Limit access using backend roles and record administrative changes. Editors manage content only. Define approved retention periods before collecting personal data, then document deletion across inquiry records, notifications, logs and backups. No personal data collection belongs in the Phase 1 fixtures.

Production work includes authorized media handling, validated uploads, SMTP, security headers, access control, backups, restoration tests and Nginx. Existing domain and email infrastructure stay untouched.
