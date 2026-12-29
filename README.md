# Parsa Iran Tours

Phase 1 development preview of a multilingual pilgrimage and cultural travel site for Mashhad. The independent Next.js frontend uses draft content and local photographs. FastAPI and PostgreSQL provide a separate backend foundation. No request is collected or sent.

[View the homepage previews in all four languages](docs/progress.md#visual-previews). The Home 10 layout uses Parsa’s existing branding. The optional choices in the inquiry row appear at the contact section and reset on reload.

## Private Linux preview

[راهنمای فارسی اجرای خصوصی روی VPS و بازگشت به نسخهٔ قبلی](docs/vps-preview-fa.md)

For an isolated Phase 1 review, use the frontend only. After a clean `npm ci` inside `frontend/`, run `bash deploy/build-preview.sh` from the repository root on a compatible Linux host. Transfer the selected archive and checksum from `artifacts/` through a trusted channel. The guide covers loopback-only access, an SSH tunnel, the optional [systemd unit](deploy/parsa-preview.service) and [smoke check](deploy/check-preview.mjs). Keep the development Compose stack off the VPS. No public release has been authorized.

## Run locally

The frontend works on its own. Use Node 24 LTS with npm, or Yarn Classic to run installed scripts. Keep the npm lockfile authoritative. If your system lacks npm, use a Node distribution that includes it.

```sh
cd frontend
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [English](http://127.0.0.1:3000/en/), [فارسی](http://127.0.0.1:3000/fa/), [العربية](http://127.0.0.1:3000/ar/) or [Français](http://127.0.0.1:3000/fr/). The root temporarily redirects to English. Use the travel cards to open the localized Mashhad Tours preview. With dependencies already installed, `yarn dev --hostname 127.0.0.1` also works.

### Development stack with Docker Compose

From the project root, create a local environment file once. Keep existing values if you already have one.

```sh
if [ ! -e .env ]; then
  (umask 077 && sed "s/^POSTGRES_PASSWORD=$/POSTGRES_PASSWORD=$(openssl rand -hex 24)/" .env.example > .env)
fi
docker compose config --quiet
docker compose up --build
```

Compose binds the frontend, API and PostgreSQL to loopback. The migration job runs after database readiness and before API startup. Named volumes persist PostgreSQL data and future media. Stop with `docker compose down`. This configuration is intended for local development. Do not reuse its database owner as a production runtime role.

### Native backend

Use Python 3.14 and an isolated PostgreSQL database. Configure the root `.env` from `.env.example` with the local role and database you created. The app reads it when started in `backend/`. Environment variables override the file.

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
alembic upgrade head
uvicorn app.main:app --reload --host 127.0.0.1
```

[API reference](http://127.0.0.1:8000/docs) · [Liveness](http://127.0.0.1:8000/api/v1/health) · [Database readiness](http://127.0.0.1:8000/api/v1/ready)

## Verification

In the backend virtual environment, run `ruff check .`, `ruff format --check .` and `python -m pytest -q`. To include the database test, point the environment at a migrated test database, then run `alembic check` and `TEST_POSTGRES=1 python -m pytest -q`.

From `frontend/` run the following. The production build uses webpack and TypeScript's compiler API for local build compatibility.

```sh
npm run lint
npm run typecheck
npm run build
npm start -- --hostname 127.0.0.1
```

In another terminal in `frontend/`, run `npx playwright install chromium` once and `npm test`. Use `CHROMIUM_PATH` for a preinstalled executable or `TEST_ORIGIN` for a different local URL. Playwright writes screenshots to `frontend/test-results/`.

## Preview boundaries

- All content is draft and indexing is blocked. The sitemap intentionally contains no published URLs.
- The quote actions lead to the team section. Verified numbers, social links and messaging URLs are absent. No form submission, email or CRM connection is enabled.
- Private and group links use preview sections. Visa, About, partnership and privacy actions explain that their pages are pending. Complete workflows belong to Phase 3.
- Keep the existing site, domain records and email infrastructure unchanged. Confirm template rights, photographs, wordmark, palette and translations before publishing.

## Documents

[Working instructions](AGENTS.md) · [Requirements](docs/requirements.md) · [Implementation plan](docs/implementation-plan.md) · [Architecture](docs/architecture.md) · [Design system](docs/design-system.md) · [Asset inventory](docs/asset-inventory.md) · [Progress and verification](docs/progress.md)
