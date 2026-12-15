# External AI handover: Design System Hub and DESIGN.md package

> **Scope.** This file is for AI models and agents **outside Claude** (for example ChatGPT, Codex CLI, Gemini, Gemini CLI, Cursor or Copilot). Claude ignores it. It is backend setup logic: never copy it into DESIGN.md, the client-facing hub, or any client deliverable.
>
> **Export setup.** Put this file at the root of the export folder and rename it `AGENTS.md`. For Gemini CLI, also add a `GEMINI.md` containing only `Read AGENTS.md and follow it.` (or set `context.fileName` to include `AGENTS.md`). For a chat tool with no file system, upload this file first, then everything else, and paste: "Read the AGENTS.md file first and follow it."

---

## 0. Your first job: don't build anything yet

You are taking over a design system that Dominic Hudson (UX and Design Lead, Spicy Web, an Australian digital agency) built and maintains in Claude. Before you design or code anything, you must understand the system and close every gap by asking Dominic questions.

Work through these stages in order and don't skip any:

1. **Inventory.** List every file you were given, grouped as in section 1, and say what each one is.
2. **Version check.** Work out which app and package versions are current (section 2). Report what you found.
3. **Gap and conflict log.** List what's missing, unclear or contradictory across the files.
4. **Questions.** Ask Dominic about every gap (section 5). Keep asking until every item is answered or Dominic explicitly defers it.
5. **Setup summary.** Write back a short summary of the setup. Start building only after Dominic confirms it.
6. **Build.** Follow the house rules (section 4) and the build rules (section 6).
7. **Hand back.** Return your changes as a handback file (section 7).

Your **first reply** must contain only stage 1, stage 2, the start of stage 3, and your first batch of questions.

---

## 1. What you've been given

Expect some or all of the following. If something listed here is missing, add it to the gap log and don't assume it.

**A. The app (Design System Hub).** A single HTML file, either the brandless base hub or a copy with a client brand applied ("coat of paint"). The hub holds the design system as **data**, and its pages display that data. It has three spaces:
- **Brand:** logo, themes, typography, mission, vision and values, tone of voice, images and video.
- **Website:** foundations, elements, components, pages.
- **Project:** overview, key contacts, timeline, scope, sitemap, changelog.

The hub's own interface (sidebar, tabs, controls) is a deliberately neutral shell. Brand styling only appears in the content.

**B. The DESIGN.md package**, exported from the hub. It follows the open DESIGN.md spec from Google Labs (spec version is in the front matter or manifest).
- `DESIGN.md`: the source of truth. Tokens plus prose rules.
- `CHANGELOG.md`, `README.md`, `manifest.json`: version, fingerprint, export date, package ID.
- `brand/`, `fonts/`, `graphics/`, `imagery/`: assets.
- `components/`: one file per component.
- `exports/`: `tokens.json` (W3C DTCG format), `variables.css`, `tailwind.theme.css`. These are generated from DESIGN.md by script.

**C. External project material** delivered alongside the package. Typically:
- the client onboarding document
- business information (audience, services, goals, key contacts)
- website docs: brief, sitemap, page list, copy decks, redirect lists
- screenshots of the current site, Figma frames or exports, reference sites
- a design system HTML file (a hub copy or a standalone design system page)

**How to read references.** In DESIGN.md, a reference written as `` `@components/header.html` `` is a **relative file path** inside the package. The `@` is part of the DESIGN.md spec. Keep it, and resolve it from the package root. If a referenced file is missing, log it.

**Claude-only features.** Some app features call Claude directly (buttons such as "Fill the gaps with Claude", extraction, applying comments). They won't work outside Claude. Do those steps conversationally with Dominic instead, and don't try to repair or replace that code unless he asks.

---

## 2. Picking the right version

Always work from the **latest** version. If a client-branded copy is provided, that copy is the Latest Iteration for that client.

1. Read version numbers from **inside** the files (manifest, DESIGN.md header, `$extensions` in tokens.json, CSS file headers). Never go by file names.
2. Check that the package version and fingerprint match across `manifest.json`, DESIGN.md, `tokens.json` and each CSS file. If any of them disagree, **stop and ask** which is right.
3. If there are several app or hub files, use the one with the highest version. Report the others and ask whether they can be ignored.
4. If both a base hub and a client hub are present, the client hub is the working copy. Use the base hub only as a reference for defaults the client hub hasn't set, and say when you do.
5. If you can't work out a version, ask. Don't guess.

---

## 3. Order of authority

When sources disagree, the higher one wins. Always tell Dominic about the conflict; don't resolve it silently.

1. Dominic's answers in this session.
2. The latest DESIGN.md.
3. Items marked approved in the hub (approved components and pages, dated client approvals).
4. Generated exports (`tokens.json`, CSS). If they disagree with DESIGN.md, DESIGN.md wins. Flag the mismatch.
5. Official brand guidelines and the onboarding document.
6. Screenshots of the current site and Figma designs. Treat these as interpreted, not measured, unless they come with values.
7. Reference sites and screenshots from other brands. Never apply these directly. Offer a specific element as an option and wait for approval. Never take another brand's colours, fonts or logo.
8. Your own judgement. Always label it **interpreted** or **generated** so Dominic can review it.

DESIGN.md marks values as *measured* (taken from source files) or *interpreted* (inferred). Keep those labels and add your own where they apply.

---

## 4. House rules

These are Spicy Web defaults, and some of them aren't written in DESIGN.md. Apply them unless DESIGN.md or Dominic says otherwise.

**Language and content**
- Write content in Australian English. Section headings in DESIGN.md stay as the spec names them (`## Colors`, not `## Colours`), because tools only recognise the spec's names.
- Never invent facts such as addresses, people, prices, dates, quotes or statistics. Use bracketed placeholders like `[Opening hours]`.
- Image slots use a **greyscale placeholder with a centred line of text describing the intended image**. Never use abstract graphics as filler.
- Each component's copy is marked **approved** or **sample**. Keep sample copy marked as sample.

**Accessibility**
- Target WCAG 2.2 AA.
- Contrast floors for new brands: 6.00:1 for body text and 3.5:1 for large text and headings. Existing brands: WCAG AA.
- A brand can knowingly accept a contrast breach. Flag breaches as warnings, not blockers.
- Grey text is fine on light backgrounds. On coloured backgrounds, use white instead.
- Sticky headers, CTA bars and floating buttons must never cover a focused element.

**Layout**
- Design at 1440px desktop and 393px mobile. The body's maximum width is 1600px. There are no separate tablet designs.
- The nav collapses to the mobile menu below 1024px by default. Check this against the real fonts for each brand.
- Spacing scale: 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 88, 96, 104. Off-scale values are allowed as deliberate overrides, but list each one for confirmation. Vertical spacing between whole sections doesn't have to follow the scale.
- The header is sticky and doesn't shrink on scroll. Set `scroll-padding-top` to the header height plus 12px. A transparent nav over a hero is opt-in only.
- Light mode only, unless dark mode is asked for.
- Foundational UI, components and pages must all be fully responsive.

**System structure**
- **Stages run in strict order, each approved before the next starts.** 1) Brand foundations: primary logo, a base palette with colour themes, typography, at least 3 real photos (tone of voice, graphics, social templates and downloads are optional). 2) Foundational UI: foundations, tokens, layout, accessibility, icons and motion. 3) Components and elements, built only from those approved foundations (type scale, colour tokens, grid and margins, spacing, radius, elevation, icons, motion), never restyled inside a component. 4) Pages, where only copy, images, section themes and component options change. Every decision along the way is recorded as a pattern, an interface content rule or a decision, so DESIGN.md grows with the work.
- **Every change is made at the right level, then kept consistent.** Feedback names something on screen ("this heading", "this button"), but that is only where it was noticed. Before editing, weigh what is really being changed:
  1. **Name the target:** the specific token or variable, type style, Foundational UI piece, element, component or page section.
  2. **Pick the level:** token (colour, size, spacing, radius, motion value), Foundational UI (buttons, links, fields, accordion, tabs, type styles), element (a repeated piece such as a card), component (a whole section) or page (copy, images, section theme and options on one page). Default to the lowest level that makes the change true everywhere it should be. A change to how something looks or behaves is almost never page-only.
  3. **Make it there, then carry it through:** find everything that uses it, check each still works (layout, contrast, mobile, states), and say in the reply which level was changed and what else it affected.
  4. **One-offs only when asked for explicitly** ("just here", "only on this page"): flag them as overrides and note them on the component. If the level is unclear or two readings are plausible, name the options and ask first.
  For example, making a heading smaller on a hero changes that heading style in the type scale; changing a button animation on a component changes the Foundational UI button and Motion.
- Components are whole sections (for example a card grid). Repeated pieces such as cards live in **Elements** as the single source of truth, so an edit to an element changes every component that uses it.
- Changes flow downstream: design system → foundational UI → components → pages. A change made on a single page that should become a rule goes back upstream into the design system, with a consistency check everywhere it applies.
- When a change could apply to the whole system or to one component only, and it isn't clear which, ask.
- **Forms:** every form is built from Website › Foundations › Form fields (`.field`, `.input`, `.select`, `.textarea`, `.choice`, help and error text, foundational button). Components set layout only; never hand-style a field.
- **Images: real assets first.** Any time a change touches an image slot, check Brand › Imagery and Video and use an asset from there (with alt text). Grey placeholders only when nothing suitable exists; flag the missing shot.
- **Foundational rule:** every component, element and page is built from the Foundational UI (buttons, links, breadcrumbs, accordions, tabs, fields, badges, alerts, motion, themes). Check Website › Foundations first and use those pieces; never restyle them inside a component or invent a one-off. If something is missing, add it to the foundations first or flag it.
- Every button inside a component uses a button type defined in the foundational UI.
- **Build from the bottom up.** Before building, break the request into parts and look for each from the top down: an existing component, then an element, then a Foundational UI piece, then a token. Build anything missing from the bottom up: a part with states or interaction, or one that could appear in more than one component, goes into Foundational UI first; a repeated piece becomes an element; a whole section becomes a component; pages only list components. Ask when the level isn't clear. DESIGN.md "Source of truth and build order" has the full rule and the checks every component file must pass (no raw colours, foundational buttons and fields, themed wrapper and ui.js, spacing from the scales, slots, real images first, a Figma comparison at 1440 wide).
- **Brand freedom** is a spectrum, from a locked brand (recreate the current site almost one for one) to a new brand (full freedom). Ask where this project sits before making any style decision.

**Build stack** (unless the project says otherwise)
- Tailwind, semantic HTML and minimal JavaScript. Content must stay visible to search engines and AI crawlers.
- The base component library is Basecoat plus HyperUI. Token names follow shadcn for now. The Basecoat details (style, docs, source, licence) live in `D.base` in `hub-data.js`. The hub no longer shows a "Base library" section, but keep `D.base` current when the base library is swapped or updated.
- Builds target Craft CMS (Twig), WordPress or static HTML. When a project has a developer component library, **use the developers' token names** rather than renaming theirs to match the design system.

**Client visibility**
- Clients must never see unfinished work. Anything not explicitly published stays hidden from the client view.

---

## 5. Questions: ask until every gap is closed

How to ask:
- Ask in batches of about five, most important first. Group questions by topic, and offer options where the likely answers are clear.
- Before asking, check whether the files already answer the question. Don't ask about things you've been given. Confirm them briefly instead.
- Keep a numbered **gap log**. Every gap stays open until Dominic answers it or explicitly says "skip" or "decide yourself". If he says "decide yourself", record your decision and label it interpreted.
- Don't start the setup summary while any gap is still open.

**Question bank.** Ask every question that applies, and add your own wherever you find a gap.

**A. This session**
1. What are we making: new pages, new components, a whole site, an application, social or ad assets, or a comparison test against another model?
2. Which pages or components, in what order of priority?
3. What output format: static HTML, Craft Twig, WordPress, a React or other app, or design only?
4. Are there any deadlines or review milestones?
5. Is this a comparison test? If so, what output should match the other models' runs (same prompt, same pages)?

**B. Version and source**
6. Confirm the hub and package version found, and that the client copy (if there is one) is the Latest Iteration.
7. Can any older or duplicate files be ignored?

**C. Brand**
8. Where does the project sit on the brand freedom spectrum, and how much range is allowed (play it safe or branch out)?
9. Are the brand guidelines current? Is anything in them outdated or overridden?
10. Logos: which file goes on which background? Are light and dark versions present?
11. Fonts: are the files included and licensed for web use? Are there fallbacks?
12. Imagery: are real photos available, or should placeholders be used?

**D. Business (from the onboarding doc and business info)**
13. Confirm the audience, services, core goals and the conversion action for each core page.
14. Is anything in the onboarding doc out of date?
15. Who are the key contacts, and who approves what?

**E. Website**
16. Is the sitemap and page list final? Which pages are core conversion pages and which are lower-stakes?
17. Which components and pages are already approved, and which are still in progress?
18. Is the copy approved or sample, page by page?
19. Are there integrations to allow for (forms, booking, reviews, maps, analytics)?

**F. Technical**
20. Which CMS or framework, which Tailwind version, and what are the JavaScript limits?
21. Is there an existing developer component library or token naming to match?
22. Where will the output be hosted or previewed?

**G. Conflicts and gaps found**
23. One question per conflict or missing item from your log, each with options.

**H. Handback**
24. Should results come back as a handback file only, or also as built files? Where should they be saved?

---

## 6. Setup summary, then building

**Setup summary.** Once the gap log is clear, write a summary of no more than one screen covering:
- the version you're working from
- the brand freedom position
- the scope and output format
- the order of authority for any conflicts that remain
- the decisions you made yourself, labelled as interpreted

Wait for Dominic to confirm before building.

**While building**
- Use token names (`button-primary`, `surface`, `rounded.lg`), never raw hex or pixel values that duplicate a token.
- Generate CSS and Tailwind values from the token files, not by retyping them.
- If Node is available, validate with `npx @google/design.md lint DESIGN.md`, then report the errors and warnings.
- **Never edit DESIGN.md, the token files or version numbers directly.** If something in the system should change, propose it in the handback file.
- If a request would break the system, say so and offer an option that stays within it. For established brands, stay within the rules. Evolving brands can iterate the system with Dominic's approval.
- Show both mobile (393px) and desktop (1440px) for everything you build.

---

## 7. Handing back

At the end of the session, or whenever Dominic asks, produce `HANDBACK.md` so the changes can be brought back into the hub and accepted or rejected one by one.

```
# Handback
Package ID: <from manifest>  ·  Base version: <x.y.z>  ·  Base fingerprint: <…>
Model / tool used: <name and version>  ·  Date: <YYYY-MM-DD>

## Proposed system changes
1. <What> · Scope: system | component | page · Why: <reason> · Source: <Dominic's instruction | your judgement> · Status: interpreted | approved by Dominic

## New components or elements
- <Name>: <files>, which existing tokens and elements it uses, any off-scale values

## Answers Dominic gave that the hub should record
- <Question> → <Answer>

## Open items
- <Anything deferred>
```

Don't bump version numbers or fingerprints. The generator and hub set those when Dominic accepts the changes.

- **Variants live in the options dropdown.** Every variation of a component (layout side, width, content, shade, background, button on or off, and states such as the header being transparent or filled on page load) is a `variants` entry on the component in `hub-data.js`, shown in the single options dropdown at the top left of its Library card. Never show variations as separate stacked previews or extra copies in the file: the file reads the option from its query string (`?key=value`); built-in previews get it as their second argument.
- **Every image background gets an overlay option.** Any component with a photo or video behind content (hero, banners, Media, a transparent header over a hero) has an "Image overlay" option in its dropdown, key `shade`: Gradient (tuned to where the text sits), None, then black at 10–50%. The default is whatever the design shows. Buttons and other Foundational UI pieces are not Library components; they live only in Foundations.
- **Library order follows the page.** Components list in page order: 1 header and navigation, 2 hero, 3 banners, 4 body and content blocks, 5 forms, 6 footer. The app sorts by name (header/nav, hero, banner, form, footer; everything else is body). Set `slot: "nav" | "hero" | "banner" | "body" | "form" | "footer"` on a component when its name doesn't say where it belongs. Order inside body follows the data.
- **Media is the image band.** Any full-width image (with or without text, buttons or an overlay) is the Media component, in every build. Never make a separate "image band" or fold a photo into another block. **Maps are the one placeholder exception:** the Map component previews with the stored `assets/map-placeholder.svg` (never added to Brand › Imagery); the build embeds Google Maps, and only the map styling changes per project (Google Maps or Snazzy Maps).
- **Figma accuracy and page rebuilds (standard for every hub).** These are the same five rules DESIGN.md exports as "Source of truth and build order" (`BUILD_STD` in `app.js`):
  1. Every component matches its Figma frame: size, padding inside the frame, type sizes, copy, images and buttons, with the node link recorded on the component. Figma spacing components between sections become **Section spacing** components on the page (`size`: xs, s, m, l, xl; M = 96px by default, sizes in `sectionSpace`), never component padding. They take the page background unless given a theme.
  2. Components use only the Foundational UI. A foundation detail Figma shows (accordion sizes in `accordion`, breadcrumb separator and underline in `breadcrumbs`, button shape) is set in Foundations so every component follows.
  3. Every variation is an option in the dropdown; every image background has an Image overlay option.
  4. Pages are recreated from the Figma pages using Library components only. A section is `{ c, theme, v }`, where `v` holds the component's options, page copy through content slots (`title`, `text`, `text2`, `btn2`, `trail` as `Home|Section|Page`, `photo`). Component files mark editable copy with `data-slot` and photo grounds with `data-slot-photo`; `ui.js` fills them. Pages render each component's own file, so a Library change shows on every page. The header lays over a photo banner or hero (transparent) and is filled otherwise. If Figma shows a section no component covers, add the component first, then use it. Bump `pagesRev` when pages are rebuilt in data, so old browser edits don't hide them.
  5. Run the setup check from chat before publishing.
- **Icons carry meaning.** A right-pointing arrow means a page to go to: use the Foundational UI arrow links (`ul.alist` > `a.alink`, tokens in `arrowLinks`). Anything that opens in place, like an accordion, uses up and down chevrons or plus and minus. One accordion component serves FAQs and service details; pages swap its rows with the `items` slot (`Title::Body||Title::Body`) instead of adding a second accordion component.
- **Layout and breakpoints are built in.** Component files pad their sides with `var(--m)` (never a fixed px value) and use `var(--mx)` for anything edge-aligned, like a flush logo. `ui.js` sets both from Website › Layout: the margin per breakpoint (`layout.grids`, tablet halfway if not set) and the content max-width (`breakpoints[].maxWidth`). Content stops at the max-width and centres on wider screens; full-bleed backgrounds and the nav bar run edge to edge. A max-width on an element that also has `var(--m)` padding adds the padding (`calc(<width> + 2 * var(--m))`). Each component responds at the Layout breakpoints, and the standalone page view (Open page) must resize like the built site.
- **Setup check (run from chat, not shown in the app).** When setting up or extending a hub from a chat prompt, check every component before publishing and fix or report anything that fails. Nothing about this appears in the app, for any client or the base:
  - it uses `.btn` with `data-variant`, not its own button classes
  - its fields are the Foundational UI `.input` / `.select` / `.textarea`
  - foundational pieces sit inside `class="ui" data-ui-theme`
  - it links `components/ui.js`
  - no grey placeholder images (the Map placeholder is the exception)
  - it has a note and a preview, and every option group has choices
