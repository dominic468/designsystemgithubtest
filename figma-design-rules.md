# [Client]: design rules taken from Figma

<!-- TEMPLATE. Copy into a client hub when there is a Figma file, fill it in before changing any hub data, then set `figmaRules: "figma-design-rules.md"` in hub-data.js so DESIGN.md points at it and the package ships it. Delete these comments. -->

Source of truth: Figma file "[file name]", pages "[page names]". Everything below was read from that file. Where Figma is silent, section 5 derives a default from the rules above it.

Every value is tagged with where it came from: **Figma variable**, **Figma style**, **measured** (from the frames) or **derived** (a default written from these rules, Basecoat structure with client styling). When a Figma variable disagrees with the styles or the designs, the designs win; list the conflict in section 6.

## 1. Colour
| Role | Hex | Source | Where Figma uses it |
| --- | --- | --- | --- |
| [Primary] | #000000 | Figma variable | [Primary buttons, CTA bands] |
| [Heading on light] | #000000 | measured | [Headings, labels] |
| [Page background] | #FFFFFF | Figma style | [Page ground] |
| [Hairline] | #000000 at 10% | measured | [Card, field and accordion borders] |
| [Image overlay] | #000000 at 10% to 30% | measured | [Over hero and band photos] |

Not used in any page, so left out of the palette: [unused variables and template colours].

Contrast: [each text and control pairing checked; 4.5:1 text, 3:1 controls and large text; any accepted breach and why].

## 2. Type
[Families and where each is used.]
Desktop: H1 [size/line height], H2 [...], H3 [...], H4 [...], H5 [...], H6 [...], tracking [...]. Body [...], Small [...]. Microheading [...]. Button [...].
Mobile: H1 [...], H2 [...], H3 [...], H4 [...], H5 [...], H6 [...].
Weights: [...].

## 3. Shape, layout and spacing
- Corners: [radius per element; 0 is allowed].
- Borders and shadows: [...].
- Desktop frame 1440, margin [...], gutter [...], section padding [...]. Nav height [...]. Long-text column [...].
- Spacing component values (become Section spacing XS to XL): [...].
- Buttons: [height per size, side padding, gap; mobile values if the frames show them].

## 4. Components seen in Figma
[Every distinct section across the pages, deduped: one accordion serves FAQs and service details; every full-width image is the Media component. Note the frame or node link for each.]

## 5. Default rules for what Figma does not show (derived)
- **Hover:** [...]
- **Focus:** [...]
- **Disabled:** 50% opacity, no hover.
- **Fields:** [height, fill, border (at least 3:1 against the ground), padding, label, help and error text].
- **Checkbox, radio and switch:** [...]
- **Badges, alerts, tabs:** [...]
- **Icons:** [style, stroke, size, colour].
- **Photos:** real or licensed photos from Brand › Imagery; otherwise a greyscale placeholder with a centred line describing the shot. Never abstract graphics. Figma stock photos are usually watermarked and aren't reused.
- **Mobile:** [what the 393 frames show, or how mobile is derived if there are none].

## 6. Open items from Figma
1. [Unused variables and styles left out.]
2. [Missing states, mobile frames or components.]
3. [Conflicts between variables, styles and designs, and which one won.]
4. [Lorem ipsum, sample copy and anything that looks like a typo.]
