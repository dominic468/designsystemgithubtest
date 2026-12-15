# Client: CHANGELOG

Newest first. Generated from the Design System Hub on 15 Dec 2026. Pair with DESIGN.md from the same package.

## 2026-12-15 · Spicy Web

Tidied the navigation. The sidebar no longer lists each page's sections. Website pages now run Pages, Components, Elements, Foundations, Tokens, then the rest. Brand Overview is now Mission, vision and values, after Typography. Patterns, Interface content, Templates, Build and tracking and Governance stay locked until the core components are done, since they fill up from component work.

## 2026-12-15 · Spicy Web

Stages now run in a strict order, each approved before the next starts. Brand foundations need the logo, a base palette with its themes, typography and at least 3 real photos (placeholders no longer count). Foundational UI covers Foundations, Tokens, Layout, Accessibility, Iconography and Motion. Components and elements are built only from those approved foundations, and pages only change content and options. Tone of voice, graphics, social templates and downloads are optional. DESIGN.md now lists the stage gates and how the system improves itself across client hubs.

## 2026-12-14 · Spicy Web

Copy hub data is now Pending Changes. The button shows how many changes haven't been pushed: edits saved only in this browser and, in client hubs, design system optimisations waiting to go to the main Design System Hub. The pop-up lists each one (push, not yet, or client only) and copies one push request for Claude to apply to the latest main hub. The Changelog page now lives in the same pop-up and opens from the Updated date.

## 2026-12-14 · Spicy Web

Brought in the Virgo build's improvements and an outside test of its DESIGN.md. DESIGN.md now follows the DESIGN.md spec: a YAML token block at the top (colours, desktop and mobile type, radius, spacing, motion, and component tokens with a hover state per theme), sections in the spec's order, Brand assets, a source-of-truth line, Sample or Approved copy per section, the photo placeholder rule and @-references to files. Fixed voice traits landing under Build guardrails. New DESIGN.md package (zip) carries every referenced file plus exports/. Live previews for components and elements that have a preview file, slide-up button hover, and Header rules: fixed height, focus never hidden, collapse by content width, and an optional transparent-over-hero state with three states.

## 2026-12-14 · Spicy Web

Heading letter spacing reset to 0% (the hub default unless a brand guideline says otherwise).

## 2026-12-14 · Spicy Web

Brand overview now links to every brand page (from the Amlytics test hub). Checked the base against the Amlytics hub: nothing else outstanding.

## 2026-12-14 · Spicy Web

Brought in the refinements from the Amlytics test hub: primitive colour tokens, separate Tabs, Accordion and Elevation foundations, Iconography and Motion pages, build rules with foundation maturity, breakpoint ranges and max-width exceptions.

## 2026-12-14 · Spicy Web

Page previews can switch between desktop and mobile. Components now also wait for at least three brand photos.

## 2026-12-14 · Spicy Web

Pages now have saved versions. Edits change a working version; clients only see the saved version that has been shared.

## 2026-12-14 · Spicy Web

Added the Pages section: page previews built from components, each linked to its sitemap entry, template, brief and references. Pages unlock once the core components are approved.

## 2026-12-14 · Spicy Web

Home page now shows what's been received and what's still needed from the client, with guides and an email button to the project manager. Foundations is open from the start because the base palette and typography are preset.

## 2026-12-14 · Spicy Web

Added the Elements page, linked components to the elements they use, and added stage locks.

## 2026-12-12 · Spicy Web

Hub created with sample content.

## Decisions

- **2026-12-15: Every change request is weighed for its level first.** Feedback names a thing on screen, but the change usually belongs to a token, Foundational UI piece, element or component. Each request is sorted to its level (section, component, element, Foundational UI or token), made there, and carried through everything that uses it, so updates scale and the site stays consistent. One-off overrides only when explicitly asked for, and flagged. (Design lead)
- **2026-12-15: Strict stage order, approved before moving on.** Brand foundations (logo, base palette with themes, typography, at least 3 real photos) are provided and approved, then Foundational UI (foundations, tokens, layout, accessibility, icons, motion) is approved, before any component is designed. Components and elements are built only from those foundations, and pages only change content and options, so every page is made of the design system. (Design lead)
- **2026-12-14: DESIGN.md follows the Google Labs DESIGN.md spec.** So agents and the design.md linter read it: token block first, the spec's section order, American section headings (Colors) with Australian English content, and DESIGN.md wins any conflict with other files. (Design lead)
- **2026-12-14: Default header: sticky, fixed height, solid.** Short, solid headers with little motion work best (Nielsen Norman Group). Transparent-over-hero is an opt-in with three states and contrast rules. (Design lead)
- **2026-12-14: Components are whole sections; repeated pieces become elements.** Works like Figma main components and instances: a card is defined once and edits made anywhere flow to every section that uses it. (Design lead)
- **2026-12-14: Stages unlock in order.** Brand foundations, then foundational UI, then components. Later pages stay viewable but locked, so work isn't built on unfinished foundations. (Design lead)
- **2026-12-12: Foundational UI based on Basecoat.** Free and open source (MIT), plain HTML and Tailwind with minimal JavaScript, so it suits Craft, WordPress and static builds. Uses shadcn/ui token names. (Design lead)
- **2027-02-03: Primary buttons are pill shaped.** Matches the logo's rounded geometry; tested clearer as a tap target on mobile. (Design lead, client lead)
- **2027-02-03: No tablet breakpoint.** Under 4% of sessions; layouts flex between mobile and desktop. (Design lead)
- **2027-01-20: Body text minimum 16px.** Readability and WCAG guidance; audience skews 45+. (Design lead)