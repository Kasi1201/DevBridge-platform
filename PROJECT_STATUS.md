# DevBridge Project Status

Last updated: 2026-08-19
Current milestone: **Complete MVP checkpoint — implementation finished, external quality gate pending**

## Product identity

- Product: DevBridge
- Official AI assistant name: **DevAss AI**
- Founder workflow: AI-first ZIP checkpoints; Git/GitHub is not required
- Design direction: premium dark glassmorphism, minimal, responsive, accessibility-aware

## Canonical repository

- `/app` — Next.js application
- `/db/migrations` — canonical PostgreSQL migration chain
- `/supabase/migrations` — legacy/reference only; never apply alongside `/db/migrations` to the same database

## Current application surface

### Public
- landing page
- sign in / sign up
- forgot/reset password UI
- student and organization onboarding
- interactive product demo

### Builder / student
- feed
- project discovery
- applications
- project workspace
- Skill Passport / IRRS
- messages
- notifications
- profile
- settings
- DevAss AI

### Startup / organization
- dashboard
- project portfolio
- project creation/scoping wizard
- project detail
- applicants
- talent discovery
- organization/team
- messages
- notifications
- DevAss AI

### Recruiter
- dashboard
- talent discovery
- applicant/project surfaces
- verified builder profile / Skill Passport concept
- messages
- DevAss AI

### Admin
- platform dashboard
- users
- projects
- trust/security configuration surface
- server-side admin guard
- privileged user-status API requiring re-authentication

## API surface

Existing secure auth APIs remain and the checkpoint now also includes:

- `GET /api/auth/me`
- `POST /api/onboarding/student`
- `POST /api/onboarding/organization`
- `GET/PATCH /api/profile`
- `GET/POST /api/projects`
- `GET/PATCH /api/projects/[id]`
- `GET/POST/PATCH /api/applications`
- `GET/PATCH /api/notifications`
- `GET /api/talent`
- `GET/POST /api/messages`
- `GET /api/workspace`
- `POST/PATCH /api/workspace/tasks`
- `GET/PATCH /api/organization`
- `GET /api/passport/[userId]`
- `GET /api/admin/stats`
- `GET/PATCH /api/admin/users`
- `POST /api/devass`

## Security baseline

Present:

- hashed passwords
- hashed session/reset/verification tokens
- HttpOnly session cookies
- login lockout
- rate-limiting foundation
- re-authentication tokens for sensitive operations
- backend role/resource authorization helpers
- PostgreSQL RLS foundation
- RLS recursion repair
- operation-specific RLS hardening
- server-only database connections/secrets
- explicit service-pool authorization checks on new privileged APIs
- admin status changes require recent re-authentication
- suspended/banned users have active sessions revoked

### Canonical migration additions

- `014_granular_rls_policies.sql`
- `015_manage_project_permission.sql`

`015` aligns the canonical permission catalog with `manage_project` used by the application and allows delegated project management without unnecessarily granting new-project publishing rights.

## DevAss AI

The UI is implemented.

`POST /api/devass` is a provider-neutral, rate-limited server adapter.

Production requires:

- `DEVASS_AI_ENDPOINT`
- `DEVASS_AI_TOKEN`

No model secret is sent to browser code. Development/demo mode returns an explicitly labeled demo response when a provider is not configured.

## Environment variables

Required for authenticated production runtime:

- `DATABASE_URL_SERVICE`
- `DATABASE_URL_APP`
- `REAUTH_SIGNING_SECRET`

Optional / integration-specific:

- `DEVASS_AI_ENDPOINT`
- `DEVASS_AI_TOKEN`
- `ENABLE_SHELL_PREVIEW=true` only when intentionally enabling the old shell preview in production

See `app/.env.example`.

## Validation completed here

- 103 TypeScript/TSX source files transpile/syntax-checked with TypeScript 5.8.3: **PASS**
- missing internal alias-import scan: **PASS (0 missing)**
- ZIP source tree uses normal UTF-8 files
- no real environment secret file is included

## External quality gate still required

The current execution sandbox could not fetch the npm dependency graph, so these commands could not honestly be marked PASS here:

```bash
cd app
npm ci
npm run doctor
npm run lint
npm run typecheck
npm run build
```

Live database/RLS regression testing also requires a configured disposable/staging PostgreSQL database.

## External production integrations still required

1. PostgreSQL provisioning with `service_role` and `app_user`
2. Apply canonical migrations `001...015`
3. Email delivery provider for password reset + email verification
4. Shared Redis/Upstash-style rate limiting before horizontal deployment
5. DevAss production AI provider
6. Private file/object storage with signed URLs
7. Payment/escrow integration when Phase 2 payment architecture is approved
8. Production observability + staged load testing (p95/p99, errors, DB connections, CPU, memory, AI latency)
9. Final approved DevBridge logo asset if replacing the safe code-based mark

## Demo entry points

After dependencies are installed, the frontend can be explored without database credentials:

- `/demo/student/feed`
- `/demo/startup/dashboard`
- `/demo/recruiter/dashboard`
- `/demo/admin/admin`

## Next exact action

Treat this ZIP as the new source-of-truth checkpoint. On any networked development machine, run the npm quality gate above. If it passes, provision a staging PostgreSQL database and execute migration/RLS/auth regression tests. Only after those infrastructure checks should the build be called production-ready.
