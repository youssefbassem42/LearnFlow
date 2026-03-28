# Design System Specification: The Architectural Flow

## 1. Overview & Creative North Star

### The Creative North Star: "The Cognitive Canvas"

This design system rejects the cluttered, "dashboard-heavy" aesthetic typical of legacy LMS platforms. Instead, it adopts **The Cognitive Canvas**—a philosophy that treats the user interface as a high-end editorial space. We prioritize mental clarity through intentional white space, sophisticated tonal layering, and an "Invisible UI" approach.

To break the "SaaS template" look, we move away from rigid boxed grids. We use **intentional asymmetry** (e.g., wide margins for content vs. condensed sidebars for utility) and **overlapping depth** to make the platform feel like a bespoke digital workspace rather than a database entry tool.

---

## 2. Color & Tonal Surface Theory

Our palette is rooted in the Action Blue (`#2563EB`) but executed through a sophisticated Material 3 logic to ensure the "Trustworthy and Efficient" vibe isn't just a flat blue—it's a multi-dimensional environment.

### The "No-Line" Rule

**Strict Mandate:** 1px solid borders for sectioning are prohibited.

Structural boundaries must be defined solely through background color shifts or subtle tonal transitions. For example, a `surface-container-low` side navigation bar sitting against a `surface` main content area provides enough contrast to define space without the "visual noise" of a stroke.

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers—like stacked sheets of frosted glass.

- **Base Layer:** `surface` (#f8f9ff) – The expansive canvas.

- **Sectioning:** `surface-container-low` (#eff4ff) – Used for large layout blocks.

- **Interactive Cards:** `surface-container-lowest` (#ffffff) – Used to "lift" content off the page naturally.

- **Prominent Overlays:** `surface-container-high` (#dce9ff) – Reserved for active states or secondary drawers.

### The "Glass & Gradient" Rule

To inject "soul" into the B2B aesthetic:

- **CTAs:** Use a subtle linear gradient from `primary` (#004ac6) to `primary-container` (#2563eb) at a 135° angle.

- **Floating Elements:** Use `surface_container_lowest` at 80% opacity with a `backdrop-filter: blur(12px)` to create a frosted glass effect for headers or floating action menus.

---

## 3. Typography: Editorial Authority

We use **Inter** not just for legibility, but as an architectural element. High contrast in scale creates a sense of hierarchy that guides the eye effortlessly.

- **Display Scale (`display-lg` to `display-sm`):** Reserved for data storytelling and dashboard hero states. Use a `letter-spacing: -0.02em` and a `font-weight: 700` to create a compact, authoritative "impact."

- **Headline & Title:** Used for module names and course titles. Always pair a `headline-md` Course Title with a `label-md` "Status Badge" to create high-contrast information density.

- **The Body-Label Relationship:** Use `body-md` for primary content and `label-sm` (all caps, +0.05em tracking) for metadata like "Duration" or "Instructor." This distinction ensures the UI feels "curated" rather than "generic."

---

## 4. Elevation & Depth: Tonal Layering

Traditional shadows are often a crutch for poor layout. In this system, depth is achieved through **Tonal Layering**.

- **The Layering Principle:** To separate a course card from the background, do not use a border. Place a `surface-container-lowest` card on a `surface-container-low` background. The subtle shift from `#ffffff` to `#eff4ff` creates a sophisticated, soft lift.

- **Ambient Shadows:** If a floating menu is required (e.g., a Profile Dropdown), use an extra-diffused shadow: `0px 12px 32px rgba(13, 28, 46, 0.06)`. The shadow color is a 6% tint of the `on-surface` color, making it look like a natural occlusion of light.

- **The "Ghost Border" Fallback:** If accessibility requires a container boundary, use the `outline-variant` token at **20% opacity**. It must feel like a "whisper" of a line, never a hard constraint.

---

## 5. Component Logic

### Buttons (The "Action" Drivers)

- **Primary:** Gradient of `primary` to `primary-container`. `8px` (0.5rem) border radius. No border.

- **Secondary:** `surface-container-highest` background with `on-surface` text. This feels integrated into the layout rather than "competing" for attention.

- **Tertiary:** Text-only using `primary` color. Reserved for "Cancel" or "Go Back" actions.

### Data Tables & Lists (The "Efficiency" Core)

- **No Dividers:** Forbid the use of horizontal lines between rows. Instead, use a `4px` vertical gap between rows and alternate background colors between `surface` and `surface-container-low` on hover.

- **Cell Alignment:** Use `spacing-4` for horizontal padding within cells to ensure "breathing room" for dense data.

### Status Badges

- Use `secondary-container` for neutral states and `tertiary-container` (an energetic burnt orange/brown) for "In Progress" states.

- Always use `8px` (0.5rem) roundedness to maintain the "Modern Soft" look.

### Input Fields

- **State:** Default inputs use `surface-container-lowest` with a `ghost-border` (10% opacity `outline`).

- **Focus:** Transition the border to 100% `primary` opacity and add a subtle `primary-fixed` (light blue) outer glow.

---

## 6. Do’s and Don’ts

### Do:

- **Do** use asymmetrical margins (e.g., 80px left, 40px right) in course viewers to create an editorial feel.

- **Do** use `spacing-12` or `spacing-16` between major sections to let the "Efficient" aesthetic breathe.

- **Do** use nested surfaces (`surface` > `surface-container-low` > `surface-container-lowest`) to create depth without shadows.

### Don't:

- **Don't** use 100% black (#000000) for text. Use `on-surface` (#0d1c2e) to maintain a professional Slate Gray tone.

- **Don't** use 1px solid borders to separate sidebar from content. Use a background color change.

- **Don't** use standard "drop shadows." If it doesn't look like a soft ambient glow, it's too heavy.

- **Don't** cram content. If a screen feels full, increase the spacing scale by one increment (e.g., move from `spacing-6` to `spacing-8`).
