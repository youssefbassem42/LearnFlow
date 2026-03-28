## Sprint 0 — Foundation & DevOps (Project skeleton)

### Front-End

- Vue app scaffold (router, layouts per portal)
- Tailwind + design system primitives (buttons, inputs, modals, toasts)
- Tenant-aware app shell (reads tenant from host; placeholder theme variables)

### Back-End

- Express API scaffold: routing modules, middleware structure
- Postgres schema baseline + migrations tooling
- Redis integration (rate limiter, token storage)
- Mongo integration (notifications collection)
- Global error handler + validation framework (e.g., Zod/Joi)
- Tenant resolution middleware (subdomain → tenant)

### DevOps

- Docker compose: api + web + postgres + redis + mongo
- GitHub Actions:
  - lint + tests
  - build Docker images
  - run migrations on deploy (environment dependent)

---

## Sprint 1 — Tenants, Auth, RBAC, Suspension UX

### Front-End

- Auth screens: login, signup, forgot/reset
- Portal route guards (role-based)
- Suspended tenant page (“workspace disabled”)
- Basic profile page (view/edit minimal)

### Back-End

- Tenant table + create tenant flow (normal signup)
- User model + password hashing + email verification tokens (optional)
- Session/auth strategy (JWT + refresh in Redis recommended)
- RBAC middleware + policy checks per route group
- Tenant suspension flag + enforcement middleware

---

## Sprint 2 — Super Admin Console (tenants + plans + tenant invite link)

### Front-End

- `/super/tenants` list + search/filter
- `/super/tenants/:tenantId` details + suspend/activate
- `/super/plans` + `/super/plans/:planId` (limits view/edit)
- “Add new tenant” → generate invite link UI

### Back-End

- Super-admin authentication + platform-only tenant resolution
- Tenants APIs:
  - list/search/filter
  - details
  - suspend/activate
- Plans/limits APIs (stored in Postgres as “plan limits mirror”)
- Tenant invite link:
  - create token (hashed), expiry, single-use
  - accept invite → tenant signup flow

---

## Sprint 3 — Tenant Admin: Users + Invites + Theme Settings

### Front-End

- `/admin/users` list + filters + pagination
- Invite modal/page (like UI): full name, email, role, send email toggle
- `/admin/users/:userId` role assignment + deactivate
- `/admin/settings` org name/logo/color + real-time preview

### Back-End

- Tenant user management APIs (scoped by tenantId)
- Invite system:
  - create invite (tenantId + role)
  - accept invite → signup within tenant
  - email delivery integration (SendGrid/etc. or stub)
- Theme settings storage + tenant bootstrap payload endpoint
- Storage upload for logo/avatar (see Sprint 4 for full uploads)

---

## Sprint 4 — Instructor Course Authoring (Courses, Sections, Lessons + Assets)

### Front-End

- `/instructor/courses` list + create
- Course settings page (metadata + status)
- Course builder (sections/modules CRUD + ordering)
- Lesson editor shell with type switch:
  - Text editor
  - Video URL
  - Resource/PDF asset attach UI
- “Preview as student” basic flow (optional)

### Back-End

- Course CRUD + status transitions + publish validation
- Sections/modules + ordering (position field)
- Lessons CRUD + ordering + polymorphic lesson content model
- File upload system for PDFs/thumbnails:
  - Prefer presigned upload to object storage (S3/MinIO)
  - Store metadata in Postgres (size, mime, path, tenantId)
- Enforce plan limits: max courses + storage quota (block uploads)

---

## Sprint 5 — Student Catalog + Course Purchase + Enrollment

### Front-End

- `/catalog` search/filter + course cards (price in EGP)
- `/courses/:courseId` details + “Buy / Enroll”
- Checkout redirect handling (success/cancel pages)
- `/my-learning` list + resume CTA

### Back-End

- Public catalog endpoints (published only, tenant-scoped)
- Course pricing fields (EGP integer stored in smallest unit)
- Stripe Checkout for course purchase:
  - create checkout session
  - webhook `checkout.session.completed`
  - idempotency: store processed event IDs
- Purchase record + auto-enrollment creation
- Enrollment APIs + permissions checks (must be enrolled to access `/learn/*`)

---

## Sprint 6 — Learning Player + Progress + Quizzes

### Front-End

- Course player shell: sidebar outline + next/prev + resume
- Lesson rendering:
  - text
  - video embed
  - resource download
- Quiz attempt UI + results UI (single attempt)
- Completion UX: `/learn/:courseId/completed`

### Back-End

- Progress tracking:
  - lesson completion
  - last visited lesson
  - course progress %
- Quiz engine:
  - question models (MCQ single answer, True/False)
  - passing score
  - auto-grade and store results
  - single attempt enforcement
- Notifications triggers:
  - enrollment confirmed
  - quiz graded
  - course completed

---

## Sprint 7 — Assignments + Manual Grading + Notifications Center + Tenant Subscription Billing

### Front-End

- Assignment lesson UI:
  - submit file/text/structured
  - submission status view
- Instructor grading UI (basic):
  - submissions list
  - grade + feedback publish
- Notifications center UI (admin/instructor/student variants)
- Tenant Admin billing pages:
  - `/admin/billing` subscription status + manage CTA
  - `/admin/billing/limits` usage visualization + warnings banners

### Back-End

- Assignment data model:
  - assignment lesson config (allowed types)
  - submission storage (file/text/answers JSON)
  - grading (score, feedback, gradedAt, gradedBy)
- Subscription billing (Stripe Billing) for tenants:
  - create customer + start subscription Checkout
  - customer portal link
  - webhooks: subscription created/updated/canceled, invoice paid/failed
- Usage calculations:
  - active users count
  - active courses count
  - storage used from uploaded asset sizes
- Notifications triggers:
  - assignment graded
  - invoice paid/failed
  - usage warning thresholds

---

## Sprint 8 — Hardening, QA, Security, Release

### Front-End

- Empty states + error states polish (limit reached, suspended, unauthorized)
- Loading states, retry UX
- Basic accessibility pass

### Back-End

- Tenant isolation audit (tests for cross-tenant leakage)
- Security hardening:
  - webhook signature verification
  - input validation everywhere
  - rate limiting on auth + checkout endpoints
- Observability:
  - structured logging + request IDs
  - health checks

### DevOps

- Production Dockerfiles, env configs
- CI pipeline: run migrations + seed plans
- Release checklist + rollback plan

---

# C) Notes / Defaults I’m assuming (tell me if you want changes)

- **Postgres multi-tenancy**: shared schema with `tenant_id` on all tenant-owned rows.
- **Course currency**: EGP only for MVP; store money as integer (piastres) + currency code.
- **Storage**: recommend S3-compatible (MinIO in Docker, S3 in prod). If you prefer local disk for MVP, we can—but quotas become less reliable.
- **Student payments**: Stripe Checkout + webhook-driven fulfillment (auto-enroll).
- **Tenant subscription**: Stripe Billing + Customer Portal for manage.
