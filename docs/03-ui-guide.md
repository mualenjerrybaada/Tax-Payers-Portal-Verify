# UI Guide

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

## Components

### Site Header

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

## Responsive Breakpoints

Follow Tailwind defaults:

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
