Below is a **UI-only sprint plan** to **regenerate all screens** so they contain **MVP functionality only** (all non‑MVP modules removed), with clear deliverables per sprint. This is written so a design/dev team can implement in **Vue + Tailwind** (and/or update Figma) route-by-route.

---

# UI MVP Regeneration — Sprint Breakdown (MVP Screens Only)

## Sprint 0 — UI Foundation + Layout System (All Portals)

**Goal:** Establish the shared UI skeleton so every later screen is consistent and tenant-aware.

### Routes delivered

- None (framework/layout work)

### UI Deliverables

- Global design tokens + Tailwind theme variables:
  - `--tenant-primary`, `--tenant-logo-url`, `--tenant-name`
- Base layouts:
  1. **Public/Tenant Auth Layout** (minimal header/footer)
  2. **Tenant App Layout** (sidebar + topbar) for Admin/Instructor/Student
  3. **Super Admin Layout** (separate brand, not tenant-themed)
- Core components (MVP only):
  - Button, Input, Select, Textarea, Modal, Drawer (optional), Toast
  - Table (pagination), Badge (status), Tabs (optional)
  - Empty states (no data), Loading states, Error state blocks
- Route guards UX stubs:
  - Unauthorized (403-style)
  - Not Found (404)
  - Tenant Suspended screen template

### Acceptance criteria

- Tenant theme can be injected and reflected globally (colors/logo/name).
- Layouts do not contain any non‑MVP nav items (Calendar/Reports/Forum/Certificates/Points/etc).

---

## Sprint 1 — Auth + Tenant Context + Suspension (Tenant-Facing)

**Goal:** Enable core access flows and tenant-level gating.

### Routes delivered (UI)

- Tenant login: `/{tenant}/login` (or tenant root login screen)
- Signup (tenant user via invite link): `/{tenant}/accept-invite`
- Forgot/reset password pages (if in MVP)
- Tenant suspended screen (shown for any tenant route): `/{tenant}/suspended` (or middleware view)

### UI Tasks

- Login form (email/password)
- Invite acceptance flow UI:
  - “Invite valid” → set password → create account
  - “Invite expired/used” error state
- Forgot password + reset password forms (if included)
- Tenant suspended page (matches provided design intent)

### Acceptance criteria

- All tenant pages display tenant branding.
- Suspension page blocks access cleanly without exposing non-MVP options (no support chat systems beyond a link).

---

## Sprint 2 — Super Admin Console (Tenants + Plans Limits Only)

**Goal:** Build only the MVP Super Admin surfaces.

### Routes delivered (UI)

- `/super/tenants`
- `/super/tenants/:tenantId`
- `/super/plans`
- `/super/plans/:planId`

### UI Tasks

- Tenants list:
  - Search input + filters (status, plan)
  - Tenant rows: name, subdomain, status, plan, users count (if available)
- Tenant detail:
  - Tenant summary (subdomain, plan, status)
  - Suspend/Activate actions + confirmation modal
  - “Create tenant invite link” action + copy-to-clipboard modal
- Plans list/detail:
  - Display plan limits (max users, max courses, storage quota)
  - If editing limits is allowed: simple edit form + save

### Acceptance criteria

- No platform analytics modules (MRR/growth charts/system health/audit logs) present.
- “Add tenant” flow is only via **invite link** (MVP).

---

## Sprint 3 — Tenant Admin Portal (Users + Settings + Notifications)

**Goal:** Deliver tenant administration essentials (no bulk tools, no exports).

### Routes delivered (UI)

- `/admin` (simple dashboard shell)
- `/admin/users`
- `/admin/users/invite`
- `/admin/users/:userId`
- `/admin/settings`
- `/admin/notifications`

### UI Tasks

**Admin Dashboard (`/admin`)**

- Minimal MVP cards + quick links:
  - Users count, courses count, subscription status, usage warning banner (if provided by API)
  - Buttons linking to Users / Billing / Settings / Notifications

**Users**

- Users list table:
  - Search/filter by role/status
  - Row actions: view details
- Invite user modal/page:
  - Full name, email, role (Student/Instructor/Admin)
  - Toggle: “Send invitation email” (optional)
  - Generates invite link (display + copy)
- User details:
  - Edit role (RBAC)
  - Deactivate/Activate user
  - Reset password action can be omitted or simplified (if not in MVP)

**Settings**

- Organization name
- Logo upload
- Primary color picker
- Live preview panel

**Notifications**

- Notification list + unread badge + mark read/mark all read

### Acceptance criteria

- Remove: Export CSV, bulk invite, audit access logs, reports modules.
- Invite flows are **tenant-scoped** and clearly state membership is for this tenant only.

---

## Sprint 4 — Tenant Billing + Usage Limits (Subscription Only)

**Goal:** Provide tenant subscription management and limit visibility (MVP).

### Routes delivered (UI)

- `/admin/billing`
- `/admin/billing/limits`

### UI Tasks

- Billing overview:
  - Plan name, status, renewal date
  - Buttons:
    - “Manage Billing” (Stripe customer portal link)
    - “Upgrade Plan” (if applicable → Stripe checkout/portal)
- Limits page/tab:
  - Usage vs limit:
    - Active users
    - Courses count
    - Storage used
  - Limit reached banner + CTA to upgrade (routes to billing manage)
  - Friendly blocking messages (for when API denies actions due to limits)

### Acceptance criteria

- No platform revenue analytics.
- Limits UI must map to actual enforceable limits only (users/courses/storage).

---

## Sprint 5 — Instructor Portal (Courses + Builder + Lesson Editor MVP Types)

**Goal:** Enable instructors to create/publish courses with MVP lesson types only.

### Routes delivered (UI)

- `/instructor/courses`
- `/instructor/courses/new`
- `/instructor/courses/:courseId/settings`
- `/instructor/courses/:courseId/builder`
- `/instructor/courses/:courseId/lessons/:lessonId`
- `/instructor/courses/:courseId/preview` (optional)

### UI Tasks

**Courses list**

- Table/cards with filters (status/category/level)
- Create course CTA

**Create course**

- Simple form (title, description, category, level, thumbnail)
- Save → redirect to settings/builder

**Course settings**

- Metadata + status (Draft/Published/Archived)
- Publish validation messaging (needs ≥1 section and ≥1 lesson)
- Pricing field for course purchase (EGP) if required for selling

**Course builder**

- Section/module CRUD + ordering (drag/drop or up/down controls)
- Lesson CRUD + ordering within section
- Lesson type selector limited to:
  - Text
  - Video (URL)
  - Quiz
  - Resource/PDF
  - Assignment

**Lesson editor**

- Text lesson: rich text editor
- Video lesson: URL input + preview
- Resource/PDF: file upload + list of assets + download toggle
- Quiz: build MCQ + True/False only; passing score; single attempt label
- Assignment: configure submission type(s) allowed (file/text/structured questions)

### Acceptance criteria

- Remove: direct video upload, captions, duration detection, quiz import CSV/Excel, time limit, shuffle, open-ended questions, points/xp, reports.

---

## Sprint 6 — Student Portal (Catalog → Purchase → Learning Player → Quiz/Assignment)

**Goal:** Deliver the full learner journey including course purchase (EGP) and learning experience.

### Routes delivered (UI)

- `/catalog`
- `/courses/:courseId`
- `/my-learning`
- `/learn/:courseId`
- `/learn/:courseId/lessons/:lessonId`
- `/learn/:courseId/quizzes/:lessonId/attempt`
- `/learn/:courseId/quizzes/:lessonId/results`
- `/learn/:courseId/completed`
- `/notifications` (if shared)

### UI Tasks

**Catalog**

- Search + basic filters (category, level)
- Course cards:
  - Title, thumbnail, short description, price (EGP)
  - Remove ratings/reviews/testimonials completely

**Course details**

- Course outline (sections/lessons)
- Price (EGP) + “Buy / Enroll” CTA
- Remove: certificate promises, money-back guarantee, testimonials, star ratings

**Checkout handling**

- Post-checkout success page (optional) that routes to `/my-learning` or `/learn/:courseId`
- Cancel page (optional) back to course

**My Learning**

- Enrolled courses list
- Resume last lesson

**Player**

- Sidebar outline
- Next/previous navigation
- Complete lesson action
- Resource downloads
- Assignment submission UI:
  - upload file / text submission / structured answers
  - view submission status
- Quiz attempt/results UI:
  - single attempt enforcement messaging
  - results review (correct/incorrect)

**Completion**

- Course completed summary (no certificate)

**Notifications**

- Student notifications list and unread badge

### Acceptance criteria

- Remove: points/xp displays, certificates, forum/community, calendar/events, ratings.
- Purchase flow is clear and immediate: pay → auto-enroll → start learning.

---

## Sprint 7 — UI Hardening Pass (MVP Polish + De-NonMVP Audit)

**Goal:** Ensure nothing non‑MVP remains and UX is consistent and shippable.

### Scope

- All routes above

### UI Tasks

- Global audit: remove any lingering non‑MVP nav items, labels, icons, tooltips
- Standardize empty/error/loading states across portals
- Consistent “limit reached” and “tenant suspended” handling
- Responsive breakpoints check for major pages (catalog, player, builder)
- Accessibility basics:
  - focus states
  - form errors
  - color contrast for tenant primary

### Acceptance criteria

- A “Non‑MVP Removal Checklist” completed with 0 remaining items:
  - No SSO/2FA/session management
  - No certificates/points/forum/calendar/reports/exports/bulk import
  - No advanced quiz/video pipeline features
  - No payout/earnings UI

---

## Deliverable Summary (What screens exist after MVP regeneration)

Only these top-level nav modules should exist:

- **Super Admin:** Tenants, Plans
- **Tenant Admin:** Dashboard, Users, Billing, Notifications, Settings
- **Instructor:** Courses (+ builder/lesson editor inside), Notifications (optional), Settings (optional minimal)
- **Student:** Catalog, My Learning, Notifications, Profile/Settings (minimal), Player

---

If you want, I can turn this into a **screen inventory spreadsheet** (Route → Screen name → Components → API dependencies → Acceptance criteria) so designers and frontend devs can implement in lockstep.
