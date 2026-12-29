# Phase 1 progress

## 2026-12-29 · Linux VPS review

**Decision** — Private Phase 1 review only. The delivered artifact serves the homepage and Mashhad Tours preview in four languages. It does not run the API or collect inquiries. No server access, DNS, mail, hosting or public deployment changes occurred. See the [Persian VPS instructions](vps-preview-fa.md) for compatibility, service setup, smoke checks and rollback.

The [build script](../deploy/build-preview.sh) opts into standalone Next output and includes public and static files. The [service](../deploy/parsa-preview.service) binds to 127.0.0.1 on port 3100 under a dedicated account. The [check script](../deploy/check-preview.mjs) targets loopback. [Next configuration](../frontend/next.config.ts) restricts image optimization to the project images and adds response header restrictions. The policy permits inline hydration and styles. It is not a strict nonce policy. The deployment guide keeps preview access private independently of search metadata.

| Area | Observed locally |
|---|---|
| Clean build | npm ci completed from the lockfile in a separate directory. Node 24.24.0 ran ESLint, TypeScript and the Next 16.5.3 production build. Both normal project files and GoTrip are independent of the extracted runtime. |
| Artifact | Tested `artifacts/parsa-preview-linux-x64-UbnFrIhn1Td00OKOoT3-7.tar.gz` extracted into a clean directory. SHA-256 `41b89c4000d8198c53fcdec04617fa91b550040a5de2bf39db7cbf160086fb91` matched. No environment files, package credentials or private key files were found by the packaging checks. Artifacts are ignored by Git. The working directory has no Git history. Preserve a separate source backup. |
| HTTP | The eight routes returned 200, root redirected to /en/ with 307, unsupported locale returned 404. Verified page language, direction, canonical and alternate URLs, preview headers, empty sitemap, robots file, logo, motif and optimized photo. |
| Chromium | 9/9 Playwright tests passed against the extracted artifact. The new [preview tests](../frontend/tests/preview.spec.ts) cover internal links and anchors, duplicate IDs, resource origins, console errors, headers and metadata. The home tests cover 20 views and interactions. |
| Firefox | A separate temporary WebDriver BiDi test passed all 40 combinations of the eight routes and five widths from 375 to 1920. Checked image decoding, page width, local resources, anchors, changing slides and group preference summaries. Reviewed mobile and desktop Persian screenshots. Updated both photo frames to share the same responsive image selection. |
| Dependency review | npm audit reported zero known advisories. PyPI reported advisories for [Starlette](https://github.com/advisories/GHSA-82w8-qh3p-5jfq) and [pydantic-settings](https://github.com/advisories/GHSA-4xgf-cpjx-pc3j) in the previous pins. Updated [requirements](../backend/requirements.txt) to Starlette 1.11.2, pydantic-settings 2.16.4, FastAPI 0.170.1 and its dependency opentelemetry-api 1.46.2. pip check passed and pip-audit reported no known vulnerabilities in the updated environment. These checks cover package advisories, not a security certification. |
| Backend | Python 3.14.10, Ruff lint and format passed. All 3 pytest checks passed against isolated PostgreSQL 18.7. Alembic upgrade ran twice, current was 0001 and check found no pending operations. Uvicorn health and readiness returned 200. After a database restart readiness returned 200 and the migration was still present. The temporary services were stopped. |
| Operating environment | systemd-analyze verify passed for the proposed unit. Bash syntax checks passed for the build script and all 10 examples in the guide. Compose YAML parsed. The Docker daemon and Compose plugin were unavailable. No container launch, target VPS, live systemd start, real SSH tunnel, Nginx, TLS, backup restore or load test was performed. |
| Follow-up | npm reported ESLint 9 end of support. The Starlette test client warned about future removal of httpx support. Plan test tooling upgrades. The GoTrip source aggregate matched the value below. |

**Public launch blockers** — No verified contact values, live inquiry forms, delivery to verified mailboxes, final privacy page, production content management or per-locale publication approvals. Photo and template rights, brand assets and translations still require review. Search indexing remains intentionally disabled. Verify the actual server, approved release procedure, TLS, mail continuity, backups and restoration before public rollout.

## 2026-12-28

The master specification and both subsequent reference sources were reviewed. The second attachment supplied the complete Persian client requirements. The rendered PDF, its text, credits and embedded images informed the first preview. The [asset inventory](asset-inventory.md) records the Home 10 dependency and component review.

The workspace was empty of application files at initial inspection. Git reported no repository. No existing source changes were replaced. The SHA-256 aggregate of sorted checksums for the GoTrip app, components, public assets, styles and data remained `9ca72dc97958777cc6878463a278f84819fe2677fe588bb9c676fd14cf421645` after implementation. There are no runtime imports from GoTrip.

## Home 10 layout revision

The updated brief uses Home 10 for layout and keeps Parsa's colors, wordmark, local fonts and patterned background. The [hero](../frontend/components/home/Hero10.tsx) shows a main image and a clickable preview. The [inquiry row](../frontend/components/home/InquiryBar.tsx) lets visitors choose a tour type, travel method and optional cultural visit. The contact section reflects those choices in the current page only. No data is submitted or persisted.

The [homepage](../frontend/app/%5Blocale%5D/page.tsx) preserves the nine areas. The [section components](../frontend/components/home/Sections.tsx) and [styles](../frontend/styles/main.scss) use a grouped header, centered travel cards, top-aligned destination captions and an inset visa banner. The [asset inventory](asset-inventory.md) maps the template components to the local implementation.

ESLint, TypeScript and the production build passed after the layout revision. All five [Chromium tests](../frontend/tests/home.spec.ts) passed, covering 20 locale and width combinations. The tests check image placement, panel overlap, widths, navigation and localized selection summaries. Reviewed representative screenshots and lowered the inquiry row to keep the dome visible. The eight previews below come from the final run. The GoTrip source checksum matched again. Backend and database evidence below comes from the original Phase 1 checks.

## Phase 1 implementation and evidence

| Check | Result |
|---|---|
| Homepage | All nine areas, four localized fixtures, three manual slides, optional cultural visits, two categories and verified-contact slots implemented. |
| Locale routing | Four homepage routes and four preview tour routes built statically. Root returned 307 to English. The four homepages returned 200 and an unsupported locale returned 404. |
| Frontend | ESLint and TypeScript passed. Next 16.5.3 built with webpack and the TypeScript API after the default bundler encountered a local socket restriction. Development server returned 200 for Persian. Production server served all four languages. |
| Browser | Final Playwright run passed 5 tests on Chromium. The 20 screenshots cover 375, 768, 1024, 1440 and 1920 pixels in four locales. Checked image decoding, width, direction, HTML metadata, menu keyboard interaction, stable hero title, slider arrows, dialog, team section and anchor preservation. |
| Visual review | Reviewed representative mobile, tablet and desktop screenshots. Refined hero cropping, heading breaks, section ornaments and tablet visa layout. One intermediate Arabic test encountered a decode error across viewport changes. The final test reloads after each size change before decoding all images. |
| FastAPI | Uvicorn started. Both versioned endpoints returned HTTP 200 and status ok. OpenAPI and sanitized database failure tested. |
| PostgreSQL | An isolated PostgreSQL 19.0 instance bound to loopback. Alembic upgraded an empty database to 0001, repeated the upgrade and reported no pending model changes. The baseline establishes migration history only. The temporary server was stopped. |
| Backend checks | Ruff passed. Three tests passed including the real connection and migration revision check. Starlette emitted one AnyIO deprecation warning in its test client. |
| Docker | Compose YAML parsed with js-yaml. No Docker Compose command or daemon socket was available. Container builds, startup, volume persistence and the configured PostgreSQL 18 image remain untested. |
| Accessibility and performance | Keyboard and reduced-motion browser tests passed. Formal WCAG, screen reader, cross-browser and Core Web Vitals audits remain outstanding. |

## Visual previews

| Locale | Desktop | Mobile |
|---|---|---|
| فارسی | [1440](previews/fa-1440.webp) | [375](previews/fa-375.webp) |
| English | [1440](previews/en-1440.webp) | [375](previews/en-375.webp) |
| العربية | [1440](previews/ar-1440.webp) | [375](previews/ar-375.webp) |
| Français | [1440](previews/fr-1440.webp) | [375](previews/fr-375.webp) |

## Pending decisions and next phases

All media and translations remain drafts, including the proposed countryside visit. Confirm the logo source, rights, palette, default locale, contact destinations, social links and itinerary content. No fabricated data or live leads were used. There were no changes to DNS, hosting or mail infrastructure.

The homepage uses local fixtures. The Mashhad Tours preview supplies anchor destinations. Other detail pages use local sections or localized notices. The quote action goes to contact options, which remain disabled pending verification. No inquiry forms, SMTP delivery, CMS or admin credentials exist in this phase. See the [roadmap](implementation-plan.md) and [local commands](../README.md).
