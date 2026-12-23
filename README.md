<div align="center">

# Gardik

**Know what leaked. Without leaking more.**

<!-- CI -->

[![CI](https://github.com/WhiteMuush/Gardik/actions/workflows/ci.yml/badge.svg)](https://github.com/WhiteMuush/Gardik/actions/workflows/ci.yml)
[![Security](https://github.com/WhiteMuush/Gardik/actions/workflows/security.yml/badge.svg)](https://github.com/WhiteMuush/Gardik/actions/workflows/security.yml)
[![Compliance](https://github.com/WhiteMuush/Gardik/actions/workflows/compliance.yml/badge.svg)](https://github.com/WhiteMuush/Gardik/actions/workflows/compliance.yml)
[![CodeQL](https://github.com/WhiteMuush/Gardik/actions/workflows/codeql.yml/badge.svg)](https://github.com/WhiteMuush/Gardik/actions/workflows/codeql.yml)

<!-- Stack -->

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma%207-4169e1?logo=postgresql&logoColor=white)
![Self-hosted](https://img.shields.io/badge/deployment-self--hosted-2ea44f)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)
[![Docker Hub](https://img.shields.io/docker/v/whitemuush/gardik?logo=docker&logoColor=white&label=Docker%20Hub&sort=semver)](https://hub.docker.com/r/whitemuush/gardik)

[Live demo](https://gardik.melvinpetit.com) (read only, no signup) - [Docker image](https://hub.docker.com/r/whitemuush/gardik)

</div>

Your company knows exactly how many laptops it owns. It does not know how many
of its employees have a password in circulation.

Gardik is a self-hosted service that answers that question continuously. It
syncs your existing directory, checks every employee against known breach
sources, and turns the result into a prioritized, auditable view of who is
exposed and how badly.

## Status

The current version and its changes are on the
[Releases page](https://github.com/WhiteMuush/Gardik/releases). The
production readiness checklist is tracked in
[docs/production-readiness.md](docs/production-readiness.md).

## Features

### Exposure monitoring

- Continuous per-employee breach monitoring, not one-off lookups on a single
  address
- Six breach sources: Have I Been Pwned (including stealer logs), DeHashed,
  Intelligence X, LeakCheck and Snusbase
- Severity-based alerting with assignment, status workflow, comments and
  remediation tracking

### Directory sync

Your directory stays the source of truth, so you never retype your headcount.
Six connectors, in [`src/lib/directory`](src/lib/directory):

| Connector                     | Source         |
| ----------------------------- | -------------- |
| Microsoft Entra ID (Azure AD) | `azure.ts`     |
| Google Workspace              | `google.ts`    |
| LDAP / Active Directory       | `ldap.ts`      |
| Okta                          | `okta.ts`      |
| AWS IAM Identity Center       | `aws.ts`       |
| Inbound SCIM 2.0              | `scim-auth.ts` |

Connector credentials are encrypted at rest. See
[docs/encryption.md](docs/encryption.md).

### Dashboard

- 20 widgets, drag and drop, with saved presets and dashboards shared across
  teams (see [`src/lib/widgetRegistry.ts`](src/lib/widgetRegistry.ts))
- Breakdowns by severity, department, breach source, data type and trend over
  time

### Compliance and reporting

- GDPR exposure register with evidence attachments
- Scheduled reports in PDF, CSV and HTML
- Full audit log

### Integrations

- SIEM export to feed your SOC
- Outbound webhooks to your own tooling
- Data API with scoped credentials

### Access control

- Better Auth with SSO (OIDC), passkeys and TOTP two-factor
- RBAC over a fixed vocabulary of 36 permissions, with role presets, step-up
  authentication on sensitive actions and last-admin protection
- Details in [docs/auth.md](docs/auth.md)

## Privacy model

Gardik is self-hosted on purpose. Your employee data stays on your
infrastructure, directory credentials are encrypted at rest, and the only
outbound requests are the ones you configure. Nothing reports back to the
author.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript in strict mode with
  `noUncheckedIndexedAccess`
- Prisma 7 with PostgreSQL
- Better Auth (SSO, passkeys, TOTP)
- Tailwind CSS
- Vitest for unit and integration tests, Playwright for end-to-end

## Getting started

The quickest path needs only Docker, no Node on the host. It builds the app,
starts PostgreSQL, applies migrations and seeds demo data in one command.

```bash
make env   # create .env.local with generated secrets
make up    # app on http://localhost:3000 with hot reload, database seeded
```

The demo data is fictional: invented employees on the reserved `example.com`
domain, exposed in real public breaches (Adobe, LinkedIn...) as reported by
Have I Been Pwned. `make down` stops the stack. If the host database from
`make db-up` is running, stop it first with `make db-down`; if port 5432 is taken
by another PostgreSQL, run `POSTGRES_PORT=5433 make up`.

### Running on the host

Prerequisites: Node.js 26 (pinned via `.nvmrc` and `engines`) and Docker for the
local database, or your own PostgreSQL instance. The `make` targets select the
pinned Node version automatically via nvm, so they work even when your shell's
default Node differs.

```bash
make setup   # install deps, create .env.local, start DB, migrate, seed
make run     # start the dev server
```

`make doctor` diagnoses the setup (toolchain, env, Docker, DB, Prisma) and can
auto-fix common issues, including creating `.env.local` and switching to Node 26.
The underlying npm steps (`npm install`, `npm run db:init`, `npm run dev`) still
work if you prefer them.

Open http://localhost:3000 and sign in with the seeded admin account:

```
admin@gardik.local / ChangeMe123!
```

### Switching machines / after `git pull`

With `make up`, migrations and the demo seed run on every start, so a
fresh machine is ready right after `git pull`.

On the host, the Prisma client is regenerated automatically on `npm install`
(`postinstall`). The database is **not** migrated automatically: `npm run dev`
only _warns_ if migrations are pending (it never applies them on boot). After
pulling changes that add a migration, apply it explicitly before running the app:

```bash
npm run db:migrate   # prisma migrate deploy, applies pending migrations
```

When you edit `prisma/schema.prisma` yourself, create the migration instead:

```bash
npx prisma migrate dev --name <change>
```

### Database commands

- `npm run db:init` starts a Postgres container (`scripts/db-up.sh`, Docker or
  Podman), applies all migrations and seeds demo data (breaches, employees,
  alerts).
- `npm run db:up` / `npm run db:down` start and stop the container.
- `npm run db:migrate` applies pending migrations to the current database.
- `npm run seed:dev` seeds the admin, then the demo data (`prisma/seed.demo.ts`);
  `npm run seed` seeds only the admin. Both can run again safely.

No Docker? Point `DATABASE_URL` at your own PostgreSQL, then run
`npx prisma migrate deploy && npm run seed:dev`.

### Environment variables

All variables live in `.env.local` (copied from `.env.example`).
`BETTER_AUTH_SECRET` and `DIRECTORY_ENCRYPTION_KEY` must both be set to real
random values; the rest have working defaults for local development. Set
`CRON_SECRET` too if you want the scheduler to run.

## Docker image

Two images live in this repository. `Dockerfile.dev` is the development one
built by `compose.yml`: it bind-mounts the source and runs `next dev`.
`Dockerfile` is the production one, a multi-stage build that ships the Next.js
standalone server, runs as an unprivileged user and applies pending migrations
on start.

To test the production image before it is published:

```bash
make image        # build it and run it on http://localhost:3001 with its own database
make image-scan   # Trivy scan, HIGH and CRITICAL
make image-down   # stop it and wipe its database
```

`make image` prints the invite link that sets the first administrator's
password, the same bootstrap a real deployment goes through.

The published image lives on Docker Hub at
[`whitemuush/gardik`](https://hub.docker.com/r/whitemuush/gardik) and on
GitHub Container Registry at
[`ghcr.io/whitemuush/gardik`](https://github.com/WhiteMuush?tab=packages&repo_name=Gardik),
so a deployment can pull it directly instead of building. Both carry the same
image and the same tags.

```bash
docker pull whitemuush/gardik:latest
# or
docker pull ghcr.io/whitemuush/gardik:latest
```

Updating a deployment is a pull, not a rebuild: `docker compose pull && docker
compose up -d` fetches the new image and the container applies pending
migrations on start. To hear about new versions, watch the repository's
releases (Watch, Custom, Releases).

To build it yourself instead:

```bash
docker build -t gardik:local .
docker run --rm -p 3000:3000 --env-file .env.local gardik:local
```

The container needs `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` and
`DIRECTORY_ENCRYPTION_KEY`; it refuses to start without a database URL. Set
`RUN_MIGRATIONS=false` when a separate job already applies the schema, for
instance when several replicas start at once.

Tagged releases are published to Docker Hub and GHCR by
[`docker-publish.yml`](.github/workflows/docker-publish.yml). The job runs in
the protected `dockerhub` environment, so a publication waits for a manual
approval and only runs from `main`, `develop` or a `v*.*.*` tag. The
`DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` secrets belong to that environment;
GHCR needs none, the job pushes there with its own `GITHUB_TOKEN`. Set the
`DOCKERHUB_IMAGE` and `GHCR_IMAGE` repository variables to publish under
different names than the defaults (a GHCR name must be lowercase). The Docker Hub page has its own README,
[`docker/README.hub.md`](docker/README.hub.md), written for operators deploying
the image rather than contributors; the same workflow keeps it in sync.

## Documentation

The [project wiki](https://github.com/WhiteMuush/Gardik/wiki) is the official
documentation: installation, configuration, every feature, and troubleshooting.
New here? Start at
[Getting Started](https://github.com/WhiteMuush/Gardik/wiki/Getting-Started).

The files below live beside the code so they change with it. They record design
decisions and their reasoning, which is a different job from the wiki's.

- [Authentication and RBAC](docs/auth.md)
- [Encryption at rest](docs/encryption.md)
- [Backup and restore](docs/backup.md)
- [Scheduler](docs/scheduler.md)
- [Production readiness](docs/production-readiness.md)
- [Security automation](docs/security-automation.md): how dependencies and the
  published image are kept patched, and what always needs a human
  - [How to set up the security automation](docs/security-automation-setup.md)

## Quality and security

Every push and pull request runs an automated pipeline: ESLint (zero warnings
allowed), strict type checking, Prisma schema validation and a production build,
plus CodeQL static analysis, dependency auditing, dependency review and secret
scanning. See [`.github/workflows`](.github/workflows).

Fixes do not wait for the maintainer: Dependabot security pull requests merge
on their own once every check passes, the published image is rebuilt when
Alpine ships a fix, and an agent proposes a fix when those steps fail. Only
dependency versions change this way; code, workflows and releases always need
a human. See [Security automation](docs/security-automation.md). Security
policy and reporting: [SECURITY.md](.github/SECURITY.md).

## Contributing

Contributions are welcome.

> **Contribution rules are enforced automatically by Git hooks (`.githooks/`) and CI (`.github/workflows/compliance.yml`). Non-compliant PR titles are rejected: invalid conventional commit format, AI attribution trailers, secrets, non-English text, frozen-dependency major bumps, and forbidden code patterns. The hooks activate on `npm install`.**

Before every push, the hook runs `npm run check`: every quality gate (lint, format, types, unit tests with a coverage floor, dead code, licenses, audit, secret and script scanners), the same command CI runs. Run it yourself any time, or `make check` to add the integration tests and the schema drift check against the local database, then the production build.

Please also read [CONTRIBUTING.md](.github/CONTRIBUTING.md), the [Contributor License Agreement](.github/CLA.md) and [CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md).

## License

Gardik is open source under the
[GNU Affero General Public License, version 3](LICENSE). You may run, study,
modify and share it, including commercially. If you distribute a modified
version, or let users reach one over a network, you must give them its source
code under the same license.

[NOTICE](NOTICE) adds three terms: keep the attribution, mark modified versions
as changed, and do not name them Gardik. For uses the AGPL does not allow,
a commercial license can be requested from the
[copyright holder](https://github.com/WhiteMuush).
