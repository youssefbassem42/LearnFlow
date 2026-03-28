## LearnFlow MVP — Screen Inventory (by business + feature requirements)

### 0) Public / Tenant entry (pre-auth)

These support tenant onboarding and tenant-aware access (subdomain-based).

- **Tenant Signup / Create Workspace** (new tenant onboarding)
- **Tenant Branded Landing / Login Gateway** (optional MVP, can redirect to `/login`; shows tenant logo/name)
- **Suspended Tenant Notice** (read-only page explaining suspension + contact/support)

### 1) Authentication & Account (all roles)

Required by the auth spec.

- **Sign up**
- **Log in**
- **Email verification**
  - “Check your email” state
  - “Resend verification email”
- **Forgot password**
- **Reset password**
- **Change password** (inside app)
- **My Profile**
  - View/edit profile
  - Avatar upload

### 2) Core App Shell (role-based layouts)

These are not “pages” by themselves but imply screens for layout + routing.

- **Student app shell** (nav: Catalog, My Learning, Notifications, Profile)
- **Instructor app shell** (nav: Courses, Notifications, Profile)
- **Tenant Admin app shell** (nav: Dashboard, Users, Settings, Billing, Notifications)
- **Super Admin shell** (platform operator nav: Tenants, Plans, etc.)

### 3) Tenant Admin (Tenant foundations + RBAC + billing + limits)

Supports tenant settings, user management, and subscription management.

- **Admin Dashboard** (placeholder modules: active users, courses, enrollments, plan status)
- **User Management**
  - **Users list** (search/filter)
  - **Invite/Create user** (modal or page)
  - **User details** (role assignment, deactivate/reactivate)
- **Tenant Settings**
  - Organization name
  - Logo upload
  - Primary color / branding
- **Billing & Subscription**
  - Current plan + status (trial/active/past_due/canceled)
  - Upgrade/downgrade plan
  - Cancel subscription
  - Billing portal link or embedded management (depending on implementation)
- **Usage Limits / Plan Limits screen** (can be part of Billing)
  - Limits summary (max active users, max courses, storage)
  - “Over limit” explanation + upgrade CTA
- **Notifications Center** (in-app notifications list + mark read)

### 4) Instructor (Course authoring + quiz authoring)

Supports course CRUD, structure, lessons, and publishing rules.

- **Courses List**
  - Create course CTA
  - Status filter (Draft/Published/Archived)
- **Course Create / Edit (Course Settings)**
  - Title, description, thumbnail, category, tags, level
  - Status controls (Draft/Publish/Archive)
  - Publish validation messaging (must have ≥1 section and ≥1 lesson)
- **Course Builder (Sections/Modules + Lessons)**
  - Sections CRUD + ordering
  - Lessons CRUD + ordering
  - Lesson type selector (Text / Video / Quiz)
- **Lesson Editor — Text**
- **Lesson Editor — Video** (URL or upload placeholder depending on MVP)
- **Quiz Builder (inside lesson editor)**
  - Passing score configuration
  - Add/edit questions
  - Question editor:
    - MCQ (single answer)
    - True/False
- **Notifications Center** (in-app notifications list + mark read)

_(Optional but helpful in MVP if time allows)_

- **Course Preview** (what student sees; can be merged into player)

### 5) Student (Learning experience + quizzes + progress)

Supports discovery, enrollment, course player, quiz attempt, and completion tracking.

- **Course Catalog**
  - Search
  - Filters (category, level)
  - Published courses only
- **Course Details**
  - Overview + metadata
  - Enrollment CTA
- **My Learning (Enrolled Courses list)**
  - Progress % per course
  - Resume CTA
- **Course Player**
  - Sidebar lesson list (sections/lessons)
  - Content area:
    - Text lesson view
    - Video lesson view
  - Mark complete (or auto-complete rules)
  - Resume last lesson behavior
- **Quiz Attempt**
  - Single attempt UI
  - Submit
- **Quiz Results + Review**
  - Score, pass/fail
  - Review answers (per question)
- **Course Completion Summary**
  - Completion state, progress 100%
- **Notifications Center** (in-app notifications list + mark read)

### 6) Super Admin (Platform operator)

Supports tenant operations and safety controls.

- **Tenants List** (search/filter)
- **Tenant Details**
  - Tenant metadata
  - Subscription status snapshot
  - Usage snapshot (optional)
  - Actions: suspend / activate
- **Plans Management** (if managed in-app; otherwise can be a placeholder linking to Stripe)
  - Plans list
  - Plan details (limits: users/courses/storage)

### 7) System / Shared utility screens

Needed for quality and edge cases.

- **403 Unauthorized** (RBAC blocked)
- **404 Not Found**
- **500 / Something went wrong**
- **Maintenance / Downtime notice** (optional)
- **Global “Over Plan Limit” blocking screen or modal**
  - Triggered when user attempts blocked action (e.g., create course over limit)

---

### Site Map:

## 1) Route map (URLs)

Assumptions (sensible MVP defaults):

- Tenant context comes from subdomain (`{tenant}.learnflow.com`). Routes below are **path-only**.
- Auth routes are tenant-scoped (except tenant signup which can live on root domain).
- Role areas are namespaced to reduce ambiguity and make RBAC gating straightforward.

### A) Platform / public (root domain: `learnflow.com`)

| Area                         | Route               | Notes                             |
| ---------------------------- | ------------------- | --------------------------------- |
| Marketing / entry (optional) | `/`                 | Can be simple landing or redirect |
| Tenant signup                | `/create-workspace` | Creates tenant + first admin user |

### B) Tenant public (tenant subdomain: `{tenant}.learnflow.com`)

| Area                      | Route                             | Notes                                           |
| ------------------------- | --------------------------------- | ----------------------------------------------- |
| Tenant gateway (optional) | `/`                               | Branded login gateway; can redirect to `/login` |
| Suspended notice          | `/suspended`                      | Shown when tenant suspended                     |
| Auth                      | `/login`                          | Email/password                                  |
|                           | `/signup`                         | If self-serve user signup is allowed            |
|                           | `/verify-email`                   | “Check your email” informational screen         |
|                           | `/verify-email/confirm?token=...` | Token confirmation screen                       |
|                           | `/forgot-password`                | Request reset                                   |
|                           | `/reset-password?token=...`       | Set new password                                |

### C) Shared authenticated (all roles, tenant subdomain)

| Area            | Route                                  | Notes                                      |
| --------------- | -------------------------------------- | ------------------------------------------ |
| Profile         | `/me`                                  | View/edit profile + avatar                 |
| Change password | `/me/security`                         | Change password                            |
| Notifications   | `/notifications`                       | If you choose a shared notifications route |
| Errors          | `/403`, `/404`, `/500`, `/maintenance` | Can be handled by app router as well       |

### D) Student (tenant subdomain)

| Area              | Route                                        | Notes                          |
| ----------------- | -------------------------------------------- | ------------------------------ |
| Catalog           | `/catalog`                                   | Published courses only         |
| Course details    | `/courses/:courseId`                         | Or `:slug` if you have slugs   |
| My Learning       | `/my-learning`                               | Enrolled courses               |
| Course player     | `/learn/:courseId`                           | Player shell                   |
| Lesson deep link  | `/learn/:courseId/lessons/:lessonId`         | Supports resume/next/prev      |
| Quiz attempt      | `/learn/:courseId/quizzes/:lessonId/attempt` | lessonId refers to quiz lesson |
| Quiz results      | `/learn/:courseId/quizzes/:lessonId/results` | After submit                   |
| Course completion | `/learn/:courseId/completed`                 | Summary                        |

### E) Instructor (tenant subdomain)

| Area                      | Route                                             | Notes                   |
| ------------------------- | ------------------------------------------------- | ----------------------- |
| Courses list              | `/instructor/courses`                             | List + filters          |
| Create course             | `/instructor/courses/new`                         | Wizard or simple form   |
| Course settings           | `/instructor/courses/:courseId/settings`          | Metadata + status       |
| Course builder            | `/instructor/courses/:courseId/builder`           | Sections + lessons      |
| Lesson editor             | `/instructor/courses/:courseId/lessons/:lessonId` | Handles text/video/quiz |
| Course preview (optional) | `/instructor/courses/:courseId/preview`           | Student view            |

### F) Tenant Admin (tenant subdomain)

| Area            | Route                   | Notes                        |
| --------------- | ----------------------- | ---------------------------- |
| Dashboard       | `/admin`                | Placeholder modules          |
| Users list      | `/admin/users`          | Search/filter                |
| Invite user     | `/admin/users/invite`   | Could be modal from list     |
| User details    | `/admin/users/:userId`  | Role assignment + deactivate |
| Tenant settings | `/admin/settings`       | Name/logo/color              |
| Billing         | `/admin/billing`        | Subscription status + manage |
| Usage limits    | `/admin/billing/limits` | Can be tab within billing    |
| Notifications   | `/admin/notifications`  | Or reuse `/notifications`    |

### G) Super Admin (platform operator; separate host recommended)

Strong recommendation: **separate host** for platform console (avoids tenant subdomain coupling):

- `admin.learnflow.com` (platform-branded)

| Area           | Route                      | Notes                          |
| -------------- | -------------------------- | ------------------------------ |
| Tenants list   | `/super/tenants`           | Search/filter                  |
| Tenant details | `/super/tenants/:tenantId` | Suspend/activate               |
| Plans          | `/super/plans`             | Read-only or managed in-app    |
| Plan details   | `/super/plans/:planId`     | Limits (users/courses/storage) |

---

## 2) Navigation structure per role

### A) Student nav

**Primary nav**

- Catalog → `/catalog`
- My Learning → `/my-learning`
- Notifications → `/notifications` (badge)

**User menu (avatar)**

- Profile → `/me`
- Security / Change password → `/me/security`
- Log out

**In-context links**

- Course details from catalog card → `/courses/:courseId`
- Player from details/my learning → `/learn/:courseId/lessons/:lessonId` (resume logic)

---

### B) Instructor nav

**Primary nav**

- Courses → `/instructor/courses`
- Notifications → `/notifications` (badge)

**User menu**

- Profile → `/me`
- Security → `/me/security`
- Log out

**In-course secondary nav (tabs)**

- Settings → `/instructor/courses/:courseId/settings`
- Builder → `/instructor/courses/:courseId/builder`
- (Optional) Preview → `/instructor/courses/:courseId/preview`

---

### C) Tenant Admin nav

**Primary nav**

- Dashboard → `/admin`
- Users → `/admin/users`
- Settings → `/admin/settings`
- Billing → `/admin/billing`
- Notifications → `/admin/notifications` (or `/notifications`)

**User menu**

- Profile → `/me`
- Security → `/me/security`
- Log out

**Billing page tabs (recommended)**

- Subscription (default) → `/admin/billing`
- Usage & limits → `/admin/billing/limits`

---

### D) Super Admin nav (platform console)

**Primary nav**

- Tenants → `/super/tenants`
- Plans → `/super/plans`

**User menu**

- Log out
- (Optional) Profile/security if using same auth stack

---

## 3) Screen-to-feature traceability table (MVP coverage)

Legend:

- ✅ = MVP required
- (Opt) = optional / can be placeholder
- “N/A” = not applicable

### A) Tenant + Admin foundations

| Feature requirement                            | Screens / routes                                                     |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| Tenant signup/onboarding ✅                    | `learnflow.com/create-workspace`                                     |
| Tenant settings (name, logo, primary color) ✅ | `/admin/settings`                                                    |
| Tenant suspension/activation (Super Admin) ✅  | `/super/tenants`, `/super/tenants/:tenantId`                         |
| Suspended tenant experience ✅                 | `/{tenant}.learnflow.com/suspended` (+ tenant gateway handles state) |

### B) Authentication

| Feature requirement                   | Screens / routes                                       |
| ------------------------------------- | ------------------------------------------------------ |
| Email/password signup/login/logout ✅ | `/signup`, `/login`                                    |
| Email verification ✅                 | `/verify-email` (check email), `/verify-email/confirm` |
| Forgot/reset/change password ✅       | `/forgot-password`, `/reset-password`, `/me/security`  |
| Profile view/edit + avatar upload ✅  | `/me`                                                  |
| RBAC enforcement on UI routes ✅      | Role-based shells + `/403` fallback (and route guards) |

### C) Course authoring (Instructor)

| Feature requirement                         | Screens / routes                                                                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------ |
| Course CRUD + status ✅                     | `/instructor/courses`, `/instructor/courses/new`, `/instructor/courses/:id/settings` |
| Course metadata ✅                          | `/instructor/courses/:id/settings`                                                   |
| Sections/modules CRUD + ordering ✅         | `/instructor/courses/:id/builder`                                                    |
| Lessons CRUD + ordering ✅                  | `/instructor/courses/:id/builder` + lesson create flows                              |
| Lesson types: Text/Video/Quiz ✅            | `/instructor/courses/:id/lessons/:lessonId` (type-specific editor)                   |
| Publish validation (≥1 section & lesson) ✅ | `/instructor/courses/:id/settings` (publish UI + checklist)                          |

### D) Student learning experience

| Feature requirement                | Screens / routes                                |
| ---------------------------------- | ----------------------------------------------- |
| Course catalog (published only) ✅ | `/catalog`                                      |
| Search + filtering ✅              | `/catalog`                                      |
| Course details + enrollment ✅     | `/courses/:courseId`                            |
| Course player (text/video) ✅      | `/learn/:courseId/lessons/:lessonId`            |
| Lesson completion + progress % ✅  | Player UI + `/my-learning` progress display     |
| Resume last lesson ✅              | `/my-learning` Resume CTA + player banner logic |

### E) Quizzes (MVP)

| Feature requirement                | Screens / routes                                                            |
| ---------------------------------- | --------------------------------------------------------------------------- |
| Question types: MCQ, True/False ✅ | Instructor: quiz builder in `/instructor/courses/:id/lessons/:lessonId`     |
| Passing score config ✅            | Instructor quiz builder screen                                              |
| Auto-grading ✅                    | Student flow: results screen; Instructor: informational                     |
| Single attempt ✅                  | Student: `/learn/:courseId/quizzes/:lessonId/attempt` (locked after submit) |
| Results summary + review ✅        | `/learn/:courseId/quizzes/:lessonId/results`                                |

### F) Notifications (MVP)

| Feature requirement                                              | Screens / routes                                              |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| In-app notification center + unread badge + mark read ✅         | `/notifications` (or role-specific `/admin/notifications`)    |
| Triggers: enrollment confirmed, quiz graded, course completed ✅ | Surfaced in notification list UI; generated by backend events |

### G) Billing (tenant-level SaaS)

| Feature requirement                | Screens / routes                                       |
| ---------------------------------- | ------------------------------------------------------ |
| Stripe subscription integration ✅ | `/admin/billing` (UI)                                  |
| Webhook handling ✅                | Backend-only (no screen)                               |
| Upgrade/downgrade/cancel ✅        | `/admin/billing` (plan selection + cancel)             |
| Usage limit enforcement ✅         | Blocking modal/screen + `/admin/billing/limits`        |
| “Over limit” UX ✅                 | Global “Over plan limit” modal + banner on admin pages |

### H) System / shared utility

| Feature requirement                | Screens / routes                        |
| ---------------------------------- | --------------------------------------- |
| 403 Unauthorized ✅                | `/403` (or router-level)                |
| 404 Not Found ✅                   | `/404`                                  |
| 500 error ✅                       | `/500`                                  |
| Maintenance notice (Opt)           | `/maintenance`                          |
| Global over plan limit blocking ✅ | Modal + link to `/admin/billing/limits` |

---

## Notes for engineering validation (common “gotchas”)

- **Tenant gateway vs direct login:** If you skip `{tenant}/` gateway, ensure `/login` includes tenant branding from subdomain lookup and handles “tenant not found” gracefully.
- **Notifications route:** Prefer **one shared** `/notifications` for all roles unless you need admin-specific filtering; keeps UX consistent.
- **Player deep links:** Use `/learn/:courseId/lessons/:lessonId` so resume and direct linking work cleanly.
- **RBAC:** The namespaces (`/admin`, `/instructor`, `/super`) make it easy to implement route guards and avoid accidental exposure.

If you tell me your chosen frontend router (Next.js App Router vs React Router, etc.), I can output this as an exact route tree + guard rules and post-login redirect matrix by role.
