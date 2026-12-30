# DevBridge Platform

> A structured talent and project collaboration platform that turns skills, evidence, project requirements, and team context into explainable recommendations.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-data%20layer-2D3748?logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-auth%20%26%20data-3ECF8E?logo=supabase)](https://supabase.com/)
[![Status](https://img.shields.io/badge/status-MVP%20complete-success)](#project-status)

DevBridge is a full-stack platform concept for connecting students, developers, mentors, and organizations through structured project collaboration. Instead of treating a profile as a static resume, DevBridge models capability as evidence: skills, completed work, contribution history, availability, interests, and project outcomes.

The product is designed around one central question:

> Given a project, which people are the strongest and most explainable matches—and why?

---

## Contents

- [Why DevBridge](#why-devbridge)
- [Product overview](#product-overview)
- [The multi-ranking system](#the-multi-ranking-system)
- [Ranking dimensions](#ranking-dimensions)
- [Matching lifecycle](#matching-lifecycle)
- [Platform modules](#platform-modules)
- [Architecture](#architecture)
- [Data model](#data-model)
- [Security and trust](#security-and-trust)
- [Developer experience](#developer-experience)
- [Local setup](#local-setup)
- [Project structure](#project-structure)
- [Testing and validation](#testing-and-validation)
- [Roadmap](#roadmap)
- [Recruiter perspective](#recruiter-perspective)

---

## Why DevBridge

Hiring and collaboration tools often reduce people to keyword matches. That creates three problems:

1. **Skills are treated as labels instead of evidence.** A technology listed on a profile does not show whether someone can apply it.
2. **Project requirements are not decomposed.** A project may need a frontend builder, data engineer, product thinker, and communicator—not one generic “developer.”
3. **Recommendations are difficult to trust.** A ranking without an explanation feels arbitrary and can reinforce bias.

DevBridge addresses these problems with a product model that separates:

- what a project needs;
- what a person claims;
- what evidence supports the claim;
- how recent or relevant that evidence is;
- what the user is available and interested in doing;
- what the organization or team actually values.

The result is a platform experience that can be inspected, explained, improved, and eventually evaluated with real outcomes.

---

## Product overview

DevBridge contains experiences for multiple roles:

### Student and developer workspace

- Build a structured profile rather than a list of keywords.
- Create a skill passport with proficiency, evidence, and learning goals.
- Discover projects by skill fit, interest, workload, and growth opportunity.
- Apply to projects with context-specific answers.
- Track applications, notifications, messages, and team activity.
- Maintain a public-facing portfolio of completed work.

### Organization and project workspace

- Create a project brief with goals, required skills, preferred skills, timeline, and team size.
- Review ranked applicants with transparent match explanations.
- Organize projects, applicants, members, and workspace settings.
- Communicate with candidates and collaborators.
- Track project state from discovery to active delivery.

### Platform administration

- Review users and platform activity.
- Monitor project and application records.
- Manage platform settings and operational views.
- Provide an extensible place for moderation, reporting, and trust workflows.

---

## The multi-ranking system

The core product idea is a multi-ranking system rather than a single opaque score.

A single ranking is easy to implement but difficult to trust. DevBridge instead calculates several independent views of fit and then combines them into a final recommendation. This makes the system useful for different decisions:

- **Best overall match:** Who fits the project most strongly?
- **Best skill match:** Who can contribute immediately?
- **Best growth match:** Who will benefit from the project while meeting the baseline?
- **Best collaboration match:** Who is likely to work well with this team?
- **Best availability match:** Who can realistically participate now?
- **Best evidence match:** Who can demonstrate relevant work?

A recruiter or project owner should be able to see the reasons behind a recommendation instead of receiving an unexplained number.

### Conceptual scoring model

The current MVP is structured so the ranking logic can evolve. A production scoring service could use a weighted model such as:

```text
overall =
  0.35 * skill_fit
+ 0.20 * evidence_strength
+ 0.15 * availability_fit
+ 0.10 * interest_alignment
+ 0.10 * collaboration_fit
+ 0.10 * growth_value
```

These weights are intentionally configurable. Different project types should be able to use different weighting profiles.

For example:

- An urgent production project may weight skill fit and availability more heavily.
- A student mentorship project may increase growth value and learning alignment.
- A research project may weight evidence, curiosity, and domain interest.
- A founding team may prioritize collaboration signals and ownership.

The important engineering principle is not the exact formula. It is that the system exposes the components, stores the reasons, and can be evaluated against outcomes.

---

## Ranking dimensions

### 1. Skill fit

Measures how closely a candidate’s verified and self-declared skills map to the project requirements.

Possible inputs:

- required skill coverage;
- preferred skill coverage;
- proficiency level;
- skill recency;
- adjacent or transferable skills;
- missing critical skills.

Example explanation:

> Strong TypeScript and Next.js coverage. Partial match for data visualization. No evidence yet for production observability.

### 2. Evidence strength

Measures whether a claimed capability is supported by real work.

Possible evidence:

- completed projects;
- repository activity;
- deployed demos;
- portfolio case studies;
- assessments;
- peer or mentor validation;
- measurable outcomes.

Evidence should be weighted by relevance, quality, and recency—not just by count.

### 3. Availability fit

Measures whether the candidate can participate within the project’s expected schedule.

Possible inputs:

- weekly availability;
- timezone;
- start date;
- commitment length;
- existing project load;
- response or participation history.

This prevents the platform from recommending a technically perfect match who cannot actually contribute.

### 4. Interest alignment

Measures whether the work matches the person’s stated goals and areas of curiosity.

Interest alignment improves engagement and helps organizations find people who are motivated by the problem—not only by the technology.

### 5. Collaboration fit

Measures team compatibility using explicit, respectful signals:

- preferred working style;
- communication habits;
- role expectations;
- prior collaboration evidence;
- project phase preference;
- feedback and ownership preferences.

This dimension should never become a hidden personality judgment. It is a transparent collaboration-preference match.

### 6. Growth value

Measures whether the project creates a meaningful next step for the candidate while remaining feasible.

Growth value can identify candidates who are not the highest immediate match but have strong adjacent capabilities and a clear learning path.

### 7. Explanation quality

Every ranking should produce a human-readable explanation:

- matched requirements;
- partially matched requirements;
- missing requirements;
- evidence used;
- assumptions;
- confidence level;
- suggested next action.

An explainable recommendation is more useful than a more complex but uninspectable model.

---

## Matching lifecycle

```text
Project brief
    ↓
Requirement extraction
    ↓
Candidate eligibility filters
    ↓
Independent ranking dimensions
    ↓
Weighted recommendation
    ↓
Explanation and evidence panel
    ↓
Application / review / interview
    ↓
Outcome feedback
    ↓
Ranking calibration
```

The feedback loop is important. If a project consistently rejects high-ranked candidates, the platform should capture why. If successful collaborators share a pattern that was not weighted highly, the ranking configuration can improve.

A future version can support:

- recruiter-adjusted weights;
- project-type templates;
- confidence intervals;
- fairness monitoring;
- offline evaluation datasets;
- ranking experiments;
- human override with reason capture.

---

## Platform modules

| Module | Purpose |
|---|---|
| Dashboard | Role-aware summary of projects, applications, activity, and recommendations |
| Discover | Explore people and projects using structured filters |
| Skill Passport | Make skills, evidence, goals, and learning paths visible |
| Projects | Create, browse, edit, and manage project opportunities |
| Applications | Apply, review, shortlist, and track application state |
| Applicants | Compare candidate evidence and ranking explanations |
| Talent | Search and review people by structured capability |
| Workspace | Organize organization-level work and members |
| Messages | Support project communication |
| Notifications | Surface meaningful changes and actions |
| DevAss | Provide a place for assessment and evaluation workflows |
| Admin | Manage users, projects, and platform operations |

---

## Architecture

The MVP uses a Next.js application with a modular application structure.

### Frontend

- Next.js App Router
- React and TypeScript
- Route-grouped platform experiences
- Shared layout and navigation
- Responsive dashboard interfaces
- Reusable UI primitives
- Error, loading, and not-found states

### Backend

- Next.js route handlers for API endpoints
- Prisma data access layer
- Auth and profile workflows
- Project, application, talent, messaging, and notification routes
- Server-side validation boundaries
- Extensible services for ranking and future asynchronous jobs

### Data and infrastructure

- Prisma schema for users, organizations, projects, skills, applications, workspaces, messages, and notifications
- Supabase-compatible integration path for authentication and persistence
- Environment-based configuration
- Netlify/Vercel-friendly deployment direction
- Optional external services for email, search, notifications, and analytics

---

## Data model

The data model is designed around relationships rather than duplicated profile text.

Core entities include:

- **User** — identity, role, profile, and account state
- **Skill** — normalized capability vocabulary
- **UserSkill** — proficiency, evidence, confidence, and recency
- **Project** — problem, goals, constraints, required skills, and lifecycle state
- **ProjectSkill** — required or preferred skill with weight
- **Application** — candidate-to-project relationship and workflow state
- **Organization** — team or company context
- **Workspace** — organization-level collaboration boundary
- **Message** — communication record
- **Notification** — action-oriented activity signal
- **Assessment** — future-ready evaluation record
- **RankingSnapshot** — future-ready explanation and scoring audit record

A production system should preserve ranking snapshots so that a reviewer can understand why a candidate was recommended at a particular point in time.

---

## Security and trust

DevBridge is designed to keep trust visible in the product.

Important principles:

- Validate user input at API boundaries.
- Keep secrets in environment variables or a managed secret store.
- Avoid committing local databases, tokens, or production credentials.
- Separate public profile data from private account data.
- Enforce authorization for organization, project, applicant, and admin operations.
- Log sensitive operations with care.
- Make recommendation explanations inspectable.
- Store human overrides and review reasons.
- Treat ranking as decision support, not an automatic rejection mechanism.

A production deployment should add:

- rate limiting;
- audit logging;
- role-based access control;
- tenant isolation;
- abuse reporting;
- data export and deletion;
- ranking fairness reviews;
- security headers and dependency scanning.

---

## Developer experience

The repository is organized so a contributor can understand the product quickly:

- application routes live under the App Router;
- API routes are grouped by business capability;
- shared components are separated from page-specific UI;
- data access and domain logic can evolve independently;
- project documentation records status and implementation decisions;
- the app includes explicit loading, error, and not-found experiences.

Recommended contribution flow:

1. Read this README and the project status notes.
2. Run the app locally.
3. Explore the dashboard, projects, talent, and application flows.
4. Identify the domain module relevant to your change.
5. Add or update validation and tests.
6. Document user-facing behavior and tradeoffs.
7. Verify the build and lint checks before opening a pull request.

---

## Local setup

Requirements:

- Node.js 20+
- npm
- A PostgreSQL/Supabase project for full persistence
- Optional environment variables for external services

```bash
cd app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production-like check:

```bash
npm run lint
npm run build
```

Use environment variables for database, authentication, email, and third-party integrations. Never commit `.env.local`.

---

## Testing and validation

Current validation focus:

- TypeScript compilation
- ESLint checks
- Route rendering
- API contract review
- Prisma schema review
- Manual role-based navigation
- Empty, loading, and error states

Recommended next test layers:

- unit tests for ranking dimensions;
- fixture-based ranking explanations;
- API integration tests;
- authorization tests;
- accessibility checks;
- end-to-end project application flow;
- ranking calibration and fairness evaluation;
- performance tests for candidate search.

A ranking system should be tested with expected examples:

```text
Given project requirements R and candidate evidence E,
the output should include:
- score by dimension;
- matched requirements;
- gaps;
- evidence references;
- confidence;
- explanation text.
```

---

## Roadmap

### Near term

- Complete persistence-backed authentication
- Add explicit ranking service boundaries
- Add ranking explanation cards
- Add candidate comparison
- Add project requirement templates
- Add test coverage for project and application APIs

### Medium term

- Search and filtering with indexed skills
- Recruiter-configurable weights
- Assessment and evidence verification
- Notifications and messaging hardening
- Organization onboarding
- Role-based permissions and tenant isolation

### Long term

- Outcome-based ranking calibration
- Fairness and bias monitoring
- Human-in-the-loop review workflows
- Skill graph and transferable capability modeling
- Recommendation experiments
- Analytics for project success and candidate growth

---

## Recruiter perspective

DevBridge demonstrates more than UI implementation. It shows the ability to:

- model a multi-role product;
- translate an ambiguous business problem into platform modules;
- design a recommendation system with explainability;
- separate evidence, preferences, requirements, and outcomes;
- build a full-stack Next.js product;
- work with TypeScript, Prisma, Supabase, and API routes;
- think about security, trust, fairness, and future evaluation;
- document architecture and product reasoning clearly.

The strongest part of the project is the product thinking: the platform does not simply say “this candidate scored 87.” It aims to explain what matched, what is missing, what evidence was used, and what action a reviewer should take next.

---

## Status

This repository contains the DevBridge complete MVP foundation and product documentation. Some integrations and ranking intelligence are intentionally designed as extension points so they can be implemented, tested, and evaluated independently.

Built by [Kasipathi Tripurana](https://github.com/Kasi1201).


---

## Visual design system

DevBridge uses a premium product interface direction built around depth, clarity, and evidence.

### Glassmorphism language

The dashboard can use translucent panels with:

- layered dark gradients;
- `backdrop-filter: blur(...)`;
- low-opacity borders;
- soft cyan, violet, and emerald accent glows;
- high-contrast typography;
- clear separation between primary action and supporting evidence.

Glass surfaces are useful here because the product has many information layers: candidate identity, ranking signals, evidence, project requirements, and actions. The visual depth helps users understand which information is a container, which is a signal, and which is an action.

### 3D interface principles

3D effects should support comprehension rather than become decoration:

- ranking cards can lift subtly on hover;
- evidence chips can use depth to indicate verification;
- project cards can respond to pointer position with a restrained perspective tilt;
- score rings can use layered gradients and progress depth;
- empty states can use lightweight spatial illustrations;
- modal panels can enter with a short scale-and-fade transition;
- the most important action should always remain visually stable and accessible.

Recommended motion constraints:

- keep transitions between 150ms and 350ms;
- respect `prefers-reduced-motion`;
- never hide essential content behind animation;
- avoid continuous motion on dense data tables;
- use color and depth consistently across states.

### Candidate comparison wireframe

```text
┌──────────────────────────────────────────────────────────────┐
│ Project: AI Recovery Dashboard              [Edit requirements]│
├───────────────────────┬──────────────────────────────────────┤
│ Ranked candidates     │ Selected candidate                   │
│                       │                                      │
│ 01  A. Kumar  91      │ 91 Overall Match                     │
│     Skill 94  Evidence 88│ Strong TypeScript + AI evidence   │
│                       │                                      │
│ 02  S. Rao    87      │ Skill fit       ██████████ 94         │
│     Skill 90  Evidence 82│ Evidence        █████████  88       │
│                       │ Availability    ████████   80         │
│ 03  M. Das    84      │ Collaboration  █████████  86          │
│                       │                                      │
│                       │ [View evidence] [Message] [Shortlist] │
└───────────────────────┴──────────────────────────────────────┘
```

This layout keeps the ranking list, explanation, evidence, and next action visible in one decision surface.

### Design tokens

| Token | Direction |
|---|---|
| Background | Deep navy/charcoal gradient |
| Primary accent | Electric cyan for trust and action |
| Secondary accent | Violet for intelligence and discovery |
| Success | Emerald for verified evidence and progress |
| Warning | Amber for gaps, review, or incomplete evidence |
| Surface | Translucent dark glass with subtle border |
| Radius | 16–28px for cards, 999px for pills |
| Shadow | Soft layered shadow plus accent glow |
| Motion | Short, purposeful, reduced-motion aware |

---

## Ranking and interface relationship

The visual system mirrors the recommendation system:

```mermaid
flowchart LR
    A[Project requirements] --> B[Candidate filters]
    B --> C[Skill fit]
    B --> D[Evidence strength]
    B --> E[Availability fit]
    B --> F[Interest alignment]
    B --> G[Collaboration fit]
    B --> H[Growth value]
    C --> I[Explainable ranking card]
    D --> I
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J[Evidence panel]
    I --> K[Reviewer action]
```

The design goal is to make the ranking visible as a set of understandable signals. A user should feel that the interface is revealing reasoning—not hiding a decision behind a glossy number.

## Frontend quality bar

A polished DevBridge release should be judged on:

- visual hierarchy before visual effects;
- responsive behavior on laptop, tablet, and mobile;
- keyboard navigation and focus states;
- readable contrast on translucent surfaces;
- predictable loading and error states;
- accessible labels for ranking and evidence;
- motion that improves orientation;
- consistent spacing, radii, shadows, and color semantics.

The result should feel premium because it is coherent and useful, not because it contains the maximum number of effects.
