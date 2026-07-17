---
name: Agenda+
description: Plataforma operacional de atendimento com shell institucional, alta densidade e leitura imediata.
colors:
  background: "#f8fafc"
  foreground: "#1e2f5a"
  card: "#ffffff"
  card-foreground: "#1e2f5a"
  popover: "#ffffff"
  popover-foreground: "#1e2f5a"
  primary: "#1d4ed8"
  primary-foreground: "#f8fbff"
  secondary: "#e8efff"
  secondary-foreground: "#334155"
  muted: "#eef2f7"
  muted-foreground: "#64748b"
  accent: "#dbe8ff"
  accent-foreground: "#334155"
  destructive: "#ef4444"
  border: "#dbe3ef"
  input: "#dbe3ef"
  ring: "#1d4ed8"
  sidebar: "#ffffff"
  sidebar-foreground: "#1e2f5a"
  sidebar-primary: "#1d4ed8"
  sidebar-primary-foreground: "#f8fbff"
  sidebar-accent: "#e8efff"
  sidebar-accent-foreground: "#334155"
  sidebar-border: "#dbe3ef"
  sidebar-ring: "#1d4ed8"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0"
rounded:
  sm: "6px"
  md: "10px"
  lg: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  button-primary-hover:
    backgroundColor: "#1e40af"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  card-default:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-default:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  table-default:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 8px"
---

# Design System: UiUsuario

## Overview

**Creative North Star: "Fluxo Assistido"**

This system is built for operational health and attendance work: high-density screens, stable navigation, quick scanning, and predictable controls for queues, counters, appointments, users, and reports. The visual language should feel institutional, orderly, and immediately usable.

The reference is the Atende+ composition: a bright shell, a fixed sidebar, strong but restrained blue accents, cards with clean separation, and tables that carry real operational weight. It should not drift into Shadcn, ZardUI, generic dashboard templates, landing pages, collections of cards, glassmorphism, or interfaces that are overly rounded and overly spaced.

**Key Characteristics:**
- Institutional and calm
- Dense but readable
- Blue-led, not decorative
- Tables and panels first
- Clear hierarchy under pressure
- Built for repeated daily use

## Colors

The palette is a light institutional shell with a deep blue primary and quiet support tones for state and structure.

### Primary
- **Institutional Blue** (#1d4ed8): Main action color for buttons, active navigation, focus rings, chart emphasis, and key state indicators.

### Secondary
- **Support Blue** (#e8efff): Soft supporting fill for selected states, tabs, and light information surfaces.

### Neutral
- **Surface White** (#ffffff): Cards, sidebars, tables, and popovers.
- **Shell Mist** (#f8fafc): Page background and surrounding canvas.
- **Deep Slate** (#1e2f5a): Primary text and strong hierarchy.
- **Muted Slate** (#64748b): Secondary copy, labels, and metadata.
- **Divider Gray** (#dbe3ef): Borders, input strokes, and separators.
- **Soft Tint** (#eef2f7): Subtle hover rows and low-priority panels.

### Named Rules
**The Bright Shell Rule.** The canvas stays very light so the blue primary and operational cards read with precision.

**The Blue Discipline Rule.** Blue is the system’s authority color. Use it for actions, highlights, and chart presence, not as ambient decoration.

## Typography

**Display Font:** Inter, system-ui, sans-serif
**Body Font:** Inter, system-ui, sans-serif
**Label Font:** Inter, system-ui, sans-serif

**Character:** Neutral, modern, and highly legible. The system should read like a confident administrative product, not a marketing site.

### Hierarchy
- **Display** (700, clamp(2rem, 4vw, 3.5rem), 1.05): Page headings and major dashboard titles.
- **Headline** (600, 1.5rem, 1.2): Section titles and card headers.
- **Title** (600, 1.125rem, 1.3): Smaller panel titles, table sections, and form group labels.
- **Body** (400, 0.95rem, 1.6): Forms, table values, guidance, and supporting text.
- **Label** (500, 0.875rem, 1.2): Buttons, compact metadata, tabs, and field labels.

**The Scan-First Rule.** Users should be able to identify screen purpose, status, and next action in a single glance.

## Elevation

This system uses a shallow depth model: bright surfaces, thin borders, and only enough shadow to separate stacked panels from the canvas. Depth is structural, not decorative.

### Shadow Vocabulary
- **Low Surface Lift** (`box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)`): Cards and primary content containers.
- **Focused Overlay** (`box-shadow: 0 8px 24px rgba(15, 23, 42, 0.10)`): Popovers, menus, and floating surfaces.

**The Thin-Line Rule.** If the shadow has to do the work of a border, the surface is already too weak.

## Components

The system is built from compact, institutional primitives that keep motion and ornament subordinate to task clarity.

### Buttons
- **Shape:** Moderately rounded, compact, and command-like (`10px` to `12px` radius).
- **Primary:** Solid blue fill, white text, consistent height, and a clear hover darkening.
- **Hover / Focus:** Hover shifts tone slightly; focus uses a visible ring in the primary blue.
- **Secondary / Ghost:** Used for row actions, alternate flows, and low-emphasis commands.

### Chips
- **Style:** Soft blue or neutral fills with a small radius and readable text.
- **State:** Status chips should feel functional, not celebratory.

### Cards / Containers
- **Corner Style:** Rounded but restrained (`12px` max).
- **Background:** White on a very light canvas.
- **Shadow Strategy:** Minimal lift only, paired with a thin border.
- **Border:** Thin divider border remains visible.
- **Internal Padding:** Comfortable but dense, usually `24px`.

### Inputs / Fields
- **Style:** White or transparent fill, thin border, compact vertical rhythm, clear placeholder contrast.
- **Focus:** Strong blue ring and border shift.
- **Error / Disabled:** Error uses red; disabled stays readable but clearly inactive.

### Navigation
- **Style:** Fixed sidebar with compact icon-plus-label rows and a clear active state.
- **States:** Active row uses a soft blue surface and blue text.
- **Mobile Treatment:** Collapse predictably without losing hierarchy.

### Tables
- **Style:** The core operational pattern. Rows are dense, labels are restrained, and headers are calm.
- **States:** Hover is subtle; selected and status states use color sparingly.
- **Use:** Prioritize legibility and record scanning over visual novelty.

### Dashboard Panels
- **Style:** Large metric cards, chart blocks, and summary surfaces with consistent gutters.
- **State:** Numbers and trends are the focal point, not ornament.

## Do's and Don'ts

### Do:
- **Do** keep the shell bright and institutional.
- **Do** use blue as the main authority color.
- **Do** prioritize tables, charts, summaries, and operational forms.
- **Do** make the active state obvious in navigation and controls.
- **Do** preserve the calm, organized tone implied by "Fluxo Assistido."

### Don't:
- **Don't** look like Shadcn.
- **Don't** look like ZardUI.
- **Don't** look like a dashboard genérico de template.
- **Don't** look like a landing page.
- **Don't** look like uma coleção de cards.
- **Don't** use glassmorphism.
- **Don't** use interface excessivamente arredondada e espaçada.
- **Don't** make the surface airy when the product needs operational density.
