---
name: Academic Operations & Ticketing Platform
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#44474c'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#525f75'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#0e1c2f'
  on-primary-container: '#77849c'
  inverse-primary: '#bac7e1'
  secondary: '#0054cd'
  on-secondary: '#ffffff'
  secondary-container: '#316ee9'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002113'
  on-tertiary-container: '#009668'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3fe'
  primary-fixed-dim: '#bac7e1'
  on-primary-fixed: '#0e1c2f'
  on-primary-fixed-variant: '#3a475c'
  secondary-fixed: '#dae2ff'
  secondary-fixed-dim: '#b2c5ff'
  on-secondary-fixed: '#001847'
  on-secondary-fixed-variant: '#0040a1'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.005em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-lg: 1.5rem
  margin: 1rem
  margin-md: 1.5rem
  margin-lg: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system serves a modern, multi-tenant academic operations ecosystem engineered for universities, colleges, and cross-campus support organizations. The personality is authoritative yet approachable, blending centuries-old institutional trustworthiness with agile, modern enterprise software speed.

The design movement is **Modern Institutional SaaS**: an approach that combines clean corporate utility, strict typographical hierarchy, subtle slate borders, and crisp, purposeful color accents. The UI eliminates visual clutter to reduce cognitive fatigue for administrators, registrar staff, IT coordinators, and department heads who spend hours triaging complex student and faculty inquiries. 

The emotional signature is one of calm competence, security, and precision. Interface elements should evoke structural stability without feeling rigid or legacy.

## Colors

The palette balances deep collegiate tones with high-clarity digital feedback signals:

- **Primary (`#0B192C` - Midnight Slate / Academic Navy):** Establishes institutional gravity. Used for primary navigation, deep surfaces, prominent brand moments, and primary interactive buttons.
- **Secondary (`#0056D2` - Tech Indigo / Cobalt Blue):** Acts as the primary interactive catalyst. Used for primary links, focused states, interactive badges, active tab indicators, and AI agent assistance triggers.
- **Tertiary (`#10B981` - Campus Emerald):** Represents healthy system states, resolved tickets, met SLAs, and active campus services.
- **Neutral (`#64748B` - Slate Neutral):** Serves as the structural backbone for secondary labels, subtle icons, borders, and muted copy.
- **Semantic Accents:**
  - *Pending / Caution:* Amber (`#F59E0B`) for tickets awaiting student responses, upcoming SLA thresholds, and paused queues.
  - *Critical / Escalation:* Crimson (`#EF4444`) for breached SLAs, critical hardware outages, VIP escalation tickets, and security alerts.
  - *Canvas Backgrounds:* Base canvas rests at `#F8FAFC`, with sub-panels and elevated workspaces at `#FFFFFF` and muted card groupings at `#F1F5F9`.

## Typography

The type architecture pairs **Plus Jakarta Sans** for structural headers with **Inter** for dense transactional UI, ticket streams, and message bodies:

- **Headlines (Plus Jakarta Sans):** Introduces geometric authority and warmth without feeling overly decorative. Used for dashboard summaries, metric cards, and view headings.
- **Body & Data Tables (Inter):** Maximizes x-height legibility across tabular email lists, ticket details, threaded notes, and customer profile panels.
- **Labels & Badges (Inter Medium / Semi-bold):** Enforces high scanning speed within compact spaces, status tags, and metadata timestamps.

## Layout & Spacing

The layout is built on a 12-column adaptive fluid grid designed to support multi-pane triage productivity:

- **Desktop (1200px+):** Tri-pane layout featuring a fixed compact navigation sidebar (64px collapsed, 240px expanded), an adaptable ticket queue list (320px–380px), and an expansive conversation/context split-canvas. Gutters sit at `1.5rem` (`gutter-lg`) with outer canvas margins at `2rem` (`margin-lg`).
- **Tablet (768px - 1199px):** Two-pane view where the conversation pane overlaps the ticket stream, or the list collapses into an off-canvas drawer. Gutters and outer margins step down to `1rem` and `1.5rem`.
- **Mobile (<768px):** Single-pane linear navigation stack. Deep breadcrumb support enables quick backward traversal from individual replies to queue categories. Outer margins compress to `1rem`.

Spacing relies strictly on an 8-point harmonic base, with 4-point adjustments reserved for compact badges, inline metadata, and data-dense row heights.

## Elevation & Depth

This system avoids heavy, artificial skeuomorphism in favor of **structural depth through low-contrast slate rings and soft ambient shadows**:

- **Layer 0 (Canvas):** Base background tinted in `#F8FAFC`.
- **Layer 1 (Cards & Sidebars):** Solid `#FFFFFF` surfaces defined by a crisp 1px perimeter border (`rgba(226, 232, 240, 0.9)`) combined with an ultra-soft drop shadow (`box-shadow: 0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.02)`).
- **Layer 2 (Dropdowns, Popovers, & Quick Switchers):** Floating white surfaces with an increased ambient blur (`box-shadow: 0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.03)`).
- **Layer 3 (Modals & Escalation Overlays):** Grounded by a deep slate backdrop mask (`rgba(11, 25, 44, 0.45)` with 4px background blur) and supported by `box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.12)`.

## Shapes

The design uses a refined **Soft (Level 1)** geometric standard. Containers, input fields, and panels feature subtle 0.25rem (`4px`) to 0.5rem (`8px`) radii to balance modern polish with enterprise stability:

- **Cards & Data Modules:** `8px` (`0.5rem`) corner radius.
- **Form Controls & Action Buttons:** `6px` (`0.375rem`) corner radius.
- **Status Tags, Role Chips, and Metric Pills:** Retain full pill rounding (`9999px`) to create immediate visual distinction from rectangular structural elements.

## Components

### Buttons
- **Primary:** Background `#0B192C`, text `#FFFFFF`, hover `#1E3E62`. Sharp, clear tap target (minimum height 36px for compact queues, 40px standard).
- **Secondary / Accent:** Background `#0056D2`, text `#FFFFFF`, hover `#0043A8`. Reserved for high-value workflow completions (e.g., "Assign to Dean", "Generate AI Summary").
- **Outline / Tertiary:** Background transparent, 1px border `#E2E8F0`, text `#1E293B`, hover background `#F1F5F9`.

### Chips & Badges
- **Status Pills:** Compact height (22px), pill-shaped (`9999px`).
  - *Resolved:* Emerald tint background (`#ECFDF5`), emerald text (`#065F46`), border `#A7F3D0`.
  - *In Progress / Pending:* Amber tint background (`#FFFBEB`), amber text (`#92400E`), border `#FDE68A`.
  - *SLA Breach / Urgent:* Crimson tint background (`#FEF2F2`), crimson text (`#991B1B`), border `#FECACA`.
  - *AI Categorized:* Subtle violet tint background (`#F5F3FF`), violet text (`#5B21B6`), border `#DDD6FE`.

### Input Fields & Search Bars
- Background `#FFFFFF`, 1px perimeter border `#CBD5E1`.
- Focused state features a crisp 2px ring using `#0056D2` with zero offset blur.
- Omni-search inputs in headers incorporate persistent shortcut indicators (`⌘K` or `Ctrl+K`) rendered in soft neutral pill badges.

### Lists & Queue Tables
- Alternating row interaction: Default `#FFFFFF`, hover state `#F8FAFC`.
- Unread ticket rows display a left-side 3px accent bar in `#0056D2` and bold body typography.
- Multi-tenant indicators: Small, subdued pill tags indicating the tenant department (e.g., "FinAid", "Registrar", "ResLife") positioned immediately next to the ticket subject line.

### Cards & Modular Widgets
- Built with a `#FFFFFF` core surface, framed by a 1px border `#E2E8F0`.
- Card headers strictly divide content using a 1px border-bottom `#F1F5F9` with a persistent right-aligned action cluster.

### Specialized AI & Campus Operations Elements
- **AI Assist Response Card:** Differentiated by a faint tech-indigo left border accent (3px `#0056D2`) and a `#F8FAFC` inner surface, featuring inline action chips: "Apply Draft", "Refine Tone", and "Cite Campus Policy".
- **SLA Countdown Timer:** Compact badge showing hours/minutes remaining with color transitions (neutral slate $\rightarrow$ amber at < 2 hours $\rightarrow$ pulsing crimson at breach).