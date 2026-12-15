---
version: alpha
name: "Client"
description: "Replace with one or two sentences: what the brand is, who the website is for, and the one job the website has to do."
colors:
  red-600: "#FF001C"
  red-800: "#5A0019"
  red-700: "#AD001B"
  red-400: "#FF747D"
  red-300: "#FF949B"
  red-200: "#FFB3B9"
  red-100: "#FFE6EA"
  pink-500: "#FF6394"
  pink-50: "#FFE5EF"
  pink-200: "#FFB4D2"
  pink-900: "#6D003A"
  purple-50: "#F4E5FF"
  purple-300: "#D59BFF"
  purple-500: "#BE5EFF"
  purple-900: "#290364"
  teal-50: "#E6FFF9"
  teal-200: "#89F7E5"
  teal-500: "#00D9BE"
  teal-900: "#002F41"
  green-50: "#E7FADF"
  green-300: "#00ED9D"
  green-500: "#00B454"
  green-900: "#003B33"
  white: "#FFFFFF"
  grey-50: "#FFF9F7"
  grey-300: "#BFBFBF"
  grey-500: "#808080"
  grey-900: "#191919"
  black: "#000000"
  primary: "{colors.red-600}"
  on-primary: "{colors.white}"
  secondary: "{colors.red-100}"
  on-secondary: "{colors.red-800}"
  surface: "{colors.white}"
  on-surface: "{colors.grey-900}"
  heading: "{colors.red-800}"
  link: "{colors.red-700}"
typography:
  h1:
    fontFamily: "Geist"
    fontSize: 61px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: 0em
  h2:
    fontFamily: "Geist"
    fontSize: 49px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0em
  h3:
    fontFamily: "Geist"
    fontSize: 39px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0em
  h4:
    fontFamily: "Geist"
    fontSize: 31px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  h5:
    fontFamily: "Geist"
    fontSize: 25px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  h6:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  body-large:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  body:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-small:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  micro-heading:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  button:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0em
  mobile:
    h1:
      fontFamily: "Geist"
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1.1
      letterSpacing: 0em
    h2:
      fontFamily: "Geist"
      fontSize: 29px
      fontWeight: 600
      lineHeight: 1.15
      letterSpacing: 0em
    h3:
      fontFamily: "Geist"
      fontSize: 26px
      fontWeight: 600
      lineHeight: 1.2
      letterSpacing: 0em
    h4:
      fontFamily: "Geist"
      fontSize: 23px
      fontWeight: 600
      lineHeight: 1.25
      letterSpacing: 0em
    h5:
      fontFamily: "Geist"
      fontSize: 20px
      fontWeight: 600
      lineHeight: 1.3
      letterSpacing: 0em
    h6:
      fontFamily: "Geist"
      fontSize: 18px
      fontWeight: 600
      lineHeight: 1.35
      letterSpacing: 0em
    body-large:
      fontFamily: "Geist"
      fontSize: 17px
      fontWeight: 400
      lineHeight: 1.55
      letterSpacing: 0em
    body:
      fontFamily: "Geist"
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.6
      letterSpacing: 0em
    body-small:
      fontFamily: "Geist"
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.5
      letterSpacing: 0em
    micro-heading:
      fontFamily: "Geist"
      fontSize: 14px
      fontWeight: 600
      lineHeight: 1.3
      letterSpacing: 0.02em
    button:
      fontFamily: "Geist"
      fontSize: 16px
      fontWeight: 600
      lineHeight: 1
      letterSpacing: 0em
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  "4": 4px
  "6": 6px
  "8": 8px
  "12": 12px
  "16": 16px
  "20": 20px
  "24": 24px
  "28": 28px
  "32": 32px
  "36": 36px
  "40": 40px
  "44": 44px
  "48": 48px
  "56": 56px
  "64": 64px
  "72": 72px
  "80": 80px
  "88": 88px
  "96": 96px
  "104": 104px
  gutter: 24px
  margin: 80px
  max-width: 1280px
  gutter-mobile: 16px
  margin-mobile: 20px
  section-padding: 120px
  section-padding-mobile: 64px
  section-heading-to-content: 48px
  section-heading-to-content-mobile: 24px
  between-cards-in-a-grid: 24px
  between-cards-in-a-grid-mobile: 16px
  heading-to-paragraph: 16px
  heading-to-paragraph-mobile: 12px
  header-height: 72px
  header-height-mobile: 64px
motion:
  fast:
    duration: 150ms
  base:
    duration: 250ms
  slow:
    duration: 400ms
  ease-standard:
    duration: 0ms
    timingFunction: "cubic-bezier(.2,.8,.2,1)"
  ease-exit:
    duration: 0ms
    timingFunction: "cubic-bezier(.4,0,1,1)"
components:
  theme-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-900}"
  theme-light-heading:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
  theme-light-link:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-700}"
  theme-light-highlight:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-600}"
  theme-light-2:
    backgroundColor: "{colors.grey-50}"
    textColor: "{colors.grey-900}"
  theme-light-2-heading:
    backgroundColor: "{colors.grey-50}"
    textColor: "{colors.red-800}"
  theme-light-2-link:
    backgroundColor: "{colors.grey-50}"
    textColor: "{colors.red-700}"
  theme-light-2-highlight:
    backgroundColor: "{colors.grey-50}"
    textColor: "{colors.red-600}"
  theme-dark:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.white}"
  theme-dark-heading:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.white}"
  theme-dark-link:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.red-200}"
  theme-dark-highlight:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.red-200}"
  theme-brand:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  theme-brand-heading:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  theme-brand-link:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  theme-brand-highlight:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.red-800}"
  photo-placeholder:
    backgroundColor: "{colors.grey-300}"
    textColor: "{colors.grey-900}"
  button-primary:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-600}"
  button-secondary:
    backgroundColor: "{colors.red-100}"
    textColor: "{colors.red-800}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-secondary-hover:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  button-primary-on-light-2:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-primary-on-light-2-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-600}"
  button-secondary-on-light-2:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-secondary-on-light-2-hover:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  button-primary-on-dark:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-primary-on-dark-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-600}"
  button-secondary-on-dark:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-secondary-on-dark-hover:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  button-primary-on-brand:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-primary-on-brand-hover:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.white}"
  button-secondary-on-brand:
    backgroundColor: "{colors.red-800}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-secondary-on-brand-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
  button-primary-on-image:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-primary-on-image-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-600}"
  button-secondary-on-image:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  button-secondary-on-image-hover:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.white}"
  button-small:
    height: 44px
    padding: 18px
  header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-800}"
    height: 72px
  header-mobile:
    height: 64px
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-900}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 52px
---

# Client: DESIGN.md

Exported from the Design System Hub on 15 Dec 2026. The YAML block above holds the exact values (tokens); the sections below say how to use them.

**This file is the source of truth.** If anything else in this package disagrees with it (a comment in a stylesheet, a component file, a mockup, an older export), this file wins. Build to this file and flag the conflict; don't copy the other value. Section headings use the DESIGN.md spec's American spelling (Colors) so tools recognise them; everything else is written in Australian English.

## Overview

Replace with one or two sentences: what the brand is, who the website is for, and the one job the website has to do.

Personality: Clear, Warm, Sure.

Package layout (paths resolve from the folder holding this file):

- `DESIGN.md`: this file. Rules and token values.
- `CHANGELOG.md`: what changed and why, newest first, plus the decision log.
- Fonts load from Google Fonts (see Typography).
- `graphics/`: motifs, illustrations and icons.
- `exports/`: `tokens.json` (W3C DTCG), `variables.css`, `tailwind.theme.css` and `basecoat-theme.css`, generated from the same values as the token block. Regenerate with `npx @google/design.md export --format dtcg DESIGN.md`, or export a fresh package from the hub.

## Brand assets

| File | Asset | Use |
| --- | --- | --- |
| `@logo.png` | Primary logo | Light grounds. In code it's used as a CSS mask so it takes the text colour of its theme (black or white). |
| `@mark.png` | Mark | Small spaces and avatars, when the full logo would fall below its minimum size. |
| `@favicon.png` | Favicon | Browser tab and home-screen icon. |

- **Clear space:** Half the height of the mark on every side.
- **Minimum size:** 24px tall on screen, 10mm in print.
- **Approved grounds (background / logo colour):** White; Off white; Red 1; Red 6; Red 8; Extra light pink.

## Colors

| Token | Name | Hex | Role |
| --- | --- | --- | --- |
| `red-600` | Red 6 | #FF001C | Primary brand colour |
| `red-800` | Red 8 | #5A0019 | Dark backgrounds, headings on light |
| `red-700` | Red 7 | #AD001B | Links and red text on light grounds |
| `red-400` | Red 4 | #FF747D | Mid red |
| `red-300` | Red 3 | #FF949B | Mid-light red |
| `red-200` | Red 2 | #FFB3B9 | Links on dark red |
| `red-100` | Red 1 | #FFE6EA | Soft backgrounds |
| `pink-500` | Pink | #FF6394 | Highlights, sparingly |
| `pink-50` | Extra light pink | #FFE5EF | Highlight grounds |
| `pink-200` | Light pink | #FFB4D2 | Secondary pink |
| `pink-900` | Dark pink | #6D003A | Secondary pink |
| `purple-50` | Extra light purple | #F4E5FF | Secondary purple |
| `purple-300` | Light purple | #D59BFF | Secondary purple |
| `purple-500` | Purple | #BE5EFF | Secondary purple |
| `purple-900` | Dark purple | #290364 | Secondary purple |
| `teal-50` | Extra light teal | #E6FFF9 | Secondary teal |
| `teal-200` | Light teal | #89F7E5 | Secondary teal |
| `teal-500` | Teal | #00D9BE | Secondary teal |
| `teal-900` | Dark teal | #002F41 | Secondary teal |
| `green-50` | Extra light green | #E7FADF | Secondary green |
| `green-300` | Light green | #00ED9D | Secondary green |
| `green-500` | Green | #00B454 | Secondary green |
| `green-900` | Dark green | #003B33 | Secondary green |
| `white` | White | #FFFFFF | Light background |
| `grey-50` | Off white | #FFF9F7 | Secondary light background |
| `grey-300` | Light grey | #BFBFBF | Disabled and decorative only |
| `grey-500` | Grey | #808080 | Secondary text (large text only: 3.9:1 on white) |
| `grey-900` | Dark grey | #191919 | Body text on light |
| `black` | Black | #000000 | Black |

### Themes

Every section sits on one theme. The theme sets the background, text, buttons and links together; never mix them by hand.

- **Light** (`theme-light`; background White): headings Red 8, text Dark grey, primary button Red 6 with White text, secondary Red 1 with Red 8 text, links Red 7, highlight Red 6 (text colour). Stroke 10% black (dividers and grouping lines, `--stroke`). Hover fills: primary White with Red 6 text, secondary Red 6 with White text.
- **Secondary light** (`theme-light-2`; background Off white): headings Red 8, text Dark grey, primary button Red 6 with White text, secondary White with Red 8 text, links Red 7, highlight Red 6 (text colour). Stroke 10% black (dividers and grouping lines, `--stroke`). Hover fills: primary White with Red 6 text, secondary Red 6 with White text.
- **Dark** (`theme-dark`; background Red 8): headings White, text White, primary button Red 6 with White text, secondary White with Red 8 text, links Red 2, highlight Red 2 (text colour). Stroke 18% white (dividers and grouping lines, `--stroke`). Hover fills: primary White with Red 6 text, secondary Red 6 with White text.
- **Primary brand** (`theme-brand`; background Red 6): headings White, text White, primary button White with Red 8 text, secondary Red 8 with White text, links White, highlight Red 8 (text colour). Stroke 18% white (dividers and grouping lines, `--stroke`). Hover fills: primary Red 8 with White text, secondary White with Red 8 text.
- **Image** (`theme-image`; background photo with a 40% black overlay): headings White, text White, primary button Red 6 with White text, secondary White with Red 8 text, links White, highlight Red 2 (text colour). Stroke 18% white (dividers and grouping lines, `--stroke`). Hover fills: primary White with Red 6 text, secondary Red 6 with White text.

Contrast minimums: body text 6:1, headings 3.5:1, icons and button edges 3:1 (WCAG 2.2 AA).

### Colour roles

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | #FFFFFF | #5A0019 | Page background |
| `--foreground` | #191919 | #FFFFFF | Body text and headings |
| `--primary` | #FF001C | #FF001C | Primary buttons, checked controls |
| `--primary-foreground` | #FFFFFF | #FFFFFF | Text on primary |
| `--secondary` | #FFE6EA | #FFFFFF | Secondary buttons |
| `--secondary-foreground` | #5A0019 | #5A0019 | Text on secondary |
| `--muted` | #FFF9F7 | #AD001B | Quiet fills: tab bars, ghost hover, skeletons |
| `--muted-foreground` | #808080 | #FFE6EA | Help text, captions, placeholders |
| `--accent` | #FFE5EF | #AD001B | Hover fills on menus and options |
| `--accent-foreground` | #191919 | #FFFFFF | Text on accent |
| `--destructive` | #B91C1C | #FFB3B9 | Errors and destructive actions |
| `--border` | #E6E6E6 | #6B1A30 | Dividers, cards, outline buttons |
| `--input` | #8C8C8C | #C26070 | Field, checkbox and radio borders (3:1 or more) |
| `--ring` | #5A0019 | #FFFFFF | Keyboard focus ring |
| `--link` | #AD001B | #FFB3B9 | Inline and open links (hub addition) |
| `--highlight` | #FF001C | #FFB3B9 | Text highlight (hub addition) |

## Typography

- **Headings:** Geist (500, 600, 700), Google Fonts, Open Font License.
- **Body:** Geist (400, 500, 600), Google Fonts, Open Font License.

Desktop scale: 16px base × 1.250 (Major Third). Styles marked * are set by hand rather than by the scale.
Mobile scale: 16px base × 1.125 (Major Second). Styles marked * are set by hand rather than by the scale.

| Style | Token | Face | Weight | Desktop size / line height / tracking | Mobile size / line height / tracking | Case |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | `h1` | Geist | 600 | 61px / 1.05 / 0% | 32px / 1.1 / 0% | as written |
| H2 | `h2` | Geist | 600 | 49px / 1.1 / 0% | 29px / 1.15 / 0% | as written |
| H3 | `h3` | Geist | 600 | 39px / 1.15 / 0% | 26px / 1.2 / 0% | as written |
| H4 | `h4` | Geist | 600 | 31px / 1.2 / 0% | 23px / 1.25 / 0% | as written |
| H5 | `h5` | Geist | 600 | 25px / 1.3 / 0% | 20px / 1.3 / 0% | as written |
| H6 | `h6` | Geist | 600 | 20px / 1.35 / 0% | 18px / 1.35 / 0% | as written |
| Body large | `body-large` | Geist | 400 | 18px / 1.55 / 0% | 17px / 1.55 / 0% | as written |
| Body | `body` | Geist | 400 | 16px / 1.6 / 0% | 16px / 1.6 / 0% | as written |
| Body small | `body-small` | Geist | 400 | 13px / 1.5 / 0% | 14px / 1.5 / 0% | as written |
| Micro heading | `micro-heading` | Geist | 600 | 13px / 1.3 / 2% | 14px / 1.3 / 2% | upper |
| Button | `button` | Geist | 600 | 16px / 1 / 0% | 16px / 1 / 0% | as written |

Mobile values apply below 768px (token group `typography.mobile`).

## Layout

- **Mobile:** 0–767px, designed at 393px. Single column on the 4-column grid.
- **Tablet:** 768–1023px. No separate tablet designs. Mobile layouts stretch to fill, with wider gutters; check key templates at 768px and 1023px.
- **Desktop:** 1024px and up, designed at 1440px, body max-width 1600px. 12-column grid. Body content stops at the max-width and centres on wider screens.
- Max-width exception: Navigation bar. The bar can run 100% of the viewport width. Its logo, links and buttons stay inside the max-width.
- Max-width exception: Full-bleed image or colour backgrounds. Section backgrounds can run 100% wide, past 1600px. Text and components on top stay inside the max-width.

- Desktop grid (designed at 1440px): 12 columns, 24px gutters, 80px side margins, content max-width 1280px.
- Mobile grid (designed at 393px): 4 columns, 16px gutters, 20px side margins.
- Container **Narrow**: 720px. Articles, forms, long reading.
- Container **Default**: 1280px. Most sections.
- Container **Full bleed**: full bleed. Hero media, colour bands.

| Rhythm | Token | Desktop | Mobile |
| --- | --- | --- | --- |
| Section padding (top and bottom) | `section-padding` | 120px | 64px |
| Section heading to content | `section-heading-to-content` | 48px | 24px |
| Between cards in a grid | `between-cards-in-a-grid` | 24px | 16px |
| Heading to paragraph | `heading-to-paragraph` | 16px | 12px |

Spacing scale: 4px, 6px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px, 44px, 48px, 56px, 64px, 72px, 80px, 88px, 96px, 104px. Use these steps only; anything else is a new token and needs sign-off.

## Elevation & Depth

- **Flat:** `none`. Default surfaces.
- **Raised:** `0 1px 2px #0000001a, 0 4px 10px #0000000f`. Cards on hover.
- **Overlay:** `0 8px 24px #00000024`. Menus, popovers.
- **Modal:** `0 20px 60px #00000038`. Dialogs, search.

## Shapes

Base radius 8px. `sm` 4px, `md` 6px, `lg` 8px, `xl` 12px, `full` pill. Buttons are pills.

## Motion

| Duration | Token | ms | Use |
| --- | --- | --- | --- |
| Fast | `fast` | 150 | Hover, small state changes |
| Base | `base` | 250 | Accordions, tabs, dropdowns |
| Slow | `slow` | 400 | Panels, page transitions |

| Easing | Token | Value | Use |
| --- | --- | --- | --- |
| Standard | `ease-standard` | `cubic-bezier(.2,.8,.2,1)` | Things entering or changing |
| Exit | `ease-exit` | `cubic-bezier(.4,0,1,1)` | Things leaving |

With reduced motion on, transitions are instant and nothing moves on its own.

Under prefers-reduced-motion every transition and animation is instant, and nothing essential depends on movement.

## Voice & Content Strategy

- **Clear:** We say what happens next and who does it. No jargon unless the reader uses it first. We are direct, specific, plain. We are not vague, wordy, technical for show.
- **Warm:** We write like a person who wants the reader to succeed. We are friendly, human, helpful. We are not gushing, casual to a fault, cold.
- **Sure:** We back claims with facts the reader can check. We are confident, honest, calm. We are not pushy, hedging, over-promising.

- **Lead with the outcome.** What the reader gets comes first, how we do it follows.
- **Cut what you can.** Shorter is kinder. If a word does no work, remove it.
- **Earn trust with facts.** A number or a named result beats an adjective.

| Where | Write | Not |
| --- | --- | --- |
| Headlines | Get more enquiries from the visitors you already have. | Revolutionising your digital presence. |
| Buttons | Book a call | Submit |
| Errors | That email looks incomplete. Check the part after the @. | Oops! Something went wrong. |
| Empty states | No projects yet. Add your first one. | Nothing to see here! |

| Label | Use | Not |
| --- | --- | --- |
| Primary CTA | Book a call | Submit |
| Secondary CTA | See our work | Click here |
| Form submit | Send enquiry | Send |
| Card link | Read the case study | Learn more |
| Download | Download the brochure (PDF, 2MB) | Download |

Error messages: Required field empty: "Enter your {field name}"; Email format: "Enter an email address in the correct format, like name@example.com"; Phone format: "Enter a mobile number, like 0400 123 456"; Date in the past: "Choose a date from today onwards"; Server error: "Something went wrong and your enquiry wasn't sent. Try again, or call us on {phone}.".

Titles 50–60 characters, meta descriptions 140–160.

**Copy status.** Each component below says whether its words are **Approved copy** (signed off, use as written) or **Sample copy** (shows length and tone only; replace with real copy before launch). Never ship sample copy.

## Components

Each element and section has its own HTML file under `components/` that links the shared stylesheet. Read the file before building; this section holds the rules and the token block holds the values (component tokens such as `button-primary` and its state `button-primary-hover`).

### Source of truth and build order

1. **Figma is the source.** Every component matches its Figma frame: size, the padding inside the frame, type sizes, copy, images and buttons. Record the node link on the component. Spacing components between sections in Figma become Section spacing components on the page (XS, S, M, L, XL; M by default), never component padding.
2. **Built only from the Foundational UI.** Buttons by variant and size, links, breadcrumbs, accordions, tabs, form fields, themes and motion come from Foundations. When Figma shows a foundation detail (accordion sizes, breadcrumb separator, button shape), set it in Foundations so every component follows; never restyle it inside one component. Component CSS sets layout only.
3. **Every value comes from the approved foundations.** Components and elements are only started once Brand foundations and Foundational UI are approved, and then every decision inside them comes from those foundations: type styles from the type scale, colours from the colour tokens and theme roles, side margins and columns from the layout grid, padding and gaps from the spacing scale, corners from the radius scale, depth from elevation, icons from Iconography, and transitions from the Motion durations and easing. Nothing is restyled inside a component. If a component needs something the foundations don't have, add it to the foundations first (flagged, and approved again), then use it.
4. **Every change is made at the right level, then kept consistent.** Every change request is first weighed to find what is really being changed, before anything is edited. 1) Name the target: the specific token or variable, type style, Foundational UI piece, element, component, or page section (the thing pointed at is only where it was noticed, not necessarily what changes). 2) Pick the level: token (a colour, size, space, radius or motion value), Foundational UI (buttons, links, fields, accordion, tabs, type styles), element (a repeated piece like a card), component (a whole section), or page (copy, images, section theme and options on one page). Default to the lowest level that makes the change true everywhere it should be true; a change to how something looks or behaves is almost never page-only. 3) Make it there, then carry it through: list everything that uses that token, piece, element or component, check each one still works (layout, contrast, mobile, states), and say what else changed. 4) Only make a one-off when it is explicitly asked for (just here, only on this page); flag it as an override and note it on the component. When the level is unclear or two readings are plausible, say which levels it could be and ask before changing. Examples: asking to make a heading smaller on a hero changes that heading style in the type scale; asking to change a button animation on a component changes the button in Foundational UI and Motion.
5. **Pages only change content and options.** Pages are assembled from approved components. On a page you edit copy, images, the theme of each section and the component's own options (variants); you never restyle or rebuild a component on a page. A page change that should apply everywhere goes back upstream into the component, element or foundation, with a consistency check everywhere it's used.
6. **Build from the bottom up.** Before building anything, break it into parts and look for each one from the top down: an existing component, then an element, then a Foundational UI piece, then a token. Build anything missing from the bottom up: a part with states or interaction, or one that could appear in more than one component, goes into Foundational UI first; a repeated piece (card, row) becomes an element; a whole section becomes a component; pages only list components. Example: a page needs an accordion and there is no accordion component. Build or reuse the Foundational UI accordion, make the accordion component from it, then use the component on the page. Never build the accordion straight into a component or page. When the right level isn't clear, ask before building.
7. **Layout rules are built in, not drawn per component.** Every component pads its sides with var(--m), never a fixed number. --m carries the margin for each breakpoint from Website › Layout and grows on wide screens so content stops at the max-width and centres; full-bleed backgrounds and the nav bar may run edge to edge while their content stays inside. Components respond at the Layout breakpoints (mobile, tablet, desktop). Opening a page on its own must behave like the built site when the window is resized.
8. **Every variation is an option.** Layout, width, content, buttons on or off, states and image overlays are options in the component's dropdown, not extra copies. Every image background has an Image overlay option.
9. **Pages are recreated from Figma using Library components only.** Each section is a Library component with its theme, options, page copy (title, text, breadcrumb trail, photo); Figma spacers are Section spacing sections, page-coloured by default. The header sits over a photo banner or hero and is filled otherwise. If Figma shows a section no component covers, add that component to the Library first (with its Figma link), then use it.
10. **Icons carry meaning.** A right-pointing arrow means a page to go to (Foundational UI arrow links). Anything that opens in place, like an accordion, uses up and down chevrons or plus and minus, never a right arrow. One accordion component serves FAQs and service details alike; only the page content changes.
11. **Check before review or publishing.** Every component and element file passes these checks: no hex, rgb or hsl values (colours come from theme roles and tokens; a colour that isn't a token is a missing token, added upstream); buttons are .btn with data-variant and data-size; fields are the Foundational UI .input, .select and .textarea; accordions and tabs are the Foundational UI ones; the section sits in the themed ui wrapper and links ui.js; side padding is var(--m) and gaps and type sizes come from the scales, with any deliberate off-scale value commented; no more than a few inline styles; copy uses data-slot and photo grounds data-slot-photo; real images from Brand › Imagery before grey placeholders (maps excepted); a note, a preview and choices in every option group. Where there is a Figma frame, compare a desktop screenshot of the build with the frame at 1440 wide and check heights, padding, gaps, type sizes, colours and radius against the Figma values, to within 1px. Fix a difference that repeats across components upstream, in the token or Foundational UI piece, not in each component.

Foundation settings taken from Figma: accordion 16px questions, 15px answers, weight 700, 16px row padding; breadcrumb separator chevron.

### What every component spec covers

A component isn't ready for review until each of these is documented.

- **Anatomy and variants.** Named parts, and every variant the pages need.
- **States.** Default, hover, focus, active, disabled, loading, error and empty, where they apply.
- **Responsive behaviour.** What changes between desktop and mobile, and what collapses or stacks.
- **Content rules.** Character limits, what truncates, what happens with no image.
- **Accessibility notes.** Keyboard behaviour, focus order, labels and target sizes.
- **Tracking and CMS fields.** Listed on Build and tracking.

### Buttons

Variants: primary (The main action in a section. One per view where possible.); secondary (Supporting actions beside a primary.); outline (Lower-emphasis actions, and buttons over images.); ghost (Toolbar and icon actions, menu triggers.); link (Open links: calls to action that read as text.); destructive (Remove, cancel or delete. Rare on marketing sites.).
Sizes: default 56px tall, 24px side padding, 16px text; sm 44px tall, 18px side padding, 14px text.
States: default, hover (`-hover` tokens), focus (2px ring with a 2px gap; never hidden), disabled (whole button at 50% opacity). Hover: the hover fill slides up from the bottom (Base 250ms, Standard) while the button grows 4% (Slow 400ms, Bounce). The fill is the primary button's text colour (primary) or the primary colour (secondary). Add a theme hover pair in the data when that would match the section background.
Icon-only buttons are square (width equals the height of the chosen size) and use the outline variant, with an `aria-label`. Sizes only change height, padding and text size; never restyle a button to make it bigger or smaller. Mobile uses the same sizes as desktop. Touch screens have no hover, so never put information or the only affordance in a hover state. Every variant shows every state (default, hover, focus, active, disabled) at every size, on every background theme, with the same markup; a button that looks different in one component is a bug, not a variant.

### Form fields

Field height 52px, 16px text, radius `md`. Label above, help text below, errors below with role="alert"; invalid fields get the destructive border and ring. Checkboxes and radios 20px.

### Header and navigation

- **Sticky, fixed height:** 72px on desktop, 64px on mobile (about a tenth of a phone screen). It doesn't shrink or hide on scroll; it gains the Raised shadow once the page scrolls. Background: White (Light theme).
- **Focus never hidden (WCAG 2.2, 2.4.11):** set `scroll-padding-top` on the page to the header height plus 12px (84px desktop, 76px mobile), so anchor jumps and tabbing never land under the header.
- **Collapse by content width:** the full link row shows from 1024px up; below 1024px it becomes a burger that opens a full-screen menu. Check the header at 768, 1024 and 1280px: if the links, actions and logo no longer fit with at least 24px between groups, raise the switch width rather than shrinking the type.
- **Transparent header:** not used. The header is always solid White.

### Navigation patterns

- **Sticky header is a fixed height.** 72px on desktop and 64px on mobile (about a tenth of a phone screen) unless the brand needs more. It doesn't shrink or hide on scroll; it gains a soft shadow once the page scrolls. Short, solid and with little motion (Nielsen Norman Group).
- **Focus is never hidden behind the header.** Set scroll-padding-top to the header height plus 12px, so anchor jumps and tabbing never land under it (WCAG 2.2, 2.4.11).
- **The link row collapses by content width.** State the width where links become a burger (default: below 1024px, so tablet uses the mobile menu) and check the header at 768, 1024 and 1280px. If links, actions and logo don't fit with 24px between groups, raise the switch width; don't shrink the type.
- **Transparent header: only over a hero (optional).** Allowed only on pages that open with a photo or colour hero; every other page uses the filled header. Three states, each with its own background, text, logo and button colours: transparent, filled and menu open. It fills once it would sit over anything but the hero, when focus moves inside it, and when a dropdown or the mobile menu opens; hover can fill it but is never the only trigger. The transparent state passes contrast on its own (overlay or solid colour at the top of the hero: 4.5:1 for nav text, 3:1 for icons and buttons). The change takes 250ms, instant under reduced motion. Turn it on with header.transparent.
- **Mobile menu is a full-screen panel.** Close button top right; focus is trapped inside while open.
- **Current page is marked.** In the menu and with aria-current, not by colour alone.
- **Breadcrumbs on pages two levels down or more.** Not on top-level pages.

### Form patterns

- **Labels sit above fields, always visible.** Placeholders are examples, never labels.
- **Mark optional fields, not required ones.** Most fields should be required; flag the exceptions with (optional).
- **Validate on submit, then live.** Don't show errors while someone is still typing their first attempt.
- **Errors sit under the field and in a summary.** Long forms get an error summary at the top that links to each field.
- **Confirm what happens next.** After submit, say what was sent and when they'll hear back.

### Overlays

- **Cookie banner never covers the primary CTA.** Sits at the bottom, under 30% of the viewport height on mobile.
- **Popups wait for intent.** No entry popups; exit or scroll-depth triggers only.
- **Every overlay closes with Escape.** And returns focus to whatever opened it.

### Elements

Repeated pieces. Change an element once and every section that uses it follows.

- **Card** (`card`) · Not started: Image, heading, line, open link
- **Feature item** (`feature-item`) · Not started: Icon, heading, line
- **Stat** (`stat`) · Not started: Number and label
- **Review card** (`review-card`) · Not started: Stars, quote, name
- **FAQ item** (`faq-item`) · Not started: Question and answer, from the accordion
- **Logo tile** (`logo-tile`) · Not started: One client or partner logo
- **Button pair** (`button-pair`) · Not started: Primary and secondary, side by side

### Sections

- **Header and navigation** · Not started: Desktop and mobile. Nav state on page load is an option: filled background, or transparent over an image hero (only on pages that open with one).
- **Hero** · Not started: Two variants Uses: button-pair.
- **Text block** · Not started: A block of text on its own. Options: text width, text style from the type scale and alignment. Edited per project.
- **Long form content block** · Not started: Sticky anchor links on the left with an active indicator; sections on the right built from Text block styles, Foundational UI buttons and full-width images. Anchor labels and section titles can differ. Customised heavily per project.
- **Map** · Not started: Full-width Google map. Previews use the stored map placeholder (assets/map-placeholder.svg); the build embeds Google Maps, styled per project in Google Maps or Snazzy Maps. A photo next to it is the Media component.
- **Section spacing** · Not started: Empty band between sections. Sizes XS, S, M (default), L, XL from sectionSpace; takes the page background by default and a theme can colour it. Match the sizes to the Figma spacing component at setup.
- **Media** · Not started: Full-width image or video band. Options: text overlay, or text and buttons; image overlay (gradient, or black at 0–50%). Default component for every build; customise per project.
- **Media column** · Not started: Image on one side, heading, text and buttons on the other. Edited per project; switch the image side with the toggle.
- **Card grid** · Not started: Three or more cards Uses: card.
- **Feature grid** · Not started:  Uses: feature-item.
- **Stats** · Not started:  Uses: stat.
- **Logo strip** · Not started:  Uses: logo-tile.
- **Google reviews** · Not started: Four columns Uses: review-card.
- **FAQ accordion** · Not started:  Uses: faq-item.
- **CTA band** · Not started:  Uses: button-pair.
- **Article body** · Not started: Rich text, with related articles Uses: card.
- **Form fields** · Not started: From Foundations · Basecoat
- **Footer** · Not started: 

### Imagery and graphics

- **Real people, real places.** Show the client's own team, customers and locations before stock.
- **Natural light.** Soft daylight, true colour, no heavy filters.
- **Room for type.** Leave clear space where headlines will sit.
- **Placeholders.** Until real photos arrive, a photo slot is a flat Light grey block with one centred line of text saying what goes there (for example 'Photo: team at the front desk'). Never fill a photo slot with an abstract graphic, gradient or illustration.
- Motif **Illustration watermark** (`@illustration.png`): Hero banners on Red 8. White at 10%, cropped off the corner.
- Motif **Slash motif**: The double slash from the wordmark, used as a divider or accent.
- Motif **Halftone texture**: The dot fill from the illustrations, used as a subtle background texture.
- Illustration `@illustration.png`: Person working across website wireframes, halftone line style
- Icons: Google `@icon-google.png`, Search `@icon-search.png`, AI and new `@icon-sparkle.png`.

### Page templates

- **Home:** Header and navigation → Hero → Feature grid → Stats → Google reviews → CTA band → Footer
- **Service:** Header and navigation → Hero → Feature grid → FAQ accordion → CTA band → Footer
- **Article:** Header and navigation → Article body → Card grid → CTA band → Footer
- **Listing:** Header and navigation → Hero → Card grid → CTA band → Footer
- **Contact:** Header and navigation → Form fields → Footer

### Page: Home (Approved)

Goal: Turn first-time visitors into enquiries. Main action: Book a call.

1. Header and navigation
2. Hero (designed theme)
3. Section spacing (designed theme; size: m)
4. Logo strip (designed theme)
5. Section spacing (designed theme; size: m)
6. Feature grid (Secondary light theme)
7. Section spacing (designed theme; size: m)
8. Stats (designed theme)
9. Section spacing (designed theme; size: m)
10. Google reviews (designed theme)
11. Section spacing (designed theme; size: m)
12. CTA band (designed theme)
13. Footer

### Page: Service A (In review)

Goal: Explain the service and get a quote request. Main action: Request a quote.

1. Header and navigation
2. Hero (Image theme)
3. Section spacing (designed theme; size: m)
4. Feature grid (designed theme)
5. Section spacing (designed theme; size: m)
6. Card grid (Secondary light theme)
7. Section spacing (designed theme; size: m)
8. FAQ accordion (designed theme)
9. Section spacing (designed theme; size: m)
10. CTA band (designed theme)
11. Footer

### Page: Contact (In design)

Goal: Make getting in touch effortless. Main action: Send enquiry.

1. Header and navigation
2. Hero (Secondary light theme)
3. Section spacing (designed theme; size: m)
4. Form fields (designed theme)
5. Footer

### Page: Article (Not started)

1. Header and navigation
2. Footer

### Build handoff

| Component | Events | Params | Partial | Content fields |
| --- | --- | --- | --- | --- |
| Header and navigation | nav_click | link_text, link_url, menu_level | Global: navigation (Structure) | links, ctaLabel, ctaUrl |
| Hero | cta_click | cta_text, cta_position=hero | Matrix: hero | heading, intro, image, primaryCta, secondaryCta |
| Buttons (Foundational UI) | cta_click | cta_text, cta_position | Field: link (Hyper) | label, url, variant (primary \| secondary \| outline \| ghost \| link), size (default \| sm) |
| Form fields | form_start, form_submit, form_error | form_name, field_name (errors only) | Matrix: form (Formie) | form, heading, successMessage |
| Card grid | card_click | card_title, card_position | Matrix: cardGrid | entries, heading, columns |
| FAQ accordion | faq_open | question_text | Matrix: faq | items (question, answer) |
| Google reviews | reviews_view | visible (element visibility) | Matrix: reviews | source, count |
| CTA band | cta_click | cta_text, cta_position=band | Matrix: ctaBand | heading, text, button |

## Do's and Don'ts

- Do build from the tokens in this file. Don't add a colour, size, radius, spacing or motion value that isn't a token; flag it instead.
- Do keep each section on one theme. Don't mix theme colours by hand.
- Do use the files in `brand/` for the logo. Don't redraw, recolour outside the approved grounds, or stretch it.
- Do use real photos from `imagery/` first, then grey photo placeholders with a centred caption. Don't fill photo slots with abstract graphics.
- Don't put hex, rgb or hsl values, raw inputs or one-off buttons in component files; use the tokens and the Foundational UI.
- Don't restyle a button to make it bigger or smaller; pick a size. Every button shows the same states, sizes and markup in every component.
- Don't ship Sample copy.
- Don't let anything sticky (header, cookie banner) cover the focused element.
- Don't put Red 8 text on Red 6.
- Don't put White text on Grey.
- Don't put White text on Pink.
- Don't put White text on Red 1.

### Build guardrails

Describe a section, or drop in a screenshot, Figma frame or sketch. We build it one section at a time, from the foundations.

- **One section at a time.** Every request becomes one component or section, built from the foundations and tokens. Never a batch of sections in one go.
- **No full pages from scratch.** A page is only assembled when every section on it maps to a component that is already Approved or Built. If any section has no component yet, stop and flag it. Build that component first.
- **Reuse before you add.** When content doesn't fit, first name the closest existing components and how they could stretch. The design lead decides whether one is good enough. A new custom component is the exception, not the default, so the site stays consistent.
- **Flag anything new.** Call out any section that needs a new custom module, and any value that isn't a token (colour, size, radius, spacing, motion). Don't quietly invent one.
- **Stages run in order.** Brand foundations (logo, base palette and themes, typography, at least 3 real photos), then Foundational UI (foundations, tokens, layout, accessibility, icons, motion), each approved before the next starts. Components and elements come next, then pages. Tone of voice, graphics, social templates and downloads are optional.
- **Change at the right level.** Before any edit, work out what is really being changed: a token, a Foundational UI piece, an element, a component or one page. Make it at the lowest level that keeps the whole system consistent, then check and report everything that uses it. One-offs only when asked for explicitly, flagged as overrides. Ask when the level is unclear.
- **Pages change content and options only.** Copy, images, section themes and component options are edited on pages. Styling and structure are changed in the component, element or foundation, so every page stays consistent.
- **Foundation changes follow maturity.** Early on, decisions made while building components often flow back into Foundations; later they rarely should. Check the stage below before proposing a foundation change.

Foundation maturity: **Forming** (0 components Approved or Built). Foundations are still settling. Changes found while building components are expected to flow back into Foundations: propose them, show the before and after, and apply once approved.

### Stage gates

Work happens in this order. A stage starts only when the one before it is complete, and later work never runs ahead of approvals.

1. **Brand foundations** (in progress). Needs the primary logo, a base palette and its colour themes, typefaces and a type scale, at least 3 real photos. Approved: Logo › Logos, Colour › Palette, Themes › Themes, Typography › Typefaces, Typography › Hierarchy, Imagery › Photography.
2. **Foundational UI** (in progress). Approved: Foundations › Buttons, Foundations › Links, Foundations › Breadcrumbs, Foundations › Arrow links, Foundations › Form fields, Foundations › Badges, Foundations › Alerts, Foundations › Tabs, Foundations › Accordion, Foundations › Spacing, Foundations › Corner radius, Foundations › Elevation, Foundations › Breakpoints, Tokens › Primitive colours, Tokens › Colour roles, Tokens › Feedback colours, Layout › Grid, Layout › Containers, Layout › Section rhythm, Accessibility › Automatic checks, Accessibility › Manual checks, Iconography › Iconography, Motion › Motion.
3. **Components and elements** (in progress). Every core component Approved or Built.
4. **Pages** (in progress).

Optional at any stage: tone of voice, graphics, social templates and downloads.

### Governance and self-optimisation

- **Rules build up as the work does.** Every decision made while building foundations, components and pages is recorded once: a rule in Patterns, a wording rule in Interface content, or a decision in the decision log (CHANGELOG.md). This file is regenerated from those records, so it grows more complete with every approved piece.
- **Foundations get harder to change over time.** Early on, component work may change the foundations; once several components are approved, foundations are locked in and a change needs explicit sign-off and a review of every affected component.
- **Client improvements flow back to the base.** Every change in a client's hub is logged as a pending change, marked system (would help any brand) or client (this brand only). System changes are compared against the base hub, approved one by one and applied there, so every new client hub starts from the improved version. A client hub can pull the latest base without losing its own brand.
- **Status lifecycle:** Not started → In design → In review → Approved → Built → Deprecated.

### Accessibility (WCAG 2.2 Level AA)

- **Keyboard order follows the visual order.** Tab through every template; nothing is skipped or trapped.
- **Focus is never hidden.** Sticky headers and cookie banners don't cover the focused element (2.4.11).
- **Skip link on every page.** First tab stop jumps to the main content.
- **Images have useful alt text.** Decorative images use empty alt; content images say what matters.
- **Motion respects reduced-motion settings.** Nothing essential relies on animation.
- **Errors are described in text.** Not by colour alone, and the message says how to fix it.
- **Help is in a consistent place.** Contact or help links sit in the same spot on every page (3.2.6).
