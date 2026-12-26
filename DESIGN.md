# DESIGN.md

Design system for the personal portfolio of Atharva Chavan. One site, one page, no reusable templates.

Status: approved on 26 December 2026. Phase 2 (foundation, navigation, command palette, hero) is built.

## 1. Direction

Quiet luxury and precision engineering: Swiss editorial layout, with live telemetry as the only ornament.

Three tests for any design decision:

1. **Does it read in five seconds?** A busy executive should know who this is, what he does and where he works before scrolling.
2. **Is it evidence?** Every number, line and moving element carries information. Decoration that carries none is removed.
3. **Would it survive in print?** The layout should hold up as a still page. Motion adds to it and never rescues it.

## 2. Colour

Dark is the default theme. Light is available from the command palette.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--color-bg` | `#08080A` | `#F2F1ED` | Page |
| `--color-surface` | `#0C0C0F` | `#E9E7E1` | Drawer, command palette, alternate sections |
| `--color-raised` | `#131317` | `#FFFFFF` | Hovered row, selected palette item |
| `--color-ink` | `#F2F1ED` | `#08080A` | Headlines, body |
| `--color-ink-2` | `#9A9A9E` | `#5A5A60` | Secondary copy, labels |
| `--color-line` | `rgba(255,255,255,.08)` | `rgba(8,8,10,.12)` | Hairlines |
| `--color-line-strong` | `rgba(255,255,255,.18)` | `rgba(8,8,10,.28)` | Hovered hairline |
| `--color-accent` | `#10B981` | `#047857` | The one accent |

### Accent: telemetry emerald

Emerald is the recommendation over cobalt `#3B82F6`:

- It is easier to read on the dark background: 7.89:1 contrast against 5.44:1.
- It already means "live" and "healthy" on a telemetry display, so it fits the subject.
- Blue is the default accent of enterprise software sites, which is the look this site avoids.

Accent rules:

- At most two accent elements in any one screen.
- Allowed: the live status dot, the active signal path in the diagram, focus rings, the current navigation marker, the copy confirmation.
- Not allowed: headlines, large fills, gradients, glows, borders around cards.
- Never the only carrier of meaning. Pair it with text or shape.

### Contrast

Measured against each theme's page background. All text pairs meet WCAG AA (4.5:1).

| Pair | Dark | Light |
| --- | --- | --- |
| Ink | 17.71 | 17.71 |
| Secondary | 7.14 | 6.06 |
| Accent | 7.89 | 4.85 |

In the light theme, accent text sits on the page background only. On `--color-surface` it measures 4.43:1, so use it there for shapes and text of 24px or larger.

## 3. Typography

All three load through `next/font/google`, which hosts them with the site.

| Role | Face | Why |
| --- | --- | --- |
| Display | Instrument Serif, 400 and 400 italic | High contrast and editorial. It sets the site apart from grotesk-only software sites. |
| Body and interface | Inter, variable | Neutral, very legible at small sizes. |
| Data | Geist Mono, 400 and 500 | Clean tabular figures for metrics, indices and timestamps. |

Instrument Serif has a single weight. Hierarchy in headlines comes from size and space, never from synthetic bold.

### Scale

Fluid between 375px and 1440px viewports.

| Token | Size | Line height | Tracking | Face |
| --- | --- | --- | --- | --- |
| `display` | `clamp(2.75rem, 1.18rem + 6.71vw, 7.25rem)` | 0.98 | -0.025em | Serif |
| `h2` | `clamp(2rem, 1.3rem + 3vw, 4rem)` | 1.05 | -0.02em | Serif |
| `h3` | `clamp(1.375rem, 1.2rem + 0.75vw, 1.875rem)` | 1.2 | -0.01em | Serif |
| `metric` | `clamp(2.25rem, 1.55rem + 3vw, 4.25rem)` | 1 | -0.04em | Mono, tabular |
| `lead` | `clamp(1.125rem, 1.04rem + 0.38vw, 1.375rem)` | 1.5 | -0.005em | Inter |
| `body` | `1rem` | 1.65 | 0 | Inter |
| `small` | `0.875rem` | 1.5 | 0 | Inter |
| `label` | `0.75rem` | 1.4 | 0.06em, uppercase | Mono |

- Body copy runs to 66 characters at most. Headlines run to 16 words at most.
- Italic serif marks one phrase per headline at most.
- Section labels follow `01 / THESIS`.
- Metrics use `font-variant-numeric: tabular-nums`.

## 4. Layout and spacing

- **Base unit:** 4px. **Steps:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- **Grid:** 12 columns, 24px gutter, 1320px maximum width. 4 columns with 16px gutter below 768px.
- **Page margin:** `clamp(20px, 5vw, 72px)`.
- **Section padding:** `clamp(96px, 14vw, 192px)` top and bottom.
- **Alignment:** left. Section label in columns 1 to 3, content in columns 4 to 12. Nothing is centred except the command palette.
- **Dividers:** 1px hairlines define structure. No boxed cards.
- **Corners:** 0 for layout, 2px for controls, 6px for the command palette and drawer.
- **Shadow:** none, except one soft shadow under the command palette.
- **Breakpoints:** 480, 768, 1024, 1440.

## 5. Motion

Motion explains where something came from or confirms that something happened.

### Curves and durations

| Token | Value | Use |
| --- | --- | --- |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, drawer |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Theme change, diagram steps |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exits |
| `fast` | 140ms | Hover, press |
| `base` | 240ms | Palette, small state changes |
| `slow` | 520ms | Drawer, section entrance |
| `hero` | 900ms | Hero headline, once per visit |
| `spring-ui` | stiffness 420, damping 36, mass 0.8 | Navigation marker, buttons |
| `spring-panel` | stiffness 260, damping 32, mass 1 | Case study shared element |

### Rules

- Animate `transform` and `opacity` only. The hero canvas and the diagram's line drawing are the two exceptions.
- One entrance per section, on the section heading. Paragraphs do not animate.
- Entrances travel 16px at most and play once.
- Hover responses start within 100ms.
- Exits are about 30% faster than entrances.

### Which library does what

| Library | Job | Limit |
| --- | --- | --- |
| `motion` | Interface state, `layoutId` transition from case study row to drawer, press feedback | Default choice |
| `lenis` | Weighted scrolling on pointer devices | Off for touch and reduced motion. Paused while the drawer or palette is open. |
| `gsap` ScrollTrigger | The pinned Architecture section | That section only, loaded when it approaches |

### Reduced motion

When the system asks for reduced motion, or the visitor turns motion off in the palette:

- Lenis and ScrollTrigger do not start. Scrolling is native.
- The hero shows one still frame.
- The Architecture section becomes a stepped list, with the same content.
- Transitions become opacity fades of 120ms or less.

## 6. Signature visual: the edge-vision field

A sparse grid of coordinate ticks behind the hero, as if a road-facing camera were measuring the page. Near the cursor, ticks lean toward it and one reading resolves in small mono text. When idle, a slow scan line crosses the field.

- A single WebGL fragment shader on one quad. No 3D library.
- Ticks in ink at 10 to 16% opacity. One accent tick at the cursor.
- Readings are the cursor's real coordinates on the page. They never imitate vehicle or customer data.
- Budget: 8KB of compressed script, under 4ms per frame on a mid-range laptop.
- Device pixel ratio capped at 1.5. Paused off screen and in hidden tabs.
- Touch devices get the idle scan at 30fps. Without WebGL, or with reduced motion, a static SVG of the same grid is shown.
- Headline contrast is checked against the brightest possible frame, not the average one.

## 7. Components

| Component | Behaviour |
| --- | --- |
| Navigation | Wordmark, four links and a `⌘K` control. Hairline appears after 80px of scroll. Shows `Ctrl K` outside Apple devices. |
| Command palette | Jump to section, copy email, open LinkedIn or GitHub, change theme, change motion. Fully usable by keyboard. |
| Status strip | Mono text with location, and local time in both `Asia/Kolkata` and `Australia/Sydney`, to show Australian working hours. Times render after load, to avoid a server mismatch. |
| Metrics ribbon | Three or four figures divided by hairlines. Each has a source line naming employer and period. |
| Case study row | Full-width row: index, title, employer, headline outcome. Opens the drawer. |
| Case study drawer | Context, lever, outcome. Has its own link, traps focus, closes with Escape and returns focus to the row. |
| Architecture diagram | Five layers in SVG with real text. Selecting a layer shows the technical question, the proof and the person it convinces. |
| Dispatch list | Date, title, reading time. Drafts carry a visible `[DRAFT]` label. |
| Copy email | Label changes to "Copied" for two seconds and is announced to screen readers. |

`shadcn/ui` supplies the base for the palette (`cmdk`) and the drawer. From 21st.dev, at most two or three primitives, restyled to these tokens. No full sections are pasted in.

Icons: `lucide-react` at 1.5px stroke, 16 or 20px, or custom SVG at the same weight.

## 8. Banned

- Purple-to-blue gradients, neon, glows, blurred orbs.
- Three-column icon cards. Bento grids.
- Emoji as icons.
- Heavy 3D models. Particle effects.
- Scroll fades on every paragraph.
- Glass effects, gradient text, typewriter text, counters that spin up from zero.
- Logo walls or testimonials without written permission.
- Invented numbers, job titles, clients or quotes. An unverified figure stays off the site.
- Simulated live data presented as real.

## 9. Voice

- First person, short declarative sentences.
- Name the work and the outcome. Leave out adjectives about the person.
- Banned words: passionate, visionary, guru, synergy, leverage as a verb, cutting-edge, seamless, game-changing.
- Job titles appear exactly as held.

## 10. Quality bar

| Measure | Target |
| --- | --- |
| Largest Contentful Paint, mid-range phone on 4G | Under 2.0s |
| Interaction to Next Paint | Under 150ms |
| Cumulative Layout Shift | Under 0.05 |
| Script on first load, compressed | Under 170KB |
| Lighthouse accessibility | 100 |
| Standard | WCAG 2.2 AA |

- The headline is HTML text and is readable before any script runs.
- Focus ring: 2px accent with 3px offset, on every interactive element.
- Touch targets are at least 44 by 44px.
- Checked at 375, 768, 1024, 1440 and 1920px, in both themes, with motion on and off.

## 11. Stack

Next.js (App Router, TypeScript, `src/`), Tailwind CSS v4, `shadcn/ui`, `motion`, `lenis`, `gsap`, `lucide-react`, `@next/mdx`.

The site is exported as static files (`output: 'export'`), so it can stay on GitHub Pages at the same address. That rules out server features such as API routes and on-demand image resizing, and this design needs neither.

### Starting tokens for `src/app/globals.css`

```css
@import "tailwindcss";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root,
[data-theme="dark"] {
  color-scheme: dark;
  --bg: #08080a;
  --surface: #0c0c0f;
  --raised: #131317;
  --ink: #f2f1ed;
  --ink-2: #9a9a9e;
  --line: rgb(255 255 255 / 0.08);
  --line-strong: rgb(255 255 255 / 0.18);
  --accent: #10b981;
}

[data-theme="light"] {
  color-scheme: light;
  --bg: #f2f1ed;
  --surface: #e9e7e1;
  --raised: #ffffff;
  --ink: #08080a;
  --ink-2: #5a5a60;
  --line: rgb(8 8 10 / 0.12);
  --line-strong: rgb(8 8 10 / 0.28);
  --accent: #047857;
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-raised: var(--raised);
  --color-ink: var(--ink);
  --color-ink-2: var(--ink-2);
  --color-line: var(--line);
  --color-line-strong: var(--line-strong);
  --color-accent: var(--accent);

  --font-display: var(--font-instrument-serif), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
}
```
