# VulnTrack

VulnTrack is a vulnerability-management platform for tracking findings from discovery through remediation. The repository starts with explicit web, API, and shared-contract boundaries so authentication, authorization, and audit behavior can evolve without coupling the UI directly to persistence.

## Current foundation

- Next.js App Router frontend with a responsive severity overview.
- Express API with secure baseline headers and a versioned health endpoint.
- Shared Zod schemas for vulnerability severity, status, and finding input.
- Vitest coverage for the first domain contract.

## Local development

```bash
cp .env.example .env
npm install
npm run dev
```

The web application runs on `http://localhost:3000`; the API defaults to `http://localhost:4000`. MongoDB configuration is documented for upcoming persistence work, but the current health endpoint does not require a database.

## Checks

```bash
npm run typecheck
npm test
npm run build
```

Never commit `.env` or real credentials. See [ROADMAP.md](ROADMAP.md) for the next scoped deliverables.
