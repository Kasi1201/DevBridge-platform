# DevBridge — Start Here

This ZIP is a continuation-ready **complete MVP product checkpoint** built from the Phase 1B recovery source.

## What is included

### Public experience
- Premium DevBridge landing page
- Sign in
- Sign up with Builder / Organization account choice
- Forgot/reset password UI
- Onboarding for student/builders
- Onboarding for startups/organizations
- Interactive no-database product demo

### Builder / student experience
- Builder feed/dashboard
- Project discovery
- Applications pipeline
- Project workspace / task board
- Digital Industry Skill Passport
- Multidimensional IRRS presentation
- Messages interface
- Notifications
- Builder profile
- Settings/security surface
- DevAss AI interface

### Startup / organization experience
- Organization dashboard
- Project pipeline
- Project creation/scoping wizard
- Applicants
- Talent search
- Team / organization roles
- Project detail
- Messages
- Notifications
- DevAss AI

### Recruiter experience
- Talent discovery
- Applicant/project surfaces
- Verified builder profile / Skill Passport concepts
- Messages and DevAss AI

### Admin experience
- Platform overview
- Users
- Projects
- Trust/security settings
- Server-side admin guard
- Admin API with re-auth required for account suspension/ban

### Backend/API foundation
- Existing secure custom authentication retained
- Session cookies + hashed tokens
- Password hashing
- Login lockout
- Rate limiting foundation
- Password reset + email verification token primitives
- Re-authentication tokens
- Student/organization onboarding APIs
- Current-user API
- Profile API
- Project list/create/detail/update APIs
- Applications list/create/status APIs
- Talent search API
- Notifications API
- Messages API for existing conversations
- Workspace read + task create/update APIs
- Organization API
- Public Skill Passport API
- Admin stats/users APIs
- DevAss AI provider adapter endpoint

### Database/security
- Canonical migration chain is `/db/migrations`
- `/supabase/migrations` remains reference-only and must not be applied to the same database
- Granular RLS hardening retained
- RLS recursion repair retained
- Added `015_manage_project_permission.sql` to align delegated project management permissions
- Service-role operations have explicit application authorization checks
- Sensitive admin user-status changes require recent re-authentication

## Interactive demo

The product can be visually explored without database credentials after dependencies are installed:

- `/demo/student/feed`
- `/demo/startup/dashboard`
- `/demo/recruiter/dashboard`
- `/demo/admin/admin`

The demo uses illustrative content. It is intentionally separated from production authentication/data.

## Production environment

Copy `app/.env.example` to your deployment environment and provide real values for:

- `DATABASE_URL_SERVICE`
- `DATABASE_URL_APP`
- `REAUTH_SIGNING_SECRET`

For DevAss AI production responses also configure:

- `DEVASS_AI_ENDPOINT`
- `DEVASS_AI_TOKEN`

### DevAss provider contract

DevBridge sends a server-to-server POST to `DEVASS_AI_ENDPOINT` with a Bearer token and JSON shaped like:

```json
{
  "assistant": "DevAss AI",
  "userId": "uuid-or-null",
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "context": { "surface": "devass", "projectId": "optional-uuid" }
}
```

The provider should return:

```json
{ "text": "assistant response" }
```

This keeps the DevAss interface provider-neutral and avoids placing model API secrets in browser code.

## Canonical database migration order

Apply only:

`db/migrations/001...015`

Do not mix the `/supabase/migrations` reference chain into the same database.

The PostgreSQL deployment must already provide the `app_user` and `service_role` roles expected by the GRANT statements. `service_role` must be configured as the controlled privileged runtime role and `app_user` as the RLS-enforced role.

## Quality commands

From `app/`:

```bash
npm ci
npm run doctor
npm run lint
npm run typecheck
npm run build
npm run dev
```

This build environment could not fetch npm packages from the public registry, so a real dependency install/build was not falsely marked as passing here. Source-level validation was performed instead and documented in the completion report.

## Production work still required before public launch

These are infrastructure integrations, not missing product screens:

1. Provision PostgreSQL roles/database and run migrations on a disposable staging DB first.
2. Connect an email provider for password reset and email verification delivery.
3. Replace in-memory rate limiting with Redis/Upstash or equivalent shared storage before horizontal scaling.
4. Connect a production DevAss AI provider.
5. Connect private file/object storage and signed download/upload URLs.
6. Add payment/escrow only when the Phase 2 payment architecture is approved.
7. Run staged load testing and monitor p95/p99 latency, errors, DB connections, CPU, memory and AI latency.
8. Supply the final approved DevBridge logo asset if desired; the code-based wordmark is intentionally safe and functional.

## Founder workflow

You do not need Git/GitHub for your preferred workflow.

Keep this ZIP as a checkpoint. For future work, give the whole ZIP to one AI coding tool at a time, require it to update `PROJECT_STATUS.md`, and create a new ZIP after each stable milestone.
