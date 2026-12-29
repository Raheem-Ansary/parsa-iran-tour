# Phase 1 implementation plan

All three references have been reviewed. The Persian client brief takes precedence.

1. **Resolve business requirements.** Review the Persian client brief and record conflicts, verified contact details, publication rules and any client-specific operational constraints. Keep the supplied GoTrip source untouched.
2. **Establish the workspace.** Create isolated frontend and backend packages, example configuration, exclusions and local Compose services. Pin compatible versions and keep build contexts independent of sibling projects.
3. **Define the content boundary.** Model the homepage in TypeScript with stable keys for methods, attractions, tour types, channels and hero slides. Load development fixtures on the server. Provide localized metadata, routing, direction and missing-translation behavior.
4. **Build the homepage.** Follow the [component inventory](asset-inventory.md) and [design system](design-system.md). Check the nine sections against [requirements](requirements.md). Use approved media where available and track every provisional asset. Keep unpublished links identifiable.
5. **Connect the backend.** Provide FastAPI health and readiness checks, a PostgreSQL session boundary and Alembic environment. Exercise migrations against an isolated database. Keep domain models and admin APIs for Phase 2.
6. **Verify and record.** Run lint, type checks, production build and both test suites. Verify starts, migrations and database connectivity. Compare the template source checksum. Record failures and untested checks explicitly.

## Browser acceptance matrix

Render English, Persian, Arabic and French at 375, 768, 1024, 1440 and 1920 pixels. Review screenshots for subject cropping, legible overlays, line breaks, section order and card alignment. Check document width, loaded images, keyboard navigation, disclosure dismissal, locale switching, RTL arrows, reduced motion, focus visibility and stable hero text. Confirm no demo links, claims, contact details, unapproved itinerary or booking controls. Check locale metadata and prevent draft indexing.

## Later milestones

Phase 2 covers the CMS data model, migrations, authentication, roles, media and APIs. Phase 3 adds public detail pages, traveler and agency workflows, validation and SMTP delivery tracking. Phase 4 adds the dedicated admin UI. Phase 5 covers hardening, accessibility and performance audits, backups, CI/CD and approved staging and handover.

## Homepage structure revision

The latest design direction makes Home 10 the layout reference and retains Parsa's existing palette, fonts and logo. The PDF no longer governs page geometry. Use the light sticky header with grouped navigation, type 10 split masthead and two offset photo widths, and the template's raised action row for optional inquiry preferences. Keep all nine Parsa areas, the distinction between travel methods and tour types, and the Phase 1 restrictions. Recheck all four locales, mobile layout, manual controls, selection transfer, metadata and template source integrity.
