# Design System Hub: guide for Claude

Read this before you touch the hub. It ships inside every copy of the app (base and client), so it works in any Claude project, and in an exported package wherever the hub ends up hosted.

> **Other AI models:** read `AGENTS.md` instead. This guide is for Claude.

---

## 1. What this app is

The Design System Hub is Spicy Web's client-facing brand guideline, design system and project hub, built and maintained by Dominic Hudson (UX and Design Lead). It has three spaces:

- **Brand:** logo, colour, themes, typography, mission, vision and values, tone of voice, imagery, graphics.
- **Website:** pages, components, elements, foundations, tokens, then layout, accessibility, iconography, motion and the system pages (patterns, interface content, templates, build and tracking, governance).
- **Project:** overview, key contacts, timeline, scope, sitemap with redirects, changelog.

It's the source of truth during the design phase. It exports a DESIGN.md package for developers, Figma and AI tools.

**Two kinds of copy**

- **Base hub** (`meta.role: "base"`): the brandless master. Link: https://claude.ai/artifact/Shx6tMfmRmeYor4WcdB8XX. Edit it only from the "AI Design System" Claude project, and only when Dominic asks.
- **Client hub** (`meta.role: "client"`): a copy of the base with one client's brand applied. Each client hub lives in that client's Claude project.

## 2. Files

| File | What it is |
| --- | --- |
| `index.html` | App shell. The hidden admin comment at the top (the gate for other AI models) must stay in every copy. |
| `app.js` | Renders every page from the data. Don't put brand content here. |
| `hub-data.js` | **The source of truth.** `window.HUB` holds every value the pages show. |
| `HUB-GUIDE.md` | This guide. |
| `AGENTS.md` | Handover for AI models outside Claude. Leave it unchanged. |
| `figma-design-rules.md` | Template. When there's a Figma file, fill it in before changing any hub data (every value tagged Figma variable, Figma style, measured or derived), then set `figmaRules: "figma-design-rules.md"` so DESIGN.md points at it and the package ships it. |
| `brand/`, `fonts/`, `graphics/`, `imagery/`, `components/` | Client assets, added per project. The base ships with sample assets only. Photos go in `imagery/` as JPEG (the hub treats PNG photos as transparent cut-outs), stock photos with their ID and licence in `credit`. |

**Main sections of `hub-data.js`**
- `meta`: client name, role, hub name, whether the data is still sample.
- `optimisations`: the Pending Changes log (section 6).
- Brand: `colours`, `themes`, `combos`, `type`, `logo`, `voice`, `imagery`, `graphics`.
- Website: `tokens`, `layout`, `spacing`, `radius`, `breakpoints`, `header`, `buttons`, `fields`, `components`, `elements`, `mockups`, `guardrails`.
- Rules and status: `governance` (lifecycle and decisions), `stages` (gating).
- Project: `project` (facts, goals, contacts, client to-dos), `sitemap`, `downloads`.
- Layout: `home`, `spaces` (pages and their published, draft or hidden status).

**Change data, not pages.** Restyling the hub for a client means editing `hub-data.js` and adding assets. The page layouts in `app.js` stay the same for every client.

## 3. Starting a new client hub

1. **Ask first.** Before copying anything, check the client project's files (onboarding doc, brief, brand guidelines, sitemap, screenshots), then ask Dominic about anything still missing:
   - Client name and how the hub should be titled.
   - **Brand freedom:** where the project sits between locked guidelines and a new brand, and how far it may move ("play it safer" or "branch out").
   - Are the brand guidelines current? Logo files for light and dark backgrounds? Font files and web licences? Real photos (components unlock only after at least 3)?
   - Core conversion pages, the sitemap, and any old URLs that need redirects.
   - Key contacts and the project manager (the PM's address is used for the home page "Email" buttons), the timeline and the CMS.
   - Which pages are irrelevant to this client and should be hidden.
   - Is there a Figma file? Ask for the link. If there is one, step 3 applies.

   Keep asking until every gap is answered or Dominic says to decide yourself. Label anything you decide as interpreted.
2. **Copy the latest base.** Read the base hub from its link, always the live version. Make a new artifact titled "[Client] Design System Hub" with every file from the base. Set `meta.role: "client"` and `meta.client`, and set `meta.sample: false` once real data is in.
3. **Figma first, when there's a Figma link.** Before building anything, read the client's Figma file with the Figma tools (metadata for the page and frame list, design context and screenshots per frame). Most of the website is usually already designed there: the navigation bar, hero sections and most sections. Build every designed section as a component:
   - one HTML file per section under `components/` (sharing one `components/<client>.css` with the Figma tokens), plus an entry in `D.components` with `preview`, `note`, `status: "In review"` and `core: true` for the header, hero, main card grid, CTA band and footer;
   - repeated pieces (cards, rows, review cards, form fields) as `D.elements` with their own files, referenced from components through `uses`;
   - placeholder photos as grey boxes with a centred line describing the shot, never abstract filler; copy marked **Sample copy** unless it's approved;
   - the Figma nav, footer and in-page links feed the sitemap. Where the Figma labels differ from the sitemap doc, Figma wins; use both together to fill it out.
   Build them at setup, but leave the gate alone: Components stays locked (faded, with the lock note) until Foundational UI is done, so the client reviews foundations first. Record the Figma node link on each component so it can be re-checked.
4. **Stage 1: minimal.** Add the client's logo and core brand colour only, with neutral type. Pages that haven't been worked on stay visible, with their descriptive text kept and the content left blank.
5. **Stage 2: coat of paint.** When the design concept and DESIGN.md are ready to share, apply the full system (colours, themes, type, voice, imagery) and reveal more pages.
6. **Hide, don't delete.** Pages irrelevant to the client are set to `hidden`, never removed.

## 4. Rules every hub follows

**Forms: always from the Foundational UI form pieces.** Every form (contact, booking, referral, newsletter, any field anywhere) is assembled from Website › Foundations › Form fields: `.uform`, `.field` with its label, `.input`, `.selw`/`.select`, `.textarea`, `.fieldset` with `.choice` checkboxes or radios, switches, help text, error text with `role="alert"`, and a foundational button. Styling comes from the foundations first; a component file only sets layout (columns, spans, spacing). Never hand-style an input, select or checkbox.

**Images: real assets first.** Whenever a change touches an image slot (a component, element, page or mockup), check Brand › Imagery and Video first and use a fitting asset from there, with real alt text. A grey placeholder is only allowed when the asset pages have nothing suitable; if so, say which shot is missing. Replace any grey placeholder you come across the same way.

**The foundational rule: everything is built from the Foundational UI.** Before adding or changing any component, element, page or export, check Website › Foundations and use those pieces: buttons by variant and size, links, breadcrumbs, accordions, tabs, form fields, badges, alerts, motion and themes. Never restyle a foundational piece inside a component or invent a one-off. In component files, wrap each section in `class="ui" data-ui-theme="<theme id>"`, use the foundational markup (`.btn` with `data-variant`, `.bcrumb`, `.accordion`, `.field`/`.input`, `.tabs`), and link `components/ui.js`: inside the hub it pulls the live Foundational UI rules and the theme's role colours, so the Library always matches the Foundations page. If a project needs something the foundations don't have, add it to the foundations first (or flag it), then use it. This applies to the whole app and everything it builds, not only the Library.

**The hub's own interface** (sidebar, tabs, controls) stays a neutral shell on every client. Brand styling only appears in the content.

**Gating** (`stages`, strict order). Each stage must be complete before the next starts:
1. **Brand foundations:** the primary logo, a base palette with colour themes built from it, typography (from the brand guidelines or chosen with Spicy Web), and at least 3 real photos in Imagery (placeholders don't count). The Logo, Palette, Themes, Typefaces, Hierarchy and Photography sections are each marked approved. Tone of voice, Graphics, Social templates and Downloads are optional and never gate anything.
2. **Foundational UI:** Foundations, Tokens, Layout, Accessibility, Iconography and Motion, every section approved. The base ships preset icons and motion so this stage has a starting point.
3. **Components and elements:** built only from the approved foundations (type scale, colour tokens, layout grid and margins, spacing, radius, elevation, icons, motion). The stage is complete when every core component is Approved or Built.
4. **Pages:** assembled from approved components. On a page you change copy, images, section themes and component options only. Patterns, Interface content, Templates, Build and tracking and Governance unlock at the same time, since they fill up from component work.

Locked pages stay in the nav with a lock icon, faded content and a note listing exactly what's still needed. Word it so it signals the client needs to act, without implying Spicy Web stops work until they do. `done: true` on a stage is an admin override; record why in the decision log. Patterns, Interface content and the decision log grow at every stage and feed DESIGN.md.

**Publishing:** clients see only pages marked `published`. They must never see unfinished work. Pages keep version history of intentional saves only. Record client approvals per section with a date.

**System structure**
- Components are whole sections. Repeated pieces such as cards live in Elements as the single source of truth. Editing an element anywhere updates every component that uses it.
- Changes flow downstream: foundations → foundational UI → components → pages. A page-level change that should become a rule goes back upstream, with a consistency check everywhere it applies.
- **Every change is made at the right level, then kept consistent.** Feedback names something on screen ("this heading", "this button"), but that is only where it was noticed. Before editing, weigh what is really being changed:
  1. **Name the target:** the specific token or variable, type style, Foundational UI piece, element, component or page section.
  2. **Pick the level:** token (colour, size, spacing, radius, motion value), Foundational UI (buttons, links, fields, accordion, tabs, type styles), element (a repeated piece such as a card), component (a whole section) or page (copy, images, section theme and options on one page). Default to the lowest level that makes the change true everywhere it should be. A change to how something looks or behaves is almost never page-only.
  3. **Make it there, then carry it through:** find everything that uses it, check each still works (layout, contrast, mobile, states), and say in the reply which level was changed and what else it affected.
  4. **One-offs only when asked for explicitly** ("just here", "only on this page"): flag them as overrides and note them on the component. If the level is unclear or two readings are plausible, name the options and ask first.
  For example, making a heading smaller on a hero changes that heading style in the type scale; changing a button animation on a component changes the Foundational UI button and Motion.
- Every button inside a component uses a button type from the foundational UI.
- The same goes for every other foundational UI piece used inside a component: breadcrumbs, accordions, tabs, links and form fields take their styling from the Foundations page (on dark grounds, use the dark-theme colour roles), never a one-off style.
- Motion and interactions come through the same way. Component files link `components/ui.js`, which carries the Foundational UI interactions (accordion open and close, one panel at a time) and, inside the hub, reads durations and easings live from the Motion page. Shared styles for those pieces (such as `.accordion`) live in the client stylesheet. A project can override motion or an interaction in a single component file when it needs to; note the override in the component's note.
- **Variants live in the options dropdown.** Every variation of a component (layout side, width, content, shade, background, button on or off, and states such as the header being transparent or filled on page load) is a `variants` entry on the component in `hub-data.js`, shown in the single options dropdown at the top left of its Library card. Never show variations as separate stacked previews or extra copies in the file: the file reads the option from its query string (`?key=value`); built-in previews get it as their second argument.
- **Every image background gets an overlay option.** Any component with a photo or video behind content (hero, banners, Media, a transparent header over a hero) has an "Image overlay" option in its dropdown, key `shade`: Gradient (tuned to where the text sits), None, then black at 10–50%. The default is whatever the design shows. Buttons and other Foundational UI pieces are not Library components; they live only in Foundations.
- **Library order follows the page.** Components list in page order: 1 header and navigation, 2 hero, 3 banners, 4 body and content blocks, 5 forms, 6 footer. The app sorts by name (header/nav, hero, banner, form, footer; everything else is body). Set `slot: "nav" | "hero" | "banner" | "body" | "form" | "footer"` on a component when its name doesn't say where it belongs. Order inside body follows the data.
- **Media is the image band.** Any full-width image (with or without text, buttons or an overlay) is the Media component, in every build. Never make a separate "image band" or fold a photo into another block. **Maps are the one placeholder exception:** the Map component previews with the stored `assets/map-placeholder.svg` (never added to Brand › Imagery); the build embeds Google Maps, and only the map styling changes per project (Google Maps or Snazzy Maps).
- **Figma accuracy and page rebuilds (standard for every hub).** These are the rules DESIGN.md exports as "Source of truth and build order" (DESIGN.md is the full list, including the build-from-the-bottom-up rule and the checks before review) (`BUILD_STD` in `app.js`):
  1. Every component matches its Figma frame: size, padding inside the frame, type sizes, copy, images and buttons, with the node link recorded on the component. Figma spacing components between sections become **Section spacing** components on the page (`size`: xs, s, m, l, xl; M = 96px by default, sizes in `sectionSpace`), never component padding. They take the page background unless given a theme.
  2. Components use only the Foundational UI. A foundation detail Figma shows (accordion sizes in `accordion`, breadcrumb separator and underline in `breadcrumbs`, button shape) is set in Foundations so every component follows.
  3. Every variation is an option in the dropdown; every image background has an Image overlay option.
  4. Pages are recreated from the Figma pages using Library components only. A section is `{ c, theme, v }`, where `v` holds the component's options, page copy through content slots (`title`, `text`, `text2`, `btn2`, `trail` as `Home|Section|Page`, `photo`). Component files mark editable copy with `data-slot` and photo grounds with `data-slot-photo`; `ui.js` fills them. Pages render each component's own file, so a Library change shows on every page. The header lays over a photo banner or hero (transparent) and is filled otherwise. If Figma shows a section no component covers, add the component first, then use it. Bump `pagesRev` when pages are rebuilt in data, so old browser edits don't hide them.
  5. Run the setup check from chat before publishing.
  6. **Build from the bottom up.** Break every request into parts and look for each from the top down (component, element, Foundational UI, token). Build anything missing from the bottom up: Foundational UI first, then the element, then the component, then the page. Ask Dominic when a part's level isn't clear.
- **Section spacing between every section.** Pages and template starting points get M spacing between every pair of sections by default, and Add section inserts one. Each can be resized or hidden with its eye toggle in the Sections list.
- **Button consistency.** Every button variant shows every state at every size, on every background, with the same markup; mobile has no hover. Sizes may carry mobile values (`buttons.sizes[].m: { h, px, text }`). The Buttons preview has Desktop/Mobile and Size controls to check this.
- **Client icon sets live in data.** Put them in `icons.groups` (`[[group, { name: { w, h, d, sw } }]]`, Figma paths drawn at their own size) and never edit the icon list in `app.js`.
- **Icons carry meaning.** A right-pointing arrow means a page to go to: use the Foundational UI arrow links (`ul.alist` > `a.alink`, tokens in `arrowLinks`). Anything that opens in place, like an accordion, uses up and down chevrons or plus and minus. One accordion component serves FAQs and service details; pages swap its rows with the `items` slot (`Title::Body||Title::Body`) instead of adding a second accordion component.
- **Layout and breakpoints are built in.** Component files pad their sides with `var(--m)` (never a fixed px value) and use `var(--mx)` for anything edge-aligned, like a flush logo. `ui.js` sets both from Website › Layout: the margin per breakpoint (`layout.grids`, tablet halfway if not set) and the content max-width (`breakpoints[].maxWidth`). Content stops at the max-width and centres on wider screens; full-bleed backgrounds and the nav bar run edge to edge. A max-width on an element that also has `var(--m)` padding adds the padding (`calc(<width> + 2 * var(--m))`). Each component responds at the Layout breakpoints, and the standalone page view (Open page) must resize like the built site.
- **Setup check (run from chat, not shown in the app).** When setting up or extending a hub from a chat prompt, check every component before publishing and fix or report anything that fails. Nothing about this appears in the app, for any client or the base:
  - it uses `.btn` with `data-variant`, not its own button classes
  - its fields are the Foundational UI `.input` / `.select` / `.textarea`
  - foundational pieces sit inside `class="ui" data-ui-theme`
  - it links `components/ui.js`
  - no grey placeholder images (the Map placeholder is the exception)
  - it has a note and a preview, and every option group has choices
- Fonts change often, so set them once and let the change apply everywhere.

**House defaults** (unless the brand or Dominic says otherwise)
- Content in Australian English.
- Spacing scale: 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 88, 96, 104. Off-scale values are allowed as deliberate overrides; flag each one.
- Breakpoints: design at 1440px desktop and 393px mobile; maximum width 1600px. There are no separate tablet designs. The nav collapses below 1024px; test it with the real fonts.
- Header: sticky, fixed height, no shrink. `scroll-padding-top` is the header height plus 12px. Transparent over a hero is opt-in only.
- Contrast: 6.00:1 body and 3.5:1 large text for new brands; WCAG AA for existing brands. Breaches are warnings, not blockers. No grey text on coloured grounds: use white.
- Body text: 16px regular, 18px large, 14px small. Letter spacing 0% unless the guidelines say otherwise. Icons 24px on desktop, 20px on mobile.
- Themes: light, secondary light, dark, brand colour, and image (black overlay at 0–50%). Each theme sets headings, text, buttons, links, highlight and texture colours.
- Image slots: greyscale placeholder with a centred line describing the intended image. Never abstract filler.
- Never invent facts. Use bracketed placeholders. Mark copy as `sample` until the client approves it.
- Light mode only unless asked. Everything is fully responsive.
- Build stack: Tailwind, minimal JavaScript, Basecoat plus HyperUI, shadcn token names. When a project has a developer component library, use the developers' token names.

**DESIGN.md export**
- Follows the Google Labs DESIGN.md spec: token block first, the spec's section order, American section headings (`## Colors`) with Australian English content.
- File references use `` `@path` ``.
- Package folders: `brand/`, `fonts/`, `graphics/`, `imagery/`, `components/`, `exports/` (tokens.json, variables.css, Tailwind theme), plus CHANGELOG.md and README.md.
- DESIGN.md wins any conflict with the generated files.
- Push DESIGN.md updates at milestones (component approved, page added, system published). Prompt Dominic at those points, and ask whether project scope or sitemap changes should be applied.

## 5. Always keep

- The hidden admin comment at the top of `index.html`.
- `AGENTS.md` and this guide, in every copy and every export.
- `meta.role`, so it's clear whether a copy is the base or a client hub.

## 6. Keeping client hubs and the base connected

Copies don't sync on their own. They stay connected through the **Pending Changes log** (`optimisations` in `hub-data.js`).

- **Client hub → base.** Whenever you change a client hub, log it newest first, in the format shown in the data file. Use `scope: "system"` if it would improve any brand, or `"client"` if it only suits this one. Status stays `pending`. Dominic pushes system-scope items to the base from the "AI Design System" project, where Claude applies them, marks them `pushed` with the date, and records `from:` in the base.
- **Base → client hub.** When the base has moved on, Dominic can ask in the client project to "pull the latest base". Compare the client hub with the live base, list what changed, and apply only what he approves. Never overwrite client data.
- **Don't edit the base from a client project.** If something should change in the base, log it as a pending change instead.

## 7. Exporting the whole app

Hosting isn't decided yet. When Dominic asks for an export, package every file of the hub (including this guide, `AGENTS.md` and all assets) into one zip named after the hub and its date. Mention that the DESIGN.md package is a separate export made from inside the hub.

---

**Instructions to paste into a client project's custom instructions**

```
This project holds [Client]'s Design System Hub. Before working on the hub, read HUB-GUIDE.md
inside the hub artifact. The base hub is https://claude.ai/artifact/Shx6tMfmRmeYor4WcdB8XX:
copy from its latest version, never edit it from this project, and log improvements as Pending
Changes in hub-data.js. Use this project's files (onboarding doc, brief, brand guidelines,
sitemap, screenshots) as the client context, and ask me about anything missing before building.
```
