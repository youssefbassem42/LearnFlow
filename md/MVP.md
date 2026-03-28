## I understand the updated LearnFlow context

You’re building a **multi-tenant LMS SaaS** with **subdomain-based tenancy** (`{tenant}.learnflow.com`) and **separate portals** for Super Admin, Tenant Admin, Instructor, and Student. Monetization is now **dual**:

1. **Tenant subscription billing** (LearnFlow earns subscription revenue)
2. **Student course purchases** (courses are “tenant records”; **in MVP LearnFlow still collects all payments into its Stripe account**, but logically revenue is attributable per-tenant; later you’ll move to Stripe Connect).

Tech stack is fixed: **Node.js + Express**, **PostgreSQL**, **MongoDB** (unstructured), **Redis** (cache/ephemeral), **Vue + Tailwind**, **Docker**, **GitHub Actions pipelines**.

---

# A) MVP Full Features Document (Updated)

## 1) Tenancy & Portals

### 1.1 Subdomain tenancy (P0)

- Tenant resolved from request host: `{subdomain}.learnflow.com`
- Every API request attaches `tenantContext` (tenantId + status + theme)
- Strict isolation enforced server-side:
  - Every Postgres query scoped by `tenant_id`
  - MongoDB docs include `tenantId` and are always filtered
  - Storage paths are tenant-scoped (e.g., `tenant/{tenantId}/...`)

### 1.2 Tenant status controls

- Tenant can be `ACTIVE` or `SUSPENDED`
- When suspended:
  - All tenant portal routes show **“workspace disabled”** page (like UI)
  - API blocks with consistent error shape (e.g., `TENANT_SUSPENDED`)

### 1.3 Tenant branding / theme

- Tenant Admin can set:
  - Organization name
  - Logo (upload)
  - Primary color
- Theme is loaded on **every route** based on tenant context (UI + metadata)

---

## 2) Authentication & RBAC

### 2.1 Auth (email/password)

- Signup/login/logout
- Email verification (MVP recommended; can be toggle-able)
- Forgot/reset password
- Profile view/edit + avatar upload
- “Deactivate user” blocks login

### 2.2 RBAC (P0)

Roles:

- `SUPER_ADMIN` (platform-level)
- `TENANT_ADMIN`
- `INSTRUCTOR`
- `STUDENT`

Rules:

- Super Admin accesses only `/super/*` and platform APIs
- Tenant Admin accesses `/admin/*`
- Instructor accesses `/instructor/*`
- Student accesses `/catalog`, `/courses/*`, `/learn/*`, `/my-learning`, etc.

---

## 3) Super Admin Console

Routes (as you listed):

- `/super/tenants`
  - List/search/filter tenants (status, plan)
- `/super/tenants/:tenantId`
  - View tenant details
  - Suspend/activate tenant
- `/super/plans` (managed in Stripe; optionally mirrored in DB)
  - View list of plans and limits
- `/super/plans/:planId`
  - View/edit limits (users/courses/storage) **in-app** (recommended for MVP) while pricing stays in Stripe

Also:

- **Create tenant invite link**: Super Admin generates invite link that leads to tenant signup flow.

---

## 4) Tenant Admin Portal

Routes:

- `/admin` dashboard placeholder modules
- `/admin/users` list + search/filter + status
- `/admin/users/invite` invite modal/page
- `/admin/users/:userId` role assignment + deactivate
- `/admin/settings` org name/logo/color
- `/admin/billing` subscription status + manage
- `/admin/billing/limits` usage & limit warnings
- `/admin/notifications` (or reuse unified `/notifications`)

Key flows:

### 4.1 Invite links (tenant-scoped)

- Tenant Admin can invite users by email + role
- Special case: **invite instructors to join tenant only** via secure link
- Invite link properties:
  - token (random, hashed in DB)
  - tenantId fixed
  - role fixed
  - expiry + single-use

### 4.2 Billing & limits

- View current plan, renewal, payment status
- Manage subscription via Stripe hosted pages (Customer Portal) or Checkout
- Usage limit enforcement (P0):
  - Block actions when exceeding plan limits (create user/course/upload storage)

---

## 5) Instructor Portal (Course Authoring)

Routes:

- `/instructor/courses` list + filters
- `/instructor/courses/new` create course
- `/instructor/courses/:courseId/settings` metadata + status
- `/instructor/courses/:courseId/builder` sections/modules + lesson ordering
- `/instructor/courses/:courseId/lessons/:lessonId` lesson editor (types below)
- `/instructor/courses/:courseId/preview` optional

### 5.1 Course model

- Status: Draft / Published / Archived
- Metadata: title, description, thumbnail, category, tags, level
- Publish validation:
  - must have ≥ 1 section and ≥ 1 lesson
  - must have price set (EGP) if paid course is required to enroll

### 5.2 Lesson types (MVP+)

- Text/Article (rich text)
- Video (YouTube/Vimeo URL for MVP; direct upload optional later)
- Quiz (MCQ single answer + True/False, auto-graded)
- **Resource / PDF download**
  - Lesson can include downloadable assets (PDF)
- **Assignment**
  - Submission types:
    - File upload
    - Text submission
    - Structured questions (simple form fields)
  - Grading:
    - Manual grading by instructor for file/text/structured
    - Auto grading only applies to quiz lessons

---

## 6) Student Experience

Routes:

- `/catalog` published courses only + search/filter
- `/courses/:courseId` course details + price + enroll/buy
- `/my-learning` enrolled courses, resume
- `/learn/:courseId` course player
- `/learn/:courseId/lessons/:lessonId`
- `/learn/:courseId/quizzes/:lessonId/attempt`
- `/learn/:courseId/quizzes/:lessonId/results`
- `/learn/:courseId/completed`

Core behaviors:

- Paid course purchase → **auto-enroll** on payment success
- Lesson completion tracking + course progress %
- Resume last lesson
- Quiz single attempt (MVP) + results review
- Assignment submission + view grade/feedback when published

---

## 7) Payments (Stripe)

### 7.1 Tenant subscription billing (LearnFlow revenue)

- Stripe Billing for plans (monthly/yearly)
- Tenant Admin can:
  - start subscription
  - upgrade/downgrade/cancel
  - see limits and status
- Webhooks:
  - signature verification + idempotency
  - sync subscription status into Postgres

### 7.2 Student course purchases (Tenant’s course, but MVP collected by LearnFlow Stripe)

- Course price set by tenant (EGP)
- Payment via Stripe Checkout
- Webhooks handle:
  - `checkout.session.completed` ⇒ create purchase record + enroll student
- No refunds/coupons/guarantees for MVP

> Important MVP note: money sits in LearnFlow Stripe account, but we still record `tenantId` on purchase for reporting and future migration to Connect.

---

## 8) Notifications (MongoDB)

- In-app notification center + unread badge + mark read
- Triggers (minimum):
  - enrollment confirmed (after free enroll or paid checkout)
  - quiz graded (auto)
  - assignment graded (manual)
  - course completed
  - subscription events (payment failed, renewed)
  - usage warnings (near limits)

---

## 9) Non-functional / Platform

- Consistent error shape across API
- Rate limiting (Redis)
- Upload size limits + tenant storage quota
- Audit logs (Mongo) for key admin actions (optional but recommended)
- CI/CD: GitHub Actions build/test, Docker images, migrations

---

# B) Sprint Plan (Front-End + Back-End Tasks)

Below is a practical **8-sprint MVP plan** (assume ~2 weeks/sprint). If you want fewer sprints, we can compress by increasing scope per sprint.

---
