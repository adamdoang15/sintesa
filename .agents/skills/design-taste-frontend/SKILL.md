---
name: design-taste-frontend
description: >-
  tasteskill anti-slop frontend skill from leonxlnx/taste-skill. Builds
  distinctive, professional frontend interfaces at the level of figma.com,
  linear.app, and x.ai. Prevents AI defaults (purple gradients, generic
  cards, Inter-on-slate, cookie-cutter layouts). Enforces room reading,
  the three design dials (variance, motion, density), design system mapping,
  and strict pre-flight aesthetic checks. Use whenever designing, building,
  or styling frontends, landing pages, or UI components.
---

# Design Taste Frontend (Taste Skill)

The Anti-Slop Frontend Engineering Framework. Prevents coding agents from defaulting to generic AI monoculture (purple glow meshes, Inter-on-slate-900, 3-card feature rows, and predictable layouts). Enforces high-intent art direction and production-grade design craftsmanship.

---

## 0. The Anti-Slop Rules (Strict Bans)

Never produce generic "AI Slop" templates:
- **NO Generic Mesh Gradients**: Ban the cliché dark background with purple/cyan radial blur blobs.
- **NO Uniform 3-Card Row**: Ban the standard `grid-cols-3` with identical 1px border cards and generic Lucide icons.
- **NO Default Inter Monoculture**: Stop using default `font-sans` Inter for every single project without deliberate display pairing.
- **NO Unearned Glassmorphism**: Do not slap `backdrop-blur-md bg-white/5 border border-white/10` everywhere as a substitute for real layout design.
- **NO Placeholder Hallucinations**: No "Jane Doe", "Acme Inc", or "Lorem ipsum" copy. Write authentic, industry-specific copy.
- **NO AI Writing Tropes**: No cliché words like "elevate", "supercharge", "revolutionary", or excessive decorative em-dashes.

---

## 1. Room Reading (Brief Inference)

Before writing any code or styles, analyze the brief and output a mandatory **Design Read**:

1. **Page Kind**: Landing page, Portfolio, Editorial/Publication, SaaS marketing, Enterprise portal, Redesign.
2. **Vibe Words**: Extract aesthetic keywords (*brutalist*, *Swiss modernist*, *Linear-clean*, *warm craft*, *editorial luxury*, *cyberpunk*, *playful*).
3. **Audience**: Identify target persona (e.g., enterprise procurement, design-conscious developers, high-school students, executive leadership).
4. **Declared Direction**:
   ```text
   Design Read: [Page Kind] | [Target Audience] | [Aesthetic Vibe] | [Chosen Design Direction]
   ```

---

## 2. The Three Dials

Tune the three core dials on a 1–10 scale based on the brief:

### Dial 1: `DESIGN_VARIANCE` (1–10)
- **1–3 (Low)**: Structured, symmetrical, formal grid (government, enterprise banking, medical).
- **4–7 (Medium)**: Modern, purposeful asymmetry, subtle editorial rhythm, bento grids (SaaS, dev tools, consumer apps).
- **8–10 (High)**: Expressive, boundary-pushing, bold layout shifts, dramatic typographic scale (creative studio, portfolio, fashion, Web3).

### Dial 2: `MOTION_INTENSITY` (1–10)
- **1–3 (Low)**: Crisp micro-interactions, clean hover states, immediate feedback.
- **4–7 (Medium)**: Coordinated entrance choreography, smooth scroll transitions, subtle layout morphs.
- **8–10 (High)**: Kinetic typography, canvas effects, physics-based interactions, immersive narrative scrolling.

### Dial 3: `VISUAL_DENSITY` (1–10)
- **1–3 (Spacious)**: Generous macro-whitespace, large display type, relaxed editorial breathing room.
- **4–7 (Balanced)**: Standard modern layout density, comfortable padding and margins.
- **8–10 (Compact)**: Dense data display, high information density, compact tables and metric cards.

---

## 3. Brief → Design System Mapping

Anchor to established design systems and tokens rather than inventing unbranded components from scratch:
- **Enterprise / Dashboard / B2B**: Fluent UI / Carbon / Ant Design styling conventions.
- **Merchant / E-Commerce / Operations**: Shopify Polaris design language.
- **Developer Tools / CLI**: GitHub Primer / Linear aesthetic (monochrome, crisp borders, mono accents).
- **Public Sector / Institutional**: GOV.UK Frontend / USWDS standards (high contrast, ultra-accessible, clear typography).
- **Custom Digital Products**: Bespoke Tailwind CSS + Radix UI foundations with curated typography and color palettes.

---

## 4. Visual Execution Directives

### A. Typography
- Pair an intentional **Display/Heading font** with a high-legibility **Body font** (and optional **Mono** for metadata/code).
- High scale contrast: Hero titles should be bold and commanding, not timidly sized.
- Strict tracking: Tighten letter-spacing on large display headings (`tracking-tight` or `-0.02em`); loosen on uppercase eyebrow tags (`tracking-wider`).

### B. Layout & Grid Architecture
- Break out of uniform boxes: Use asymmetric bento grids, split columns (60/40 or 70/30), full-bleed imagery, or overlapping layers.
- Frame each section with purpose: Ensure distinct section boundaries, clear visual hierarchy, and rhythmic pacing down the page.
- Balance visual weight across the left and right axes.

### C. Color & Surfaces
- Formulate an intentional palette: 1 background base, 1 contrasting ink, 1-2 curated surface layers, and 1 striking accent color.
- Use grounded, tactile shadows and subtle border contrasts rather than muddy glow meshes.
- In dark mode, prefer deep rich ink (`#09090b` or `#0b0f19`) over muddy grayish slates.

### D. Assets & Imagery
- Use real, high-resolution photography, authentic UI captures, or crisp SVG vectors.
- Never place abstract blurry gradient blobs where a real asset, diagram, or UI component belongs.

---

## 5. Pre-Flight Checklist (Quality Gate)

Before finalizing any frontend implementation, verify:
- [ ] **No AI Slop**: Zero generic purple mesh gradients, zero uniform 3-card clichés, zero lorem ipsum.
- [ ] **Design Read Honored**: The visual result matches the declared vibe and audience.
- [ ] **Dials Respected**: Variance, motion, and density reflect the calibrated values.
- [ ] **Responsive Rhythm**: Looks intentional on mobile (390px), tablet (768px), and desktop (1440px).
- [ ] **Interactive Polish**: All buttons, links, and cards have distinct hover, focus, and active states.
- [ ] **Accessibility Minimums**: Contrast meets WCAG AA, form inputs have accessible labels, and `prefers-reduced-motion` is respected.
