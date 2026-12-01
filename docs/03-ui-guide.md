# UI Guide

<<<<<<< HEAD
## Design Goals

The interface should feel **official, calm, and trustworthy** — appropriate for a government-adjacent document verification service. Clarity takes priority over decoration.

---

## Visual Identity

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `slate-900` | `#0f172a` | Primary text, buttons, brand mark |
| `slate-600` | `#475569` | Body text |
| `slate-200` | `#e2e8f0` | Borders, dividers |
| `slate-50` | `#f8fafc` | Section backgrounds |
| `emerald-500` | `#10b981` | Valid status |
| `amber-500` | `#f59e0b` | Expired status |
| `orange-500` | `#f97316` | Revoked status |
| `red-500` | `#ef4444` | Invalid status |

### Typography

- **Font family:** Geist Sans (via `next/font`)
- **Headings:** Bold, tight tracking (`tracking-tight`)
- **Body:** Regular weight, relaxed line height (`leading-relaxed`)
- **Scale:** `text-4xl` / `text-5xl` for hero; `text-3xl` for section headings; `text-lg` for lead paragraphs; `text-sm` for supporting text

### Spacing & Layout

- Max content width: `max-w-6xl` (72rem)
- Horizontal padding: `px-6`
- Section vertical padding: `py-20`
- Component gaps: `gap-6` to `gap-8`

---
=======
## Design Philosophy

Tax Payers Portal Verify should feel authoritative, calm, and trustworthy — similar to a modern government digital service. The interface prioritizes clarity over decoration. Users scanning a document need an immediate, unambiguous answer.

## Brand Identity

### Product Name

**Tax Payers Portal Verify**

### Tone

- Professional and neutral
- Plain language, no jargon on public pages
- Reassuring for verifiers; efficient for issuers (future)

## Color Palette

| Token          | Value     | Usage                              |
| -------------- | --------- | ---------------------------------- |
| Primary        | `#1e40af` | Headers, links, primary actions    |
| Primary Dark   | `#1e3a8a` | Hover states, emphasis             |
| Accent         | `#0d9488` | Secondary highlights               |
| Background     | `#f8fafc` | Page background                    |
| Foreground     | `#0f172a` | Body text, headings                |
| Muted          | `#64748b` | Supporting text, labels            |
| Border         | `#e2e8f0` | Dividers, card borders             |
| Card           | `#ffffff` | Elevated surfaces                  |

### Verification Status Colors

| Status  | Color              | Usage                    |
| ------- | ------------------ | ------------------------ |
| Valid   | Emerald (`#10b981`) | Success state indicator |
| Expired | Amber (`#f59e0b`)   | Warning state indicator |
| Revoked | Orange (`#f97316`)  | Caution state indicator |
| Invalid | Red (`#ef4444`)     | Error state indicator   |

Status colors must always be paired with a text label — never rely on color alone.

## Typography

- **Primary font:** Geist Sans (via `next/font`)
- **Monospace:** Geist Mono (codes, document IDs)
- **Headings:** Bold, tight tracking (`tracking-tight`)
- **Body:** Regular weight, relaxed line height (`leading-relaxed`)

### Scale

| Element       | Size (mobile → desktop) |
| ------------- | ----------------------- |
| Hero heading  | `text-4xl` → `text-6xl` |
| Section title | `text-3xl`              |
| Card title    | `text-xl`               |
| Body          | `text-base` → `text-lg` |
| Caption       | `text-sm`               |

## Layout

- **Max content width:** `max-w-6xl` (72rem), centered with `px-6` padding
- **Section spacing:** `py-20` vertical rhythm between major sections
- **Cards:** Rounded (`rounded-xl`), subtle border, light shadow on hero elements
>>>>>>> origin/main

## Components

### Site Header

<<<<<<< HEAD
- Fixed height (`h-16`), white background, bottom border
- Logo mark: `TP` initials in a rounded square
- Product name + "Verify" subtitle
- Anchor links to page sections (desktop)

### Hero

- Gradient background from `slate-50` to white
- Product name with muted "Verify" suffix
- Primary CTA disabled during setup phase ("coming soon")
- Secondary CTA scrolls to "How it works"

### Status Cards

- Two-column grid on desktop, single column on mobile
- Color-coded dot indicator per status
- Subtle border tint matching status color

### Site Footer

- Minimal: copyright and phase indicator
- No external links in Phase 1

---
=======
Fixed-height (`h-16`), logo mark + product name, minimal navigation. Verify link disabled until Milestone 2.

### Site Footer

Copyright, phase indicator, muted text.

### Container

Reusable wrapper enforcing max-width and horizontal padding.

## Accessibility

- Semantic HTML (`header`, `main`, `footer`, `nav`, `article`)
- `aria-label` on navigation landmarks
- Sufficient color contrast (4.5:1 minimum for body text)
- Focus-visible styles on interactive elements
- Status indicators include text labels
>>>>>>> origin/main

## Responsive Breakpoints

Follow Tailwind defaults:

<<<<<<< HEAD
| Breakpoint | Min width | Notes |
|------------|-----------|-------|
| `sm` | 640px | Side-by-side CTAs, 3-column steps |
| `md` | 768px | — |
| `lg` | 1024px | — |

---

## Accessibility

- Semantic HTML (`header`, `main`, `footer`, `section`, `nav`)
- Sufficient color contrast on all text
- Status indicators use both color and text label
- Smooth scroll for in-page anchor links
- Future: focus states on all interactive elements, ARIA labels on scan UI

---

## Future UI Patterns

| Screen | Key elements |
|--------|--------------|
| Verification result | Large status badge, document metadata card, issuer info |
| QR scanner | Camera viewport, manual code fallback input |
| Admin dashboard | Data tables, filters, action buttons (deferred) |

---

## Do Not (Phase 1)

- Introduce a component library (shadcn, MUI, etc.) until patterns stabilize
- Add dark mode until design tokens are finalized
- Use stock photography or generic illustrations
=======
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px

Grids collapse from multi-column to single-column on mobile.

## Future UI (Not Yet Built)

- Verification result page with large status badge
- QR scanner integration (camera access)
- Manual document ID entry fallback
- Issuer admin dashboard (Milestone 3)
>>>>>>> origin/main
