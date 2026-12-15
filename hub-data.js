/* ============================================================
   DESIGN SYSTEM HUB — DATA FILE (source of truth)
   Every page in the hub reads from this file. To set up a new
   client, edit the values here; the pages don't change.
   Sample content: everything below is placeholder until a real
   brand is plugged in.
   ============================================================ */
window.HUB = {
  meta: {
    client: "Client", /* client name: the home banner reads "[client]" then "Design System" on the next line */
    role: "base", /* "base" = the main Design System Hub; "client" = a branded copy that pushes optimisations back to it */
    hubName: "Design System Hub",
    updated: "2026-12-14",
    sample: true,
    /* summary: opens DESIGN.md (Overview). One or two sentences: what the brand is, who the website is for and its main job. */
    summary: "Replace with one or two sentences: what the brand is, who the website is for, and the one job the website has to do.",
    logo: { mark: "circle-square", wordmark: "Client" }
  },

  /* ---------- Design system optimisations (Pending Changes) ----------
     Claude logs every change it makes to this hub here, newest first, so the Pending Changes button can push improvements back to the
     main Design System Hub. One entry per improvement, short enough to scan in the pop-up:
       id: "opt-YYYYMMDD-slug", date, title (a few words), desc (one sentence: what changed and why it helps any brand), area (Components, Foundations, DESIGN.md export, Hub app...),
       scope: "system" (should improve the main hub) or "client" (only suits this brand), status: "pending" until applied to the main hub, then "pushed" with pushed: date.
     In the main hub this is the record of what was received, with from: the client hub it came from. */
  optimisations: [
    {"id":"opt-20261215-source-changes","date":"2026-12-15","title":"Change requests weighed for their level","desc":"Every change request is sorted to its level (page section, component, element, Foundational UI or token), made there and carried through everything that uses it, with what else changed reported; one-offs only when explicitly asked for, flagged as overrides. In DESIGN.md, the guides and the in-app guardrails.","area":"DESIGN.md export","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Base hub (Dominic)"},
    {"id":"opt-20261215-nav-tidy","date":"2026-12-15","title":"Simpler navigation and later system pages locked","desc":"No section sub-links under the current page in the sidebar. Website runs Pages, Components, Elements, Foundations, Tokens, then the rest. Brand Overview becomes Mission, vision and values, after Typography. Patterns, Interface content, Templates, Build and tracking and Governance stay locked with Pages until the core components are done.","area":"Hub app","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Base hub (Dominic)"},
    {"id":"opt-20261215-strict-stages","date":"2026-12-15","title":"Strict, approval-based stage gates","desc":"Brand foundations need a logo, base palette and themes, typography and 3 real photos (placeholders no longer count), each approved; Foundational UI needs foundations, tokens, layout, accessibility, icons and motion approved before components unlock. DESIGN.md exports the stage gates, the foundations-only and content-only rules, and how the system self-optimises.","area":"Hub app","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Base hub (Dominic)"},
    {"id":"opt-20261215-spacing-rows","date":"2026-12-15","title":"Section spacing rows read as details","desc":"Spacing rows in a page's Sections list are unnumbered, indented and lighter, with the size in a dropdown and an eye icon in the number column to show or hide them. Only components are numbered.","area":"Hub app","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-spacing-default","date":"2026-12-15","title":"Section spacing between every section","desc":"Template starting points and Add section put M Section spacing between every pair of sections, so every gap can be resized or hidden. Sample pages updated.","area":"Pages","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-square-corners","date":"2026-12-15","title":"Corner radius can be 0","desc":"radiusBase: 0 is honoured instead of falling back to 8, so square-cornered brands can be built.","area":"Hub app","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-button-preview","date":"2026-12-15","title":"Consistent button previews and rules","desc":"Buttons preview gets Desktop/Mobile and Size controls beside the background picker, an icon-only row with every state, and no hover on mobile. Sizes can carry mobile values (m: { h, px, text }). DESIGN.md states the button consistency rules.","area":"Foundations","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-easing","date":"2026-12-15","title":"Motion easing drives transitions","desc":"Button, breadcrumb and checkbox transitions use the Motion page's standard easing instead of plain ease.","area":"Foundations","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-logo-page","date":"2026-12-15","title":"Logo page without a separate wordmark","desc":"With no wordSrc, the primary logo and mark sit 50/50 instead of showing the same file twice.","area":"Brand","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-icon-tile","date":"2026-12-15","title":"Brand icon tile colour fix","desc":"The dark icon tile used the palette name red-2, which most brands don't have. It now uses core-tint.","area":"Brand","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-icon-data","date":"2026-12-15","title":"Client icon sets in data","desc":"icons.groups replaces the Lucide set without editing app.js. Figma icons are given as { w, h, d, sw } and drawn at their own size, centred in the 24px box.","area":"Hub app","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-figma-first","date":"2026-12-15","title":"Figma-first setup and design rules template","desc":"Write the design rules from Figma first, then style the foundations. figma-design-rules.md ships as a template; set figmaRules so DESIGN.md references it and the package includes it.","area":"Foundations","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental"},
    {"id":"opt-20261215-build-rules","date":"2026-12-15","title":"Bottom-up build rule and checks in DESIGN.md","desc":"DESIGN.md, HUB-GUIDE and AGENTS.md now carry the build-from-the-bottom-up rule (component, element, Foundational UI, token) and the checks every component file must pass, including a Figma comparison, so any AI model follows them.","area":"DESIGN.md export","scope":"system","status":"pushed","pushed":"2026-12-15","from":"Takumi Dental review"},
    {"id": "opt-20261214-designmd-spec", "date": "2026-12-14", "title": "DESIGN.md follows the DESIGN.md spec", "desc": "YAML token block at the top, sections in the spec's order, Brand assets, source-of-truth line and Sample or Approved copy per section, so AI tools and the linter read it correctly.", "area": "DESIGN.md export", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-package-refs", "date": "2026-12-14", "title": "Package ships every referenced file", "desc": "The DESIGN.md zip follows every @-reference and asset, adds exports/ (tokens.json, variables.css, Tailwind theme) and lists anything missing in the README.", "area": "DESIGN.md export", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-header-rules", "date": "2026-12-14", "title": "Header rules", "desc": "Sticky header with a fixed height that never hides focus, collapses by content width, with an optional transparent-over-hero state.", "area": "Components", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-live-previews", "date": "2026-12-14", "title": "Live component previews", "desc": "Components and elements with a preview file render live in the hub instead of as static mock-ups.", "area": "Hub app", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-slide-up-hover", "date": "2026-12-14", "title": "Slide-up button hover", "desc": "Hover colour fills up from the bottom at Base speed while the button grows with Bounce.", "area": "Foundations", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-voice-guardrails-fix", "date": "2026-12-14", "title": "Voice traits export fix", "desc": "Voice traits no longer land under Build guardrails in DESIGN.md.", "area": "DESIGN.md export", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Virgo Espresso"},
    {"id": "opt-20261214-amlytics-foundations", "date": "2026-12-14", "title": "Foundation refinements", "desc": "Primitive colour tokens, separate Tabs, Accordion and Elevation foundations, Iconography and Motion pages, build rules with foundation maturity, breakpoint ranges and max-width exceptions.", "area": "Foundations", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Amlytics"},
    {"id": "opt-20261214-amlytics-overview-links", "date": "2026-12-14", "title": "Brand overview links", "desc": "Brand overview links to every brand page.", "area": "Hub app", "scope": "system", "status": "pushed", "pushed": "2026-12-14", "from": "Amlytics"}
  ],

  /* ---------- Brand tokens ---------- */
  /* token: the primitive variable name developers see (hue-step). Default (unbranded) palette: the Spicy Web 2026 website palette, red mode. Swap these values for each client brand.
     Ids are role slots (core = primary brand colour, core-deep = dark ground, ...), so themes and roles keep working. */
  colours: [
    { id: "core", token: "red-600", name: "Red 6", hex: "#FF001C", role: "Primary brand colour", family: "Red", group: "Primary", on: "white" }, /* on: text colour forced to white (reads better than black here) */
    { id: "core-deep", token: "red-800", name: "Red 8", hex: "#5A0019", role: "Dark backgrounds, headings on light", family: "Red", group: "Primary" },
    { id: "red-7", token: "red-700", name: "Red 7", hex: "#AD001B", role: "Links and red text on light grounds", family: "Red", group: "Primary" },
    { id: "red-4", token: "red-400", name: "Red 4", hex: "#FF747D", role: "Mid red", family: "Red", group: "Primary" },
    { id: "red-3", token: "red-300", name: "Red 3", hex: "#FF949B", role: "Mid-light red", family: "Red", group: "Primary" },
    { id: "red-2", token: "red-200", name: "Red 2", hex: "#FFB3B9", role: "Links on dark red", family: "Red", group: "Primary" },
    { id: "core-tint", token: "red-100", name: "Red 1", hex: "#FFE6EA", role: "Soft backgrounds", family: "Red", group: "Primary" },
    { id: "accent", token: "pink-500", name: "Pink", hex: "#FF6394", role: "Highlights, sparingly", family: "Pink", group: "Secondary" },
    { id: "accent-tint", token: "pink-50", name: "Extra light pink", hex: "#FFE5EF", role: "Highlight grounds", family: "Pink", group: "Secondary" },
    { id: "pink-light", token: "pink-200", name: "Light pink", hex: "#FFB4D2", role: "Secondary pink", family: "Pink", group: "Secondary" },
    { id: "pink-dark", token: "pink-900", name: "Dark pink", hex: "#6D003A", role: "Secondary pink", family: "Pink", group: "Secondary" },
    { id: "purple-xlight", token: "purple-50", name: "Extra light purple", hex: "#F4E5FF", role: "Secondary purple", family: "Purple", group: "Secondary" },
    { id: "purple-light", token: "purple-300", name: "Light purple", hex: "#D59BFF", role: "Secondary purple", family: "Purple", group: "Secondary" },
    { id: "purple", token: "purple-500", name: "Purple", hex: "#BE5EFF", role: "Secondary purple", family: "Purple", group: "Secondary" },
    { id: "purple-dark", token: "purple-900", name: "Dark purple", hex: "#290364", role: "Secondary purple", family: "Purple", group: "Secondary" },
    { id: "teal-xlight", token: "teal-50", name: "Extra light teal", hex: "#E6FFF9", role: "Secondary teal", family: "Teal", group: "Secondary" },
    { id: "teal-light", token: "teal-200", name: "Light teal", hex: "#89F7E5", role: "Secondary teal", family: "Teal", group: "Secondary" },
    { id: "teal", token: "teal-500", name: "Teal", hex: "#00D9BE", role: "Secondary teal", family: "Teal", group: "Secondary" },
    { id: "teal-dark", token: "teal-900", name: "Dark teal", hex: "#002F41", role: "Secondary teal", family: "Teal", group: "Secondary" },
    { id: "green-xlight", token: "green-50", name: "Extra light green", hex: "#E7FADF", role: "Secondary green", family: "Green", group: "Secondary" },
    { id: "green-light", token: "green-300", name: "Light green", hex: "#00ED9D", role: "Secondary green", family: "Green", group: "Secondary" },
    { id: "green", token: "green-500", name: "Green", hex: "#00B454", role: "Secondary green", family: "Green", group: "Secondary" },
    { id: "green-dark", token: "green-900", name: "Dark green", hex: "#003B33", role: "Secondary green", family: "Green", group: "Secondary" },
    { id: "white", token: "white", name: "White", hex: "#FFFFFF", role: "Light background", family: "Neutrals", group: "Basics" },
    { id: "mist", token: "grey-50", name: "Off white", hex: "#FFF9F7", role: "Secondary light background", family: "Neutrals", group: "Basics" },
    { id: "light-grey", token: "grey-300", name: "Light grey", hex: "#BFBFBF", role: "Disabled and decorative only", family: "Neutrals", group: "Basics" },
    { id: "stone", token: "grey-500", name: "Grey", hex: "#808080", role: "Secondary text (large text only: 3.9:1 on white)", family: "Neutrals", group: "Basics" },
    { id: "ink", token: "grey-900", name: "Dark grey", hex: "#191919", role: "Body text on light", family: "Neutrals", group: "Basics" },
    { id: "black", token: "black", name: "Black", hex: "#000000", role: "Black", family: "Neutrals", group: "Basics" }
  ],
  proportion: [
    { id: "mist", pct: 40 }, { id: "core-deep", pct: 25 }, { id: "core", pct: 15 },
    { id: "white", pct: 10 }, { id: "ink", pct: 7 }, { id: "accent", pct: 3 }
  ],
  /* House minimums: body 6:1, headings 3.5:1 (breaches allowed, but flagged) */
  contrastMin: { body: 6, heading: 3.5 },
  /* Colours page banners may use. Every banner has a background; pages whose hero isn't listed here get one of these in turn. */
  bannerColours: ["core", "core-deep", "core-tint", "accent-tint"],
  /* highlight: the colour highlighted words change to. Add highlightStyle: "fill" to a theme only when a brand
     deliberately wraps highlighted text in a coloured block instead (rare, case by case).
     stroke: the divider colour for that theme (palette id or colour). Leave it out for the default: 10% black on light grounds, 18% white on dark and photo grounds. */
  themes: [
    { id: "light", name: "Light", bg: "white", heading: "core-deep", text: "ink", primary: ["core", "white"], secondary: ["core-tint", "core-deep"], link: "red-7", highlight: "core", texture: "mist" },
    { id: "light-2", name: "Secondary light", bg: "mist", heading: "core-deep", text: "ink", primary: ["core", "white"], secondary: ["white", "core-deep"], link: "red-7", highlight: "core", texture: "core-tint" },
    { id: "dark", name: "Dark", bg: "core-deep", heading: "white", text: "white", primary: ["core", "white"], secondary: ["white", "core-deep"], link: "red-2", highlight: "red-2", texture: "red-7" },
    { id: "brand", name: "Primary brand", bg: "core", heading: "white", text: "white", primary: ["white", "core-deep"], secondary: ["core-deep", "white"], link: "white", highlight: "core-deep", texture: "red-7" },
    { id: "image", name: "Image", bg: "image", overlay: 40, heading: "white", text: "white", primary: ["core", "white"], secondary: ["white", "core-deep"], link: "white", highlight: "red-2", texture: "white" }
  ],
  /* Approved text colours per background: one row per background, tiles stretch to fill the row */
  combos: [
    { bg: "white", fg: ["ink", "core-deep", "red-7", "core"] },
    { bg: "mist", fg: ["ink", "core-deep", "red-7"] },
    { bg: "core-tint", fg: ["ink", "core-deep", "red-7"] },
    { bg: "core-deep", fg: ["white", "core-tint", "red-2", "red-3"] },
    { bg: "core", fg: ["white"] }
  ],
  misuseCombos: [["core", "core-deep"], ["stone", "white"], ["accent", "white"], ["core-tint", "white"]],

  type: {
    faces: [
      { id: "heading", role: "Headings", family: "Geist", css: "'Geist', system-ui, sans-serif", weights: [500, 600, 700], source: "Google Fonts", licence: "Open Font License" },
      { id: "body", role: "Body", family: "Geist", css: "'Geist', system-ui, sans-serif", weights: [400, 500, 600], source: "Google Fonts", licence: "Open Font License" }
    ],
    /* Modular scale per breakpoint: size = base × ratio^step. A style with ov: { d: true } keeps its own desktop size. */
    scaleCfg: { d: { base: 16, ratio: 1.25 }, m: { base: 16, ratio: 1.125 } },
    /* [size px, line height, letter spacing %, paragraph spacing px], desktop (d) then mobile (m); case: none | sentence | upper | title */
    scale: [
      { role: "H1", step: 6, face: "heading", weight: 600, d: [64, 1.05, 0, 24], m: [40, 1.1, 0, 24] },
      { role: "H2", step: 5, face: "heading", weight: 600, d: [48, 1.1, 0, 20], m: [32, 1.15, 0, 20] },
      { role: "H3", step: 4, face: "heading", weight: 600, d: [36, 1.15, 0, 16], m: [28, 1.2, 0, 16] },
      { role: "H4", step: 3, face: "heading", weight: 600, d: [28, 1.2, 0, 12], m: [24, 1.25, 0, 12] },
      { role: "H5", step: 2, face: "body", weight: 600, d: [22, 1.3, 0, 8], m: [20, 1.3, 0, 8] },
      { role: "H6", step: 1, face: "body", weight: 600, d: [18, 1.35, 0, 8], m: [17, 1.35, 0, 8] },
      { role: "Body large", step: 0.5, face: "body", weight: 400, d: [18, 1.55, 0, 20], m: [18, 1.55, 0, 20] },
      { role: "Body", step: 0, face: "body", weight: 400, d: [16, 1.6, 0, 16], m: [16, 1.6, 0, 16] },
      { role: "Body small", step: -1, face: "body", weight: 400, d: [14, 1.5, 0, 12], m: [14, 1.5, 0, 12] },
      { role: "Micro heading", step: -1, face: "heading", weight: 600, d: [12, 1.3, 2], m: [12, 1.3, 2], case: "upper" },
      { role: "Button", step: 0, face: "body", weight: 600, d: [16, 1, 0], m: [16, 1, 0] }
    ],
    samples: {
      H1: "Heading 1", H2: "Heading 2", H3: "Heading 3", H4: "Heading 4", H5: "Heading 5", H6: "Heading 6",
      "Body large": "Paragraph large", Body: "Paragraph", "Body small": "Paragraph small", "Micro heading": "Micro heading", Button: "Button"
    }
  },

  logo: {
    /* Sidebar icon: the favicon if one is added (square image, SVG or PNG); otherwise the logo file, fitted into the square;
       otherwise the sample mark. Paths or data: URLs. */
    favicon: "favicon.png",
    src: "logo.png", ratio: 4.562,
    /* Optional separate files: wordSrc (wordmark, falls back to src) and markSrc (brand mark). Logos are used as masks,
       so one file in any colour can be shown in every palette colour. Ratios are width / height. */
    wordSrc: "", markSrc: "mark.png", markRatio: 2.275,
    /* Optional: leave clearspace out and the Clear space section hides itself. */
    clearspace: "Half the height of the mark on every side.",
    minSize: "24px tall on screen, 10mm in print.",
    /* Optional: set true when the brand guide includes logo misuse rules. Hidden by default. */
    showMisuse: false,
    grounds: ["white", "mist", "core-tint", "core", "core-deep", "accent-tint"]
  },

  voice: {
    traits: [
      { name: "Clear", text: "We say what happens next and who does it. No jargon unless the reader uses it first.", are: ["Direct", "Specific", "Plain"], not: ["Vague", "Wordy", "Technical for show"] },
      { name: "Warm", text: "We write like a person who wants the reader to succeed.", are: ["Friendly", "Human", "Helpful"], not: ["Gushing", "Casual to a fault", "Cold"] },
      { name: "Sure", text: "We back claims with facts the reader can check.", are: ["Confident", "Honest", "Calm"], not: ["Pushy", "Hedging", "Over-promising"] }
    ],
    dodont: [
      { label: "Headlines", do: "Get more enquiries from the visitors you already have.", dont: "Revolutionising your digital presence." },
      { label: "Buttons", do: "Book a call", dont: "Submit" },
      { label: "Errors", do: "That email looks incomplete. Check the part after the @.", dont: "Oops! Something went wrong." },
      { label: "Empty states", do: "No projects yet. Add your first one.", dont: "Nothing to see here!" }
    ],
    tips: [
      { t: "Lead with the outcome", d: "What the reader gets comes first, how we do it follows." },
      { t: "Cut what you can", d: "Shorter is kinder. If a word does no work, remove it." },
      { t: "Earn trust with facts", d: "A number or a named result beats an adjective." }
    ]
  },

  imagery: {
    /* placeholder: the rule for photo slots before real photos arrive (exported to DESIGN.md) */
    placeholder: "Until real photos arrive, a photo slot is a flat Light grey block with one centred line of text saying what goes there (for example 'Photo: team at the front desk'). Never fill a photo slot with an abstract graphic, gradient or illustration.",
    principles: [
      { t: "Real people, real places", d: "Show the client's own team, customers and locations before stock." },
      { t: "Natural light", d: "Soft daylight, true colour, no heavy filters." },
      { t: "Room for type", d: "Leave clear space where headlines will sit." }
    ],
    /* Add src to show a real image. Layout follows the image itself: landscape spans 2 columns, square takes 1,
       tall is cropped to a square, and PNGs sit on white (or a brand colour if they're too light for white).
       shape only matters while there's no src: landscape | square | tall | png | png-light */
    photos: [
      { alt: "Team at work in the office", shape: "landscape", src: "" },
      { alt: "Customer using the product", shape: "square", src: "" },
      { alt: "Portrait, natural light", shape: "tall", src: "" },
      { alt: "Location exterior, daylight", shape: "landscape", src: "" },
      { alt: "Product cut-out (PNG)", shape: "png", src: "" },
      { alt: "Light logo or graphic (PNG)", shape: "png-light", src: "" }
    ],
    video: [ /* same rules as photos: { alt, shape: landscape | square | tall, src, poster }. Shape is read from the file once src is set */
      { alt: "Brand film, 60 seconds", shape: "landscape", src: "" },
      { alt: "Customer story, 2 minutes", shape: "landscape", src: "" }
    ]
  },

  /* ---------- Website: system layers (sample values, replace per brand) ---------- */
  /* Semantic colour roles. light/dark name a palette colour id (or a hex). Feedback colours are hex. */
  /* Brand graphics. Files are used as masks, so each one can be shown in any palette colour.
     illustrations: { src, alt, grounds: [[background, line colour], ...] }; icons: { src, name };
     motifs: { name, use, src?, ground?, colour?, opacity? } (no src shows a greyscale placeholder until the file is added) */
  graphics: {
    illustrations: [
      { src: "illustration.png", alt: "Person working across website wireframes, halftone line style", grounds: [["core-deep", "white"], ["mist", "red-2"], ["white", "core"]] }
    ],
    icons: [
      { src: "icon-google.png", name: "Google" }, { src: "icon-search.png", name: "Search" }, { src: "icon-sparkle.png", name: "AI and new" }
    ],
    motifs: [
      { name: "Illustration watermark", use: "Hero banners on Red 8. White at 10%, cropped off the corner.", src: "illustration.png", ground: "core-deep", colour: "white", opacity: 0.1 },
      { name: "Slash motif", use: "The double slash from the wordmark, used as a divider or accent." },
      { name: "Halftone texture", use: "The dot fill from the illustrations, used as a subtle background texture." }
    ]
  },
  /* Breadcrumbs sample trail, shown on the Foundations page (use real page names from the sitemap) */
  /* sep: "chevron" | "dash" | "slash"; underline: links underlined. Set both from the Figma file at setup. */
  breadcrumbs: { sample: ["Home", "Services", "Service name"], sep: "chevron", underline: false },
  /* Foundational accordion sizes (px). Set from the Figma FAQ at setup; empty keeps the Basecoat defaults (16 / 15 / 700 / 16). */
  /* Section spacing sizes (px, desktop d / mobile m) for the Section spacing component; M is the default. Set from Figma at setup. */
  sectionSpace: { sizes: [{ id: "xs", name: "XS", d: 24, m: 16 }, { id: "s", name: "S", d: 48, m: 32 }, { id: "m", name: "M", d: 96, m: 64 }, { id: "l", name: "L", d: 144, m: 96 }, { id: "xl", name: "XL", d: 192, m: 128 }], default: "m" },
  accordion: {},
  /* Arrow links (Foundations): face "mono" | "body" | "heading", text and weight, pad (px). Set from Figma at setup. */
  arrowLinks: {},
  /* Foundational UI base: copied from Basecoat (MIT), then restyled with this brand's tokens */
  /* Reference only: the "Base library" section was removed from the Foundational UI page (Dec 2026). Kept so the base library can be swapped or updated later; re-add { id: "ui-base", title: "Base library", blocks: [{ type: "uiBase" }] } to show it again. */
  base: { name: "Basecoat", style: "Vega", url: "https://basecoatui.com", repo: "https://github.com/hunvreus/basecoat", licence: "MIT",
    note: "The shadcn/ui design system in plain HTML and Tailwind, with very little JavaScript. Structure, token names, variants and states come from Basecoat; colours, type, sizes and corner radius come from this brand." },
  tokens: {
    /* Basecoat / shadcn/ui token names. "from" roles come from each theme (so every background gets its own);
       the rest are set here for light and dark grounds, and mixed from the text colour on other themes. */
    roles: [
      { token: "background", from: "bg", use: "Page background" },
      { token: "foreground", from: "text", use: "Body text and headings" },
      { token: "primary", from: "primary.0", use: "Primary buttons, checked controls" },
      { token: "primary-foreground", from: "primary.1", use: "Text on primary" },
      { token: "secondary", from: "secondary.0", use: "Secondary buttons" },
      { token: "secondary-foreground", from: "secondary.1", use: "Text on secondary" },
      { token: "muted", light: "mist", dark: "red-7", use: "Quiet fills: tab bars, ghost hover, skeletons" },
      { token: "muted-foreground", light: "stone", dark: "core-tint", use: "Help text, captions, placeholders" },
      { token: "accent", light: "accent-tint", dark: "red-7", use: "Hover fills on menus and options" },
      { token: "accent-foreground", light: "ink", dark: "white", use: "Text on accent" },
      { token: "destructive", light: "#B91C1C", dark: "red-2", use: "Errors and destructive actions" },
      { token: "border", light: "#E6E6E6", dark: "#6B1A30", use: "Dividers, cards, outline buttons" },
      { token: "input", light: "#8C8C8C", dark: "#C26070", use: "Field, checkbox and radio borders (3:1 or more)" },
      { token: "ring", light: "core-deep", dark: "white", use: "Keyboard focus ring" },
      { token: "link", from: "link", use: "Inline and open links (hub addition)" },
      { token: "highlight", from: "highlight", use: "Text highlight (hub addition)" }
    ],
    feedback: [
      { id: "success", name: "Success", fg: "#003B33", bg: "#E7FADF", line: "#00B454", sample: "Thanks, your enquiry has been sent." },
      { id: "warning", name: "Warning", fg: "#7A4A00", bg: "#FFF1D6", line: "#A35A00", sample: "Bookings close at 5pm today." },
      { id: "error", name: "Error", fg: "#AD001B", bg: "#FFE6EA", line: "#B91C1C", sample: "Enter an email address, like name@example.com." },
      { id: "info", name: "Info", fg: "#290364", bg: "#F4E5FF", line: "#BE5EFF", sample: "We'll reply within one business day." }
    ]
  },
  layout: {
    grids: [
      { bp: "Desktop", w: 1440, cols: 12, gutter: 24, margin: 80, max: 1280 },
      { bp: "Mobile", w: 393, cols: 4, gutter: 16, margin: 20, max: null }
    ],
    containers: [
      { name: "Narrow", w: 720, use: "Articles, forms, long reading" },
      { name: "Default", w: 1280, use: "Most sections" },
      { name: "Full bleed", w: null, use: "Hero media, colour bands" }
    ],
    rhythm: [
      { name: "Section padding (top and bottom)", d: 120, m: 64 },
      { name: "Section heading to content", d: 48, m: 24 },
      { name: "Between cards in a grid", d: 24, m: 16 },
      { name: "Heading to paragraph", d: 16, m: 12 }
    ]
  },
  a11y: {
    standard: "WCAG 2.2 Level AA",
    manual: [
      { t: "Keyboard order follows the visual order", d: "Tab through every template; nothing is skipped or trapped." },
      { t: "Focus is never hidden", d: "Sticky headers and cookie banners don't cover the focused element (2.4.11)." },
      { t: "Skip link on every page", d: "First tab stop jumps to the main content." },
      { t: "Images have useful alt text", d: "Decorative images use empty alt; content images say what matters." },
      { t: "Motion respects reduced-motion settings", d: "Nothing essential relies on animation." },
      { t: "Errors are described in text", d: "Not by colour alone, and the message says how to fix it." },
      { t: "Help is in a consistent place", d: "Contact or help links sit in the same spot on every page (3.2.6)." }
    ]
  },
  icons: { style: "Outline, 2px stroke, rounded ends (Lucide)", set: "Lucide (ISC licence) for interface icons", stroke: 2, cap: "round", join: "round", sizes: [{ px: 24, bp: "Desktop" }, { px: 20, bp: "Mobile" }], rules: [
    { t: "Pair icons with text", d: "Icon-only buttons need an accessible label and a 24px minimum target." },
    { t: "One style only", d: "Never mix outline and filled icons in the same view." },
    { t: "Inherit text colour", d: "Icons take the colour of the text beside them unless they signal status." }] },
  elevation: [
    { name: "Flat", v: "none", use: "Default surfaces" },
    { name: "Raised", v: "0 1px 2px #0000001a, 0 4px 10px #0000000f", use: "Cards on hover" },
    { name: "Overlay", v: "0 8px 24px #00000024", use: "Menus, popovers" },
    { name: "Modal", v: "0 20px 60px #00000038", use: "Dialogs, search" }
  ],
  motion: {
    durations: [{ name: "Fast", ms: 150, use: "Hover, small state changes" }, { name: "Base", ms: 250, use: "Accordions, tabs, dropdowns" }, { name: "Slow", ms: 400, use: "Panels, page transitions" }],
    easing: [{ name: "Standard", v: "cubic-bezier(.2,.8,.2,1)", use: "Things entering or changing" }, { name: "Exit", v: "cubic-bezier(.4,0,1,1)", use: "Things leaving" }],
    note: "With reduced motion on, transitions are instant and nothing moves on its own."
  },
  patterns: {
    forms: [
      { t: "Labels sit above fields, always visible", d: "Placeholders are examples, never labels." },
      { t: "Mark optional fields, not required ones", d: "Most fields should be required; flag the exceptions with (optional)." },
      { t: "Validate on submit, then live", d: "Don't show errors while someone is still typing their first attempt." },
      { t: "Errors sit under the field and in a summary", d: "Long forms get an error summary at the top that links to each field." },
      { t: "Confirm what happens next", d: "After submit, say what was sent and when they'll hear back." }
    ],
    nav: [
      { t: "Sticky header is a fixed height", d: "72px on desktop and 64px on mobile (about a tenth of a phone screen) unless the brand needs more. It doesn't shrink or hide on scroll; it gains a soft shadow once the page scrolls. Short, solid and with little motion (Nielsen Norman Group)." },
      { t: "Focus is never hidden behind the header", d: "Set scroll-padding-top to the header height plus 12px, so anchor jumps and tabbing never land under it (WCAG 2.2, 2.4.11)." },
      { t: "The link row collapses by content width", d: "State the width where links become a burger (default: below 1024px, so tablet uses the mobile menu) and check the header at 768, 1024 and 1280px. If links, actions and logo don't fit with 24px between groups, raise the switch width; don't shrink the type." },
      { t: "Transparent header: only over a hero (optional)", d: "Allowed only on pages that open with a photo or colour hero; every other page uses the filled header. Three states, each with its own background, text, logo and button colours: transparent, filled and menu open. It fills once it would sit over anything but the hero, when focus moves inside it, and when a dropdown or the mobile menu opens; hover can fill it but is never the only trigger. The transparent state passes contrast on its own (overlay or solid colour at the top of the hero: 4.5:1 for nav text, 3:1 for icons and buttons). The change takes 250ms, instant under reduced motion. Turn it on with header.transparent." },
      { t: "Mobile menu is a full-screen panel", d: "Close button top right; focus is trapped inside while open." },
      { t: "Current page is marked", d: "In the menu and with aria-current, not by colour alone." },
      { t: "Breadcrumbs on pages two levels down or more", d: "Not on top-level pages." }
    ],
    overlays: [
      { t: "Cookie banner never covers the primary CTA", d: "Sits at the bottom, under 30% of the viewport height on mobile." },
      { t: "Popups wait for intent", d: "No entry popups; exit or scroll-depth triggers only." },
      { t: "Every overlay closes with Escape", d: "And returns focus to whatever opened it." }
    ]
  },
  content: {
    labels: [
      { use: "Primary CTA", do: "Book a call", dont: "Submit" },
      { use: "Secondary CTA", do: "See our work", dont: "Click here" },
      { use: "Form submit", do: "Send enquiry", dont: "Send" },
      { use: "Card link", do: "Read the case study", dont: "Learn more" },
      { use: "Download", do: "Download the brochure (PDF, 2MB)", dont: "Download" }
    ],
    errors: [
      { field: "Required field empty", msg: "Enter your {field name}" },
      { field: "Email format", msg: "Enter an email address in the correct format, like name@example.com" },
      { field: "Phone format", msg: "Enter a mobile number, like 0400 123 456" },
      { field: "Date in the past", msg: "Choose a date from today onwards" },
      { field: "Server error", msg: "Something went wrong and your enquiry wasn't sent. Try again, or call us on {phone}." }
    ],
    seo: [
      { tpl: "Home", title: "{Client} | {Primary service} in {Location}", meta: "{What you do} for {who}. {Proof point}. {CTA}." },
      { tpl: "Service", title: "{Service} | {Client}", meta: "{Service outcome} for {audience}. {Differentiator}. {CTA}." },
      { tpl: "Article", title: "{Article title} | {Client}", meta: "{One-sentence summary of the article's answer}." },
      { tpl: "Contact", title: "Contact {Client} | {Location}", meta: "Call, email or visit {Client}. {Hours or response time}." }
    ],
    limits: "Titles 50–60 characters, meta descriptions 140–160."
  },
  /* Page templates and the components each is built from (component names match the Components library). name links to the sitemap's page templates by name. */
  templates: [
    { name: "Home", desc: "The front door: what the business does, proof it does it well, and a clear next step.", components: ["Header and navigation", "Hero", "Feature grid", "Stats", "Google reviews", "CTA band", "Footer"] },
    { name: "Service", desc: "One service in depth: what it is, who it suits, common questions and how to get started.", components: ["Header and navigation", "Hero", "Feature grid", "FAQ accordion", "CTA band", "Footer"] },
    { name: "Article", desc: "Long-form reading: articles, guides and story pages, with related content after.", components: ["Header and navigation", "Article body", "Card grid", "CTA band", "Footer"] },
    { name: "Listing", desc: "A browsable list of items (services, projects, posts) so people can find the one they want.", components: ["Header and navigation", "Hero", "Card grid", "CTA band", "Footer"] },
    { name: "Contact", desc: "Getting in touch: the enquiry form with contact details and what happens next.", components: ["Header and navigation", "Form fields", "Footer"] }
  ],
  /* Analytics and CMS handoff per component */
  build: [
    { component: "Header and navigation", event: "nav_click", params: "link_text, link_url, menu_level", block: "Global: navigation (Structure)", fields: "links, ctaLabel, ctaUrl" },
    { component: "Hero", event: "cta_click", params: "cta_text, cta_position=hero", block: "Matrix: hero", fields: "heading, intro, image, primaryCta, secondaryCta" },
    { component: "Buttons (Foundational UI)", event: "cta_click", params: "cta_text, cta_position", block: "Field: link (Hyper)", fields: "label, url, variant (primary | secondary | outline | ghost | link), size (default | sm)" },
    { component: "Form fields", event: "form_start, form_submit, form_error", params: "form_name, field_name (errors only)", block: "Matrix: form (Formie)", fields: "form, heading, successMessage" },
    { component: "Card grid", event: "card_click", params: "card_title, card_position", block: "Matrix: cardGrid", fields: "entries, heading, columns" },
    { component: "FAQ accordion", event: "faq_open", params: "question_text", block: "Matrix: faq", fields: "items (question, answer)" },
    { component: "Google reviews", event: "reviews_view", params: "visible (element visibility)", block: "Matrix: reviews", fields: "source, count" },
    { component: "CTA band", event: "cta_click", params: "cta_text, cta_position=band", block: "Matrix: ctaBand", fields: "heading, text, button" }
  ],
  governance: {
    lifecycle: [
      { s: "Not started", d: "Listed for the project; no design yet." },
      { s: "In design", d: "Being designed from the foundations." },
      { s: "In review", d: "Shared with the client for feedback." },
      { s: "Approved", d: "Signed off by the client. Ready to build." },
      { s: "Built", d: "Live in the CMS and matches the design." },
      { s: "Deprecated", d: "Kept for reference; don't use on new pages." }
    ],
    roles: [
      { t: "Design lead", d: "Proposes new components and changes to foundations." },
      { t: "Client lead", d: "Approves anything the public will see, section by section." },
      { t: "Developer", d: "Confirms a component can be built before it's approved." },
      { t: "Anyone", d: "Can request a component by raising it in the project channel with the page it's needed for." }
    ],
    decisions: [
      { date: "2026-12-15", decision: "Every change request is weighed for its level first", why: "Feedback names a thing on screen, but the change usually belongs to a token, Foundational UI piece, element or component. Each request is sorted to its level (section, component, element, Foundational UI or token), made there, and carried through everything that uses it, so updates scale and the site stays consistent. One-off overrides only when explicitly asked for, and flagged.", who: "Design lead" },
      { date: "2026-12-15", decision: "Strict stage order, approved before moving on", why: "Brand foundations (logo, base palette with themes, typography, at least 3 real photos) are provided and approved, then Foundational UI (foundations, tokens, layout, accessibility, icons, motion) is approved, before any component is designed. Components and elements are built only from those foundations, and pages only change content and options, so every page is made of the design system.", who: "Design lead" },
      { date: "2026-12-14", decision: "DESIGN.md follows the Google Labs DESIGN.md spec", why: "So agents and the design.md linter read it: token block first, the spec's section order, American section headings (Colors) with Australian English content, and DESIGN.md wins any conflict with other files.", who: "Design lead" },
      { date: "2026-12-14", decision: "Default header: sticky, fixed height, solid", why: "Short, solid headers with little motion work best (Nielsen Norman Group). Transparent-over-hero is an opt-in with three states and contrast rules.", who: "Design lead" },
      { date: "2026-12-14", decision: "Components are whole sections; repeated pieces become elements", why: "Works like Figma main components and instances: a card is defined once and edits made anywhere flow to every section that uses it.", who: "Design lead" },
      { date: "2026-12-14", decision: "Stages unlock in order", why: "Brand foundations, then foundational UI, then components. Later pages stay viewable but locked, so work isn't built on unfinished foundations.", who: "Design lead" },
      { date: "2026-12-12", decision: "Foundational UI based on Basecoat", why: "Free and open source (MIT), plain HTML and Tailwind with minimal JavaScript, so it suits Craft, WordPress and static builds. Uses shadcn/ui token names.", who: "Design lead" },
      { date: "2027-02-03", decision: "Primary buttons are pill shaped", why: "Matches the logo's rounded geometry; tested clearer as a tap target on mobile.", who: "Design lead, client lead" },
      { date: "2027-02-03", decision: "No tablet breakpoint", why: "Under 4% of sessions; layouts flex between mobile and desktop.", who: "Design lead" },
      { date: "2027-01-20", decision: "Body text minimum 16px", why: "Readability and WCAG guidance; audience skews 45+.", who: "Design lead" }
    ]
  },

  /* ---------- Website ---------- */
  spacing: [4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 88, 96, 104],
  /* Basecoat radius: one base value, the rest derived from it. Buttons and badges use "full". */
  radiusBase: 8,
  radius: [{ name: "sm", calc: -4 }, { name: "md", calc: -2 }, { name: "lg", calc: 0 }, { name: "xl", calc: 4 }, { name: "full", v: 999 }],
  /* Breakpoints are ranges. design: the frame width we design at (null = no separate designs). maxWidth: body content max-width. */
  breakpoints: [
    { name: "Mobile", min: 0, max: 767, design: 393, note: "Single column on the 4-column grid." },
    { name: "Tablet", min: 768, max: 1023, design: null, note: "No separate tablet designs. Mobile layouts stretch to fill, with wider gutters; check key templates at 768px and 1023px." },
    { name: "Desktop", min: 1024, max: null, design: 1440, maxWidth: 1600, note: "12-column grid. Body content stops at the max-width and centres on wider screens." }
  ],
  /* Elements allowed to run past the max-width */
  maxWidthExceptions: [
    { t: "Navigation bar", d: "The bar can run 100% of the viewport width. Its logo, links and buttons stay inside the max-width." },
    { t: "Full-bleed image or colour backgrounds", d: "Section backgrounds can run 100% wide, past 1600px. Text and components on top stay inside the max-width." }
  ],
  /* Basecoat button variants and sizes. Heights follow the house sizes rather than Basecoat's defaults. */
  /* Header: sticky, fixed height, solid by default. collapseBelow: width where the link row becomes a burger (check at 768, 1024 and 1280).
     transparent: true allows the transparent-over-hero state (see Patterns > Navigation); states.transparentText is the nav colour over the hero. */
  header: { theme: "light", h: { d: 72, m: 64 }, collapseBelow: 1024, shrink: false, transparent: false, scrollPadExtra: 12 },
  /* code: implementation files listed in DESIGN.md and bundled in the package, e.g. { src: "components/site.css", what: "Tokens, themes and every component" } */
  code: [],
  buttons: { radius: 999,
    variants: [
      { id: "primary", name: "Primary", use: "The main action in a section. One per view where possible." },
      { id: "secondary", name: "Secondary", use: "Supporting actions beside a primary." },
      { id: "outline", name: "Outline", use: "Lower-emphasis actions, and buttons over images." },
      { id: "ghost", name: "Ghost", use: "Toolbar and icon actions, menu triggers." },
      { id: "link", name: "Link", use: "Open links: calls to action that read as text." },
      { id: "destructive", name: "Destructive", use: "Remove, cancel or delete. Rare on marketing sites." }
    ],
    sizes: [{ id: "default", name: "Regular", h: 56, px: 24, text: 16 }, { id: "sm", name: "Small", h: 44, px: 18, text: 14 }],
    hover: "Hover: the hover fill slides up from the bottom (Base 250ms, Standard) while the button grows 4% (Slow 400ms, Bounce). The fill is the primary button's text colour (primary) or the primary colour (secondary). Add a theme hover pair in the data when that would match the section background." },
  /* Form controls (Basecoat field anatomy: label, control, description, error) */
  fields: { h: 52, text: 16, check: 20, switchW: 40, switchH: 24 },
  /* Build rules shown on the Components page, and the foundation maturity stages (from: approved components) */
  /* What every component spec covers: no longer a hub section; kept in DESIGN.md (Components) and used by the admin checks */
  componentSpec: [{"t": "Anatomy and variants", "d": "Named parts, and every variant the pages need."}, {"t": "States", "d": "Default, hover, focus, active, disabled, loading, error and empty, where they apply."}, {"t": "Responsive behaviour", "d": "What changes between desktop and mobile, and what collapses or stacks."}, {"t": "Content rules", "d": "Character limits, what truncates, what happens with no image."}, {"t": "Accessibility notes", "d": "Keyboard behaviour, focus order, labels and target sizes."}, {"t": "Tracking and CMS fields", "d": "Listed on Build and tracking."}],
  guardrails: {
    intake: "Describe a section, or drop in a screenshot, Figma frame or sketch. We build it one section at a time, from the foundations.",
    rules: [
      { t: "One section at a time", d: "Every request becomes one component or section, built from the foundations and tokens. Never a batch of sections in one go." },
      { t: "No full pages from scratch", d: "A page is only assembled when every section on it maps to a component that is already Approved or Built. If any section has no component yet, stop and flag it. Build that component first." },
      { t: "Reuse before you add", d: "When content doesn't fit, first name the closest existing components and how they could stretch. The design lead decides whether one is good enough. A new custom component is the exception, not the default, so the site stays consistent." },
      { t: "Flag anything new", d: "Call out any section that needs a new custom module, and any value that isn't a token (colour, size, radius, spacing, motion). Don't quietly invent one." },
      { t: "Stages run in order", d: "Brand foundations (logo, base palette and themes, typography, at least 3 real photos), then Foundational UI (foundations, tokens, layout, accessibility, icons, motion), each approved before the next starts. Components and elements come next, then pages. Tone of voice, graphics, social templates and downloads are optional." },
      { t: "Change at the right level", d: "Before any edit, work out what is really being changed: a token, a Foundational UI piece, an element, a component or one page. Make it at the lowest level that keeps the whole system consistent, then check and report everything that uses it. One-offs only when asked for explicitly, flagged as overrides. Ask when the level is unclear." },
      { t: "Pages change content and options only", d: "Copy, images, section themes and component options are edited on pages. Styling and structure are changed in the component, element or foundation, so every page stays consistent." },
      { t: "Foundation changes follow maturity", d: "Early on, decisions made while building components often flow back into Foundations; later they rarely should. Check the stage below before proposing a foundation change." }
    ],
    maturity: [
      { stage: "Forming", from: 0, d: "Foundations are still settling. Changes found while building components are expected to flow back into Foundations: propose them, show the before and after, and apply once approved." },
      { stage: "Settling", from: 5, d: "Foundations are mostly right. A component-level change only goes back to Foundations if it clearly improves the system; flag every component it would touch." },
      { stage: "Locked in", from: 10, d: "Foundations are locked in. Solve problems inside the component first. A foundation change is still possible but rare: it needs explicit sign-off and a review of every affected component." }
    ]
  },
  components: [
    { name: "Header and navigation", core: true, note: "Desktop and mobile. Nav state on page load is an option: filled background, or transparent over an image hero (only on pages that open with one).", status: "Not started", variants: [{ key: "state", label: "Nav state on page load", options: [["filled", "Filled background"], ["transparent", "Transparent over image"]], default: "filled" }, { key: "shade", label: "Image overlay", options: [["grad", "Gradient"], ["0", "None"], ["10", "10%"], ["20", "20%"], ["30", "30%"], ["40", "40%"], ["50", "50%"]], default: "grad" }] },
    { name: "Hero", core: true, note: "Two variants", status: "Not started", uses: ["button-pair"] },
    { name: "Form fields", note: "From Foundations · Basecoat", status: "Not started" },
    { name: "Text block", core: true, kind: "textblock", note: "A block of text on its own. Options: text width, text style from the type scale and alignment. Edited per project.", status: "Not started", variants: [{key:"width",label:"Text width",options:[["narrow","Narrow · 560px"],["medium","Medium · 680px"],["wide","Wide · 900px"],["full","Full width"]],default:"medium"},{key:"style",label:"Text style",options:[["h3","Heading 3"],["h4","Heading 4"],["h5","Heading 5"],["h6","Heading 6"],["lead","Lead paragraph"],["body","Body"]],default:"h4"},{key:"align",label:"Alignment",options:[["left","Left"],["center","Centre"],["right","Right"]],default:"left"}] },
    { name: "Long form content block", core: true, kind: "longform", note: "Sticky anchor links on the left with an active indicator; sections on the right built from Text block styles, Foundational UI buttons and full-width images. Anchor labels and section titles can differ. Customised heavily per project.", status: "Not started" },
    { name: "Map", kind: "map", note: "Full-width Google map. Previews use the stored map placeholder (assets/map-placeholder.svg); the build embeds Google Maps, styled per project in Google Maps or Snazzy Maps. A photo next to it is the Media component.", status: "Not started" },
    { name: "Section spacing", core: true, kind: "spacer", note: "Empty band between sections. Sizes XS, S, M (default), L, XL from sectionSpace; takes the page background by default and a theme can colour it. Match the sizes to the Figma spacing component at setup.", status: "Not started", variants: [{ key: "size", label: "Size", options: [["xs", "XS (24px)"], ["s", "S (48px)"], ["m", "M (96px)"], ["l", "L (144px)"], ["xl", "XL (192px)"]], default: "m" }] },
    { name: "Media", core: true, kind: "mediaband", note: "Full-width image or video band. Options: text overlay, or text and buttons; image overlay (gradient, or black at 0–50%). Default component for every build; customise per project.", status: "Not started", variants: [{ key: "content", label: "Content", options: [["none", "Image only"], ["text", "Text"], ["buttons", "Text and buttons"]], default: "none" }, { key: "shade", label: "Image overlay", options: [["grad", "Gradient"], ["0", "None"], ["10", "10%"], ["20", "20%"], ["30", "30%"], ["40", "40%"], ["50", "50%"]], default: "0" }] },
    { name: "Media column", core: true, kind: "media", note: "Image on one side, heading, text and buttons on the other. Edited per project; switch the image side with the toggle.", status: "Not started", variants: [{ key: "side", label: "Image side", options: [["left", "Image left"], ["right", "Image right"]], default: "left" }] },
    { name: "Card grid", core: true, kind: "card", note: "Three or more cards", status: "Not started", uses: ["card"] },
    { name: "Feature grid", note: "", status: "Not started", uses: ["feature-item"] },
    { name: "Stats", note: "", status: "Not started", uses: ["stat"] },
    { name: "Logo strip", note: "", status: "Not started", uses: ["logo-tile"] },
    { name: "Google reviews", note: "Four columns", status: "Not started", uses: ["review-card"] },
    { name: "FAQ accordion", note: "", status: "Not started", uses: ["faq-item"] },
    { name: "CTA band", core: true, note: "", status: "Not started", uses: ["button-pair"] },
    { name: "Article body", note: "Rich text, with related articles", status: "Not started", uses: ["card"] },
    { name: "Footer", core: true, note: "", status: "Not started" }
  ],
  /* Pages (mock-ups). sections: [{ c: component name, theme: theme id, note }] between the fixed header and footer;
     leave sections empty to start from the template's components. sitemap: page id in the sitemap. figma: frame link. status: Approved shows a green tick.
     versions: snapshots saved on purpose with "Save version" ({ v, date, note, sections }). Every other edit only changes the working version.
     published: the saved version clients see (for example "v3"). Without it the page is hidden from clients. Set it through chat, never in the client view. */
  mockups: [
    { id: "home", title: "Home", template: "Home", sitemap: "home", status: "Approved", approved: "2026-12-12", figma: "", published: "v3",
      brief: { goal: "Turn first-time visitors into enquiries", audience: "Business owners comparing agencies", action: "Book a call", notes: "Proof before the first scroll; keep the services overview short." },
      refs: [{ alt: "Reference: hero with proof bar", note: "Stats strip directly under the hero" }, { alt: "Reference: review wall", note: "Four-column Google reviews" }],
      sections: [{ c: "Hero", note: "Lead with the outcome" }, { c: "Section spacing", v: { size: "m" } }, { c: "Logo strip" }, { c: "Section spacing", v: { size: "m" } }, { c: "Feature grid", theme: "light-2" }, { c: "Section spacing", v: { size: "m" } }, { c: "Stats" }, { c: "Section spacing", v: { size: "m" } }, { c: "Google reviews" }, { c: "Section spacing", v: { size: "m" } }, { c: "CTA band" }],
      versions: [
        { v: "v1", date: "2026-12-03", note: "First layout", sections: [{ c: "Hero" }, { c: "Feature grid" }, { c: "Card grid" }, { c: "CTA band" }] },
        { v: "v2", date: "2026-12-08", note: "Added proof: logos, stats and reviews", sections: [{ c: "Hero" }, { c: "Logo strip" }, { c: "Feature grid" }, { c: "Stats" }, { c: "Google reviews" }, { c: "CTA band" }] },
        { v: "v3", date: "2026-12-11", note: "Client feedback: softer feature band", sections: [{ c: "Hero", note: "Lead with the outcome" }, { c: "Logo strip" }, { c: "Feature grid", theme: "light-2" }, { c: "Stats" }, { c: "Google reviews" }, { c: "CTA band" }] }
      ] },
    { id: "service-a", title: "Service A", template: "Service", sitemap: "svc-a", status: "In review", subnav: ["Overview", "Process", "Pricing", "FAQ"],
      brief: { goal: "Explain the service and get a quote request", audience: "People who already know they need it", action: "Request a quote" },
      refs: [{ alt: "Reference: pricing table", note: "Clear tiers, no hidden extras" }],
      sections: [{ c: "Hero", theme: "image" }, { c: "Section spacing", v: { size: "m" } }, { c: "Feature grid" }, { c: "Section spacing", v: { size: "m" } }, { c: "Card grid", theme: "light-2", note: "Related projects" }, { c: "Section spacing", v: { size: "m" } }, { c: "FAQ accordion" }, { c: "Section spacing", v: { size: "m" } }, { c: "CTA band" }],
      versions: [{ v: "v1", date: "2026-12-13", note: "Ready for internal review", sections: [{ c: "Hero", theme: "image" }, { c: "Feature grid" }, { c: "FAQ accordion" }, { c: "CTA band" }] }] },
    { id: "contact", title: "Contact", template: "Contact", sitemap: "contact", status: "In design",
      brief: { goal: "Make getting in touch effortless", action: "Send enquiry" }, sections: [{ c: "Hero", theme: "light-2" }, { c: "Section spacing", v: { size: "m" } }, { c: "Form fields" }] },
    { id: "article", title: "Article", template: "Article", sitemap: "", status: "Not started", sections: [] }
  ],

  /* Elements: smaller pieces pulled out of components once they repeat (Figma-style main component + instances).
     Each lives here once; components list the element ids they use in uses: [...]. kind picks the preview. */
  elements: [
    { id: "card", name: "Card", kind: "card", note: "Image, heading, line, open link", status: "Not started" },
    { id: "feature-item", name: "Feature item", kind: "feature", note: "Icon, heading, line", status: "Not started" },
    { id: "stat", name: "Stat", kind: "stat", note: "Number and label", status: "Not started" },
    { id: "review-card", name: "Review card", kind: "review", note: "Stars, quote, name", status: "Not started" },
    { id: "faq-item", name: "FAQ item", kind: "faq", note: "Question and answer, from the accordion", status: "Not started" },
    { id: "logo-tile", name: "Logo tile", kind: "logo", note: "One client or partner logo", status: "Not started" },
    { id: "button-pair", name: "Button pair", kind: "buttons", note: "Primary and secondary, side by side", status: "Not started" }
  ],
  /* Stage gates (strict order). Each stage must be complete before the next one starts: pages in a later stage stay viewable,
     but faded and locked, with a note listing exactly what's still needed.
       require: inputs that must be provided. logo (primary logo file), palette (a base palette and at least one theme),
                type (typefaces and a type scale), images:N (N real photos in Brand › Imagery; files marked placeholder: true don't count).
       approve: sections that must be marked approved, as "page/section" or a page id (every section on that page).
       complete: "core": every component marked core: true is Approved or Built.
       done: true unlocks what follows regardless (an admin override; record why in governance.decisions).
     Optional, never gating: Tone of voice, Graphics, Social templates, Downloads. Patterns, Interface content and the
     decision log grow alongside every stage and feed DESIGN.md. */
  stages: [
    { id: "brand", name: "Brand foundations", pages: ["logo", "colour", "colour-themes", "typography", "imagery"],
      require: ["logo", "palette", "type", "images:3"],
      approve: ["logo/logos", "colour/palette", "colour-themes/themes", "typography/typefaces", "typography/hierarchy", "imagery/photos"] },
    { id: "ui", name: "Foundational UI", pages: ["foundations", "tokens", "layout", "accessibility", "iconography", "motion"],
      approve: ["foundations", "tokens/primitives", "tokens/roles", "tokens/feedback", "layout", "accessibility", "iconography", "motion"] },
    { id: "components", name: "Components and elements", pages: ["components", "elements"], complete: "core" },
    /* Pages, plus the system pages that only fill up once components exist (patterns, interface content, templates,
       build and tracking, governance): locked until the core components are Approved or Built. */
    { id: "pages", name: "Pages", pages: ["pages", "patterns", "interface-content", "templates", "build", "governance"] }
  ],

  /* ---------- Project ---------- */
  project: {
    facts: [
      { k: "Project", v: "Website redesign" }, { k: "Core pages", v: "Home, Services, Contact" },
      { k: "CMS", v: "Craft" }, { k: "Target launch", v: "June 2027" }
    ],
    goals: ["More enquiries from existing traffic", "A design system the team can extend without us", "Clean redirects so search rankings carry over"],
    /* pm: the contact behind every "Email" button on the home page. accessEmail: the address clients grant tool access to ({email} in how-to steps). */
    pm: "Jordan Patel", accessEmail: "access@example.com",
    contacts: [
      { name: "Jordan Patel", role: "Project manager", org: "Spicy Web", email: "pm@example.com", phone: "0400 000 005", photo: "" },
      { name: "Alex Morgan", role: "Client lead", org: "Client", email: "alex@example.com", phone: "0400 000 001", photo: "" },
      { name: "Sam Lee", role: "Marketing manager", org: "Client", email: "sam@example.com", phone: "0400 000 002", photo: "" },
      { name: "Spicy Web designer", role: "Design lead", org: "Spicy Web", email: "design@example.com", phone: "0400 000 003", photo: "" },
      { name: "Spicy Web developer", role: "Developer", org: "Spicy Web", email: "dev@example.com", phone: "0400 000 004", photo: "" }
    ],
    /* Things we need from the client. due: YYYY-MM-DD (shows due soon / overdue). done: true moves it to the Done list.
       how: optional step-by-step guide for non-technical clients ({email} becomes accessEmail). cta: optional { label, url } for a form or doc. */
    asks: [
      { t: "Provide Google Analytics access", d: "So we can see how people use the current site before we redesign it.", why: "It shows which pages people land on and where they drop off.", due: "2026-12-11",
        how: { time: "5 minutes", steps: ["Sign in at analytics.google.com with the Google account that manages your website.", "Click Admin (the gear icon, bottom left).", "Under Property settings, choose Property access management.", "Click the blue + button (top right), then Add users.", "Enter {email}, tick the Editor role and click Add."], note: "Can't see Admin? Your account may not have permission. Email us the name of whoever set up your website analytics and we'll take it from there." } },
      { t: "Provide Google Search Console access", d: "Shows how your site appears in Google search.", why: "It tells us which pages rank, so we keep them when we move URLs.", due: "2027-01-08",
        how: { time: "5 minutes", steps: ["Sign in at search.google.com/search-console.", "Choose your website from the list at the top left.", "Click Settings, then Users and permissions.", "Click Add user, enter {email}, set Permission to Full and click Add."] } },
      { t: "Provide access to heatmaps", d: "Access to your heatmap and session recording tool, such as Microsoft Clarity or Hotjar.", why: "Heatmaps show where people click, scroll and get stuck, so the redesign fixes real problems.", due: "2027-01-08",
        how: { time: "5 minutes", steps: ["Sign in to your heatmap tool (for example clarity.microsoft.com or hotjar.com).", "Open the project for your website.", "Go to Settings, then Team or Users.", "Invite {email} as a team member or admin and send the invite."], note: "Don't have a heatmap tool yet? Tell us and we'll set up Microsoft Clarity for free." } },
      { t: "Provide access to your image library", d: "A shared folder or library with your photos, such as Google Drive, Dropbox or a DAM.", why: "We design sections around real images, so we need to see what's available before components start.", due: "2027-01-15",
        how: { time: "5 minutes", steps: ["Open the folder where your photos are kept.", "Click Share.", "Add {email} with view (or download) access and send."] } },
      { t: "Complete the web design brief", d: "Your goals, audience and the sites you like. About 20 minutes.", why: "Design starts from it, so the first concepts match what you have in mind.", due: "2026-12-18", cta: { label: "Open the brief", url: "" } },
    ],
    timeline: [
      { phase: "Discovery", start: "2027-01-11", end: "2027-01-29", state: "done" },
      { phase: "Design system", start: "2027-02-01", end: "2027-03-05", state: "current" },
      { phase: "Core page design", start: "2027-03-08", end: "2027-04-09", state: "next" },
      { phase: "Build", start: "2027-04-12", end: "2027-05-28", state: "next" },
      { phase: "QA and launch", start: "2027-05-31", end: "2027-06-18", state: "next" }
    ],
    scope: {
      inScope: ["Design system and brand hub", "Three core pages designed in full", "Remaining templates generated from the system", "Sitemap and redirect map", "Craft build and launch"],
      outScope: ["Copywriting beyond core pages", "Photography", "Ongoing SEO"]
    },
    changelog: [
      { date: "2026-12-15", who: "Spicy Web", text: "Tidied the navigation. The sidebar no longer lists each page's sections. Website pages now run Pages, Components, Elements, Foundations, Tokens, then the rest. Brand Overview is now Mission, vision and values, after Typography. Patterns, Interface content, Templates, Build and tracking and Governance stay locked until the core components are done, since they fill up from component work." },
      { date: "2026-12-15", who: "Spicy Web", text: "Stages now run in a strict order, each approved before the next starts. Brand foundations need the logo, a base palette with its themes, typography and at least 3 real photos (placeholders no longer count). Foundational UI covers Foundations, Tokens, Layout, Accessibility, Iconography and Motion. Components and elements are built only from those approved foundations, and pages only change content and options. Tone of voice, graphics, social templates and downloads are optional. DESIGN.md now lists the stage gates and how the system improves itself across client hubs." },
      { date: "2026-12-14", who: "Spicy Web", text: "Copy hub data is now Pending Changes. The button shows how many changes haven't been pushed: edits saved only in this browser and, in client hubs, design system optimisations waiting to go to the main Design System Hub. The pop-up lists each one (push, not yet, or client only) and copies one push request for Claude to apply to the latest main hub. The Changelog page now lives in the same pop-up and opens from the Updated date." },
      { date: "2026-12-14", who: "Spicy Web", text: "Brought in the Virgo build's improvements and an outside test of its DESIGN.md. DESIGN.md now follows the DESIGN.md spec: a YAML token block at the top (colours, desktop and mobile type, radius, spacing, motion, and component tokens with a hover state per theme), sections in the spec's order, Brand assets, a source-of-truth line, Sample or Approved copy per section, the photo placeholder rule and @-references to files. Fixed voice traits landing under Build guardrails. New DESIGN.md package (zip) carries every referenced file plus exports/. Live previews for components and elements that have a preview file, slide-up button hover, and Header rules: fixed height, focus never hidden, collapse by content width, and an optional transparent-over-hero state with three states." },
      { date: "2026-12-14", who: "Spicy Web", text: "Heading letter spacing reset to 0% (the hub default unless a brand guideline says otherwise)." },
      { date: "2026-12-14", who: "Spicy Web", text: "Brand overview now links to every brand page (from the Amlytics test hub). Checked the base against the Amlytics hub: nothing else outstanding." },
      { date: "2026-12-14", who: "Spicy Web", text: "Brought in the refinements from the Amlytics test hub: primitive colour tokens, separate Tabs, Accordion and Elevation foundations, Iconography and Motion pages, build rules with foundation maturity, breakpoint ranges and max-width exceptions." },
      { date: "2026-12-14", who: "Spicy Web", text: "Page previews can switch between desktop and mobile. Components now also wait for at least three brand photos." },
      { date: "2026-12-14", who: "Spicy Web", text: "Pages now have saved versions. Edits change a working version; clients only see the saved version that has been shared." },
      { date: "2026-12-14", who: "Spicy Web", text: "Added the Pages section: page previews built from components, each linked to its sitemap entry, template, brief and references. Pages unlock once the core components are approved." },
      { date: "2026-12-14", who: "Spicy Web", text: "Home page now shows what's been received and what's still needed from the client, with guides and an email button to the project manager. Foundations is open from the start because the base palette and typography are preset." },
      { date: "2026-12-14", who: "Spicy Web", text: "Added the Elements page, linked components to the elements they use, and added stage locks." },
      { date: "2026-12-12", who: "Spicy Web", text: "Hub created with sample content." }
    ]
  },

  /* Sitemap versions. Each page: id, parent, title, url (new), from (old URLs that redirect here), status: same | new | 404 | redirect | nopage; entries: true marks an entry list (many pages of one type, numbered x) */
  /* Page templates used to colour-code the sitemap: { id, name, colour, d }. Add them from the Sitemap page, then copy the hub data back here. */
  pageTypes: [],

  sitemap: {
    current: "v2",
    versions: {
      v1: { label: "v1 · Kickoff", date: "2027-01-20", pages: [
        { id: "home", parent: null, title: "Home", url: "/", from: ["/home", "/index.php"], status: "redirect" },
        { id: "services", parent: "home", title: "Services", url: "/services", from: ["/what-we-do"], status: "redirect" },
        { id: "svc-a", parent: "services", title: "Service A", url: "/services/service-a", from: ["/what-we-do/a"], status: "redirect" },
        { id: "svc-b", parent: "services", title: "Service B", url: "/services/service-b", from: ["/what-we-do/b"], status: "redirect" },
        { id: "about", parent: "home", title: "About", url: "/about", from: ["/about-us"], status: "redirect" },
        { id: "contact", parent: "home", title: "Contact", url: "/contact", from: ["/contact-us"], status: "redirect" }
      ]},
      v2: { label: "v2 · After workshop", date: "2027-02-03", pages: [
        { id: "home", parent: null, title: "Home", url: "/", from: ["/home", "/index.php"], status: "redirect" },
        { id: "services", parent: "home", title: "Services", url: "/services", from: ["/what-we-do"], status: "redirect" },
        { id: "svc-a", parent: "services", title: "Service A", url: "/services/service-a", from: ["/what-we-do/a"], status: "redirect" },
        { id: "svc-b", parent: "services", title: "Service B", url: "/services/service-b", from: ["/what-we-do/b", "/services"], status: "redirect" },
        { id: "svc-c", parent: "services", title: "Service C", url: "/services/service-c", from: [], status: "new" },
        { id: "projects", parent: "home", title: "Projects", url: "/projects", from: ["/portfolio"], status: "new" },
        { id: "proj-entry", parent: "projects", title: "Project entry", url: "/projects/{slug}", from: ["/portfolio/{slug}"], status: "redirect", entries: true },
        { id: "brochure", parent: "services", title: "Services brochure", url: "/files/services-brochure.pdf", from: [], status: "new" },
        { id: "about", parent: "home", title: "About", url: "/about", from: ["/about-us"], status: "redirect" },
        { id: "story", parent: "about", title: "Our story", url: "/about/our-story", from: ["/history"], status: "new" },
        { id: "team", parent: "about", title: "Our team", url: "/about/team", from: ["/team"], status: "new" },
        { id: "contact", parent: "home", title: "Contact", url: "/contact", from: ["/contact-us"], status: "redirect" },
        { id: "enquiry", parent: "contact", title: "Enquiry", url: "/contact/enquiry", from: [], status: "new" },
        { id: "careers", parent: "home", title: "Careers", url: null, from: ["/careers"], status: "404" }
      ]}
    }
  },

  downloads: [
    { name: "Logo suite", meta: "SVG and PNG", kind: "logo", ready: false },
    { name: "Colour palette", meta: "CSS variables and swatches", kind: "colour", ready: true },
    { name: "Heading font", meta: "Google Fonts", kind: "font", face: "heading", link: "https://fonts.google.com/specimen/Source+Serif+4", ready: true },
    { name: "Body font", meta: "Google Fonts", kind: "font", face: "body", link: "https://fonts.google.com/specimen/Geist", ready: true },
    { name: "Imagery", meta: "Curated set", kind: "folder", ready: false },
    { name: "DESIGN.md", meta: "Brand file for AI and developers (copies to your clipboard)", kind: "doc", ready: true },
    { name: "DESIGN.md package", meta: "Zip: DESIGN.md, CHANGELOG.md, brand, fonts, graphics, components and exports (tokens.json, CSS, Tailwind)", kind: "pkg", ready: true }
  ],

  /* ---------- Hub home (not part of any space) ---------- */
  /* art: the large graphic on the hub home banner, shown in white at 10% opacity. Default is a Spicy Web illustration;
     for a client brand, set art to "" and the client logo (logo.src) is used instead, or point it at their own artwork. */
  home: { title: "Home", hero: "core-deep", art: "illustration.png",
    intro: "Welcome to your design system. It's where you check the brand, review the website as it's designed, and see what we need from you to keep the project on time.",
    /* the main jobs, shown as three links under the welcome */
    jobs: [
      { t: "Use the brand", d: "Logo, colours, fonts and voice", page: "logo" },
      { t: "Review the website", d: "Foundations and components to sign off", page: "foundations" },
      { t: "Keep the project moving", d: "What we need from you, and when", sec: "asks" }
    ],
    sections: [
      { id: "asks", title: "What we need from you", desc: "These keep the project on schedule. Each one says why we need it, and the technical ones come with a step-by-step guide.", blocks: [{ type: "asks" }] },
      { id: "key-links", title: "Project links", desc: "Tools we use during the project. Items with a link open in a new tab.", blocks: [{ type: "keylinks", items: [
        { name: "Figma", d: "Design files and prototypes", url: "" },
        { name: "Staging site", d: "Work in progress, for review", url: "" },
        { name: "Live site", d: "The current public website", url: "" },
        { name: "Shared drive", d: "Assets, copy and documents", url: "" }] }] }
    ] },

  /* ---------- Pages ----------
     status: published | draft | hidden  (client view shows published only)
     hero: colour id for the page's title band */
  spaces: [
    { id: "brand", label: "Brand", pages: [
      { id: "logo", title: "Logo", hero: "core-deep", status: "published",
        intro: "The logo is the brand's signature. Use the supplied files; never redraw, recolour or rebuild it.",
        sections: [
          { id: "logos", title: "Logos", desc: "Use the primary logo first, wherever there is room. The mark stands alone only where the name is already clear.", blocks: [{ type: "logos" }] },
          { id: "clearspace", title: "Clear space", desc: "Give the logo room to breathe. Nothing crosses into the clear area.", blocks: [{ type: "clearspace" }] },
          { id: "logo-colours", title: "Logo colours", desc: "One colour at a time, always readable against its ground.", blocks: [{ type: "logoGrounds" }] },
          { id: "misuse", title: "Misuse", desc: "Keep the logo as it was drawn.", blocks: [{ type: "misuse" }] }
        ] },
      { id: "colour", title: "Colour", hero: "core-tint", status: "published",
        intro: "A small palette used with conviction. Click any swatch to copy its value.",
        sections: [
          { id: "palette", title: "Palette", desc: "Every colour in the system, with its role.", blocks: [{ type: "swatches" }] },
          { id: "proportion", title: "Proportion", desc: "Roughly how much of each colour a page or piece should use.", blocks: [{ type: "proportion" }] }
        ] },
      { id: "colour-themes", title: "Themes", hero: "core", status: "published",
        intro: "Each background has its own set of colours for headings, text, buttons, links and highlights. Sections on the website use one theme each.",
        sections: [
          { id: "themes", title: "Themes", desc: "Contrast is checked against the house minimums: 6:1 for body text and 3.5:1 for headings.", blocks: [{ type: "themes" }] },
          { id: "combinations", title: "Combinations", desc: "Approved text and background pairs, with their contrast ratio.", blocks: [{ type: "rings" }] },
          { id: "avoid", title: "Combinations to avoid", desc: "Pairs that fail contrast or clash.", blocks: [{ type: "rings", misuse: true }] }
        ] },
      { id: "typography", title: "Typography", hero: "accent-tint", status: "published",
        intro: "Two typefaces, each with one job. Headings carry the brand; body text is set for reading.",
        sections: [
          { id: "typefaces", title: "Typefaces", desc: "The heading face carries the brand's character. The body face is chosen for readability.", blocks: [{ type: "faces" }] },
          { id: "hierarchy", title: "Hierarchy", desc: "Every text style in the system, for desktop and mobile.", blocks: [{ type: "hierarchy" }] }
        ] },
      { id: "mission", title: "Mission, vision and values", hero: "core", status: "published",
        intro: "Why the brand exists, where it's heading and what it stands for. Every brand and design decision should trace back to these.",
        sections: [
          { id: "mission", title: "Mission", desc: "What the brand does, for whom, and why it matters.", blocks: [{ type: "list", items: [
            { t: "[Mission statement]", d: "[One or two sentences, from the client's brand guidelines or kickoff workshop.]" }] }] },
          { id: "vision", title: "Vision", desc: "The future the brand is working towards.", blocks: [{ type: "list", items: [
            { t: "[Vision statement]", d: "[Where the brand wants to be in the long term.]" }] }] },
          { id: "values", title: "Values", desc: "The beliefs behind every brand decision.", blocks: [{ type: "list", items: [
            { t: "Clarity first", d: "Every page should be understood in a few seconds." },
            { t: "Built to convert", d: "Design serves the core customer journey before anything else." },
            { t: "Consistent by default", d: "New pages come from the system, so they match without extra work." }] }] }
        ] },
      { id: "voice", title: "Tone of voice", hero: "core-deep", status: "published",
        intro: "How we write is part of the brand. Plain, warm and specific.",
        sections: [
          { id: "traits", title: "Voice", desc: "Three qualities define how we sound. Choose one to see what it means in practice.", blocks: [{ type: "traits" }] },
          { id: "do-dont", title: "Do and don't", desc: "The same rules, side by side, where copy shows up most.", blocks: [{ type: "dodont", src: "voice" }] },
          { id: "tips", title: "Writing tips", desc: "A few habits that keep the voice consistent, whoever is writing.", blocks: [{ type: "list", src: "voice.tips" }] }
        ] },
      { id: "imagery", title: "Imagery", hero: "core-tint", status: "draft",
        intro: "Photography and video that show real people and places. These files are also used when designs are generated.",
        sections: [
          { id: "img-principles", title: "Principles", desc: "Check a new image against each of these before it's used.", blocks: [{ type: "list", src: "imagery.principles" }] },
          { id: "photos", title: "Photography", desc: "A curated set that sets the tone. The full library lives in the client's shared drive.", blocks: [{ type: "photos" }] },
          { id: "video", title: "Video", desc: "Approved footage for the website and social.", blocks: [{ type: "video" }] }
        ] },
      { id: "graphics", title: "Graphics", hero: "core-deep", status: "draft",
        intro: "Illustrations, icons and the graphic elements that make the brand recognisable without the logo.",
        sections: [
          { id: "illustrations", title: "Illustrations", desc: "One line style, recoloured to suit the background it sits on.", blocks: [{ type: "illustrations" }] },
          { id: "brand-icons", title: "Icons", desc: "Brand icons for features and services. Interface icons (arrows, menus, social) live in Website › Icons, depth and motion.", blocks: [{ type: "brandIcons" }] },
          { id: "motifs", title: "Graphic elements and motifs", desc: "Shapes, textures and patterns that carry the brand. Use one per section, never stacked.", blocks: [{ type: "motifs" }] }
        ] }
    ] },
    { id: "website", label: "Website", pages: [
      { id: "pages", title: "Pages", hero: "core", status: "draft",
        intro: "Each page of the site, assembled from approved components. Pages always start from the sitemap, the template and a brief, never from a blank canvas.",
        sections: [
          { id: "page-list", title: "Pages", desc: "The latest version of every page. Open one to see the full page, its brief and references, and the sections it's built from.", blocks: [{ type: "mockups" }] },
          { id: "page-how", title: "How a page comes together", desc: "", blocks: [{ type: "list", items: [
            { t: "Start from the sitemap", d: "The page's template type and URL come from the sitemap, so structure and SEO are settled first." },
            { t: "Add the brief and references", d: "The goal, who it's for, the main action, and screenshots of what we're aiming for." },
            { t: "Assemble from components", d: "Sections come from the approved components. Reorder them and choose a theme for each." },
            { t: "Refine in Figma", d: "Send components to Figma for page-specific text and images, then bring changes back so the system stays the source of truth." },
            { t: "Approve the page", d: "Signed-off pages show Approved with a tick." }] }] }
        ] },
      { id: "components", title: "Components", hero: "core-tint", status: "draft",
        intro: "Components are whole sections, like a card grid or a CTA band, built from the foundations and the elements. Each one shows desktop and mobile once it's designed.",
        sections: [
          { id: "library", title: "Library", desc: "The standard set every project starts with. New components are added here once approved.", blocks: [{ type: "components" }] }
        ] },
      { id: "elements", title: "Elements", hero: "accent-tint", status: "draft",
        intro: "The smaller pieces that repeat across components, like cards, stats and review cards. Each one lives here once, and every component that uses it pulls from this copy.",
        sections: [
          { id: "el-library", title: "Library", desc: "Pulled out of components once a piece repeats or needs its own rules. Each shows the components it's used in.", blocks: [{ type: "elements" }] },
          { id: "el-usage", title: "Where each element is used", desc: "Like Figma's main components and instances: one source, many places.", blocks: [{ type: "elementMatrix" }] },
          { id: "el-rules", title: "How edits flow", desc: "Edit an element here or inside any component. Either way, it changes everywhere it's used.", blocks: [{ type: "list", items: [
            { t: "One source of truth", d: "Each element is defined once, on this page. Components hold linked copies, never their own versions." },
            { t: "Edit anywhere, update everywhere", d: "Change the card inside the Card grid and the change is saved back to the Card element, then pushed to every other component that uses it." },
            { t: "Differences become variants", d: "If one component genuinely needs a different card, it's saved as a named variant (for example Card, horizontal), not a one-off copy." },
            { t: "Detaching is deliberate", d: "Breaking the link is allowed, but it's flagged and recorded in the decision log with the reason." },
            { t: "Extract when it repeats", d: "When the same piece shows up in a second component, pull it out here and re-link both components to it." },
            { t: "Built from the foundations", d: "Buttons, links, type and colour inside an element come from Foundations, so foundation changes flow through elements into components." }] }] }
        ] },
      { id: "foundations", title: "Foundations", hero: "core", status: "published",
        intro: "The building blocks every component is made from. Change something here and every component that uses it changes too.",
        sections: [
          { id: "buttons", title: "Buttons", desc: "Six variants in regular (56px) and small (44px), with every state. Pick a background to see them on each theme.", blocks: [{ type: "buttons" }] },
          { id: "links", title: "Links", desc: "Inline links sit in paragraphs. Open links are lighter calls to action and navigation.", blocks: [{ type: "links" }] },
          { id: "breadcrumbs", title: "Breadcrumbs", desc: "Show where a page sits in the site, and a way back up. Used on every page below the top level.", blocks: [{ type: "breadcrumbs" }] },
          { id: "arrow-links", title: "Arrow links", desc: "Links to other pages in a list, each with a right-pointing arrow. Right arrows mean a page to go to; accordions use chevrons or plus and minus.", blocks: [{ type: "arrowlinks" }] },
          { id: "fields", title: "Form fields", desc: "Label above, description below, error below that. Every control shares one border, focus ring and error state.", blocks: [{ type: "fields" }] },
          { id: "badges", title: "Badges", desc: "Short labels for status, categories and counts. Not clickable unless they're links.", blocks: [{ type: "badges" }] },
          { id: "alerts", title: "Alerts", desc: "Inline messages that sit in the page. They use the feedback colours from Tokens.", blocks: [{ type: "alerts" }] },
          { id: "tabs", title: "Tabs", desc: "Switch between views of the same content without leaving the page. Use filled tabs inside a component and line tabs for page-level switches.", blocks: [{ type: "tabs" }] },
          { id: "accordion", title: "Accordion", desc: "Show one answer at a time in a list of questions. The FAQ component is built from the accordion.", blocks: [{ type: "accordion" }] },
          { id: "spacing", title: "Spacing", desc: "One scale for every project. Values off the scale are allowed, but flagged as deliberate exceptions.", blocks: [{ type: "spacing" }] },
          { id: "radius", title: "Corner radius", desc: "", blocks: [{ type: "radius" }] },
          { id: "elevation", title: "Elevation", desc: "Depth comes from surface contrast and hairlines. Shadows only for what floats above the page.", blocks: [{ type: "elevation" }] },
          { id: "breakpoints", title: "Breakpoints", desc: "Breakpoints are ranges, not single widths. We design at 393px and 1440px; every screen size in between follows the range it falls in.", blocks: [{ type: "breakpoints" }] }
        ] },
      { id: "tokens", title: "Tokens", hero: "core-deep", status: "draft",
        intro: "Design decisions as named roles, so colours are chosen by job, not by name. These feed Figma variables and the build.",
        sections: [
          { id: "primitives", title: "Primitive colours", desc: "Every colour in the system, once, as a variable. Nothing else in the build holds a hex value: roles and components point at these.", blocks: [{ type: "primitives" }] },
          { id: "roles", title: "Colour roles", desc: "Basecoat (shadcn/ui) role names. Each points at a palette colour on light and dark grounds; the first six come from the themes. Change the palette or a theme and every role, button and field follows.", blocks: [{ type: "roles" }] },
          { id: "feedback", title: "Feedback colours", desc: "Success, warning, error and info. Text is checked against its background.", blocks: [{ type: "feedback" }] },
          { id: "export", title: "Export", desc: "Every token in the W3C Design Tokens format (2025.10) for Figma, Tokens Studio or Style Dictionary, plus a Basecoat theme file developers can drop straight into the build.", blocks: [{ type: "tokenExport" }] }
        ] },
      { id: "layout", title: "Layout", hero: "core", status: "draft",
        intro: "The grid, container widths and vertical rhythm every page is built on.",
        sections: [
          { id: "grid", title: "Grid", desc: "Columns, gutters and margins at each breakpoint.", blocks: [{ type: "grids" }] },
          { id: "containers", title: "Containers", desc: "Maximum content widths. Text never runs wider than the narrow container.", blocks: [{ type: "containers" }] },
          { id: "rhythm", title: "Section rhythm", desc: "Standard vertical spacing, so sections stack consistently without per-page decisions.", blocks: [{ type: "rhythm" }] }
        ] },
      { id: "accessibility", title: "Accessibility", hero: "core-tint", status: "draft",
        intro: "The baseline every template and component must meet, checked live against the design system where it can be.",
        sections: [
          { id: "a11y-auto", title: "Automatic checks", desc: "Calculated from the current colours, type scale and button sizes.", blocks: [{ type: "a11yChecks" }] },
          { id: "a11y-manual", title: "Manual checks", desc: "Test these on every template before it's approved.", blocks: [{ type: "list", src: "a11y.manual" }] }
        ] },
      { id: "iconography", title: "Iconography", hero: "core-deep", status: "draft",
        intro: "One icon style across every page and component.",
        sections: [{ id: "icons", title: "Iconography", desc: "One style, at 24px on desktop and 20px on mobile. Sizes a project adds appear here automatically.", blocks: [{ type: "icons" }] }] },
      { id: "motion", title: "Motion", hero: "core", status: "draft",
        intro: "How things move: durations and easing for every transition.",
        sections: [{ id: "motion", title: "Motion", desc: "How things move: pick an easing and a duration to see it as a ball riding the curve. Values for developers sit underneath.", blocks: [{ type: "motion" }] }] },
      { id: "patterns", title: "Patterns", hero: "core", status: "draft",
        intro: "How the site behaves, decided once so every page behaves the same way.",
        sections: [
          { id: "forms", title: "Forms and validation", desc: "How forms ask, check and confirm.", blocks: [{ type: "formDemo" }, { type: "list", src: "patterns.forms" }] },
          { id: "states", title: "Feedback states", desc: "Every view that loads content has an empty, loading, error and success state.", blocks: [{ type: "states" }] },
          { id: "nav", title: "Navigation", desc: "", blocks: [{ type: "list", src: "patterns.nav" }] },
          { id: "overlays", title: "Banners and overlays", desc: "", blocks: [{ type: "list", src: "patterns.overlays" }] }
        ] },
      { id: "interface-content", title: "Interface content", hero: "accent-tint", status: "draft",
        intro: "The words inside the interface: buttons, errors and what search engines show. Written in the brand's voice.",
        sections: [
          { id: "labels", title: "Button and link labels", desc: "Say what happens next.", blocks: [{ type: "labels" }] },
          { id: "errors", title: "Error messages", desc: "Say what went wrong and how to fix it. Never blame the user.", blocks: [{ type: "errorMsgs" }] },
          { id: "seo", title: "Page titles and meta descriptions", desc: "Patterns per template, so every page ships with search-ready copy.", blocks: [{ type: "seoPatterns" }] }
        ] },
      { id: "templates", title: "Templates", hero: "core-tint", status: "draft",
        intro: "Each page template and the components it's built from. This is the bridge from the sitemap to page design.",
        sections: [
          { id: "template-map", title: "Template map", desc: "Page counts come from the current sitemap version, matched by template name.", blocks: [{ type: "templateMap" }] }
        ] },
      { id: "build", title: "Build and tracking", hero: "core-deep", status: "draft",
        intro: "What each component needs in the CMS and what it reports to analytics, agreed before build so nothing is retrofitted.",
        sections: [
          { id: "tracking", title: "Tracking plan", desc: "GA4 events per component, pushed to the dataLayer and set up in GTM.", blocks: [{ type: "tracking" }] },
          { id: "cms", title: "CMS mapping", desc: "The Craft CMS block and fields behind each component.", blocks: [{ type: "cmsMap" }] }
        ] },
      { id: "governance", title: "Governance", hero: "mist", status: "draft",
        intro: "Who decides, how components move from idea to live, and why things are the way they are.",
        sections: [
          { id: "lifecycle", title: "Component lifecycle", desc: "Every component carries one of these statuses.", blocks: [{ type: "lifecycle" }] },
          { id: "roles-gov", title: "Who decides", desc: "", blocks: [{ type: "list", src: "governance.roles" }] },
          { id: "decisions", title: "Decision log", desc: "What was decided, when, why and by whom. Newest first.", blocks: [{ type: "decisions" }] }
        ] }
    ] },
    { id: "project", label: "Project", pages: [
      { id: "project-overview", title: "Overview", hero: "core-deep", status: "published",
        intro: "The essentials of this project: what we're building, for whom, and why.",
        sections: [
          { id: "facts", title: "At a glance", desc: "", blocks: [{ type: "facts" }] },
          { id: "goals", title: "Goals", desc: "What success looks like.", blocks: [{ type: "goals" }] }
        ] },
      { id: "contacts", title: "Key contacts", hero: "accent-tint", status: "published", intro: "Who to talk to about what.",
        sections: [{ id: "people", title: "People", desc: "", blocks: [{ type: "contacts" }] }] },
      { id: "timeline", title: "Timeline", hero: "core", status: "published", intro: "Where the project is, and what comes next.",
        sections: [{ id: "phases", title: "Phases", desc: "", blocks: [{ type: "timeline" }] }] },
      { id: "scope", title: "Scope", hero: "core-tint", status: "draft", intro: "What's included in this project, and what isn't.",
        sections: [{ id: "in-out", title: "In and out of scope", desc: "When a component is approved, a page is added or the design system is published, you'll be asked whether the scope needs updating.", blocks: [{ type: "scope" }] }] },
      { id: "sitemap", title: "Sitemap", hero: "core-deep", status: "published",
        intro: "One place for the new site structure, every page's URL, and the old URLs that redirect to it. Replaces the separate sitemap doc and redirect spreadsheet.",
        sections: [
          { id: "structure", title: "Structure", desc: "Choose a version to compare. Each saved version can be restored.", blocks: [{ type: "tree" }] },
          { id: "checks", title: "Checks", desc: "Problems that cause 404s or lost rankings, caught before launch.", blocks: [{ type: "checks" }] }
        ] }
    ] }
  ]
};
