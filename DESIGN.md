---
name: Yuvaan Gulati Portfolio
description: A split-flap departure board in pure black and white — evidence flips into place.
colors:
  ground: "#000000"
  ground-raised: "#0a0a0a"
  flap: "#161616"
  ink: "#ffffff"
  ink-2: "#b8b8bd"
  muted: "#7e7e85"
  flap-edge: "rgba(255, 255, 255, 0.13)"
  flap-seam: "rgba(0, 0, 0, 0.7)"
  rule: "rgba(255, 255, 255, 0.17)"
  rule-strong: "rgba(255, 255, 255, 0.36)"
  scroll-thumb: "#3f3f46"
  scroll-thumb-hover: "#71717a"
typography:
  display:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(2.1rem, 5.2vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(1.6rem, 3.4vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(1.3rem, 2.4vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  tile:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "calc(var(--flap-w) * 0.68)"
    fontWeight: 500
    lineHeight: 1
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.05rem, 1.4vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.6rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.07em"
  control:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  dot: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section: "clamp(4.5rem, 8vw, 8rem)"
  section-tight: "clamp(3rem, 5vw, 5rem)"
  board-inset: "clamp(0.55rem, 1.5vw, 1.35rem)"
  flap-w: "clamp(1.18rem, 5vw, 3rem)"
  flap-w-short: "clamp(1.18rem, min(5vw, 7vh), 3rem)"
  flap-gap: "clamp(0.16rem, 0.5vw, 0.34rem)"
  nav-height: "4.5rem"
  nav-offset: "calc(4.5rem + env(safe-area-inset-top, 0px))"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.35rem"
    typography: "{typography.control}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.35rem"
    typography: "{typography.control}"
  nav-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0.42rem 0.6rem"
    typography: "{typography.label}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "0.34rem 0.5rem"
    typography: "{typography.label}"
  flap-tile:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "{spacing.flap-w}"
---

# Design System: Yuvaan Gulati Portfolio

## Overview

**Creative North Star: "The Departure Board"**

The site is a working departure board. Evidence — projects, placements, teaching, published work — flips into place the way a Solari board updates: character by character, left to right, top to bottom, until the line settles. The reader arrives while the board is mid-update and watches the headline land. That is the memorable moment, and everything else in the system exists to keep it credible: a pure black housing, tiles one step off it with a hairline edge and a seam across their middle, white characters, and grey secondary type.

Density is technical, not editorial. Every tile, label, and display line is set in one self-hosted monospace voice; prose runs in a second self-hosted face that never appears as display. Nothing on the page is coloured. Emphasis is inversion — white ground, black type — and it is spent only on what is currently active: the destination in view, the lit control, the emphasised phrase in a display line. Depth comes from hairlines and one-step tonal shifts, never from shadow.

Confirmed visual rejections: the warm-paper editorial monograph and its cream/serif/ink default; any hue at all as accent, state, or decoration; gradient or weight tricks standing in for emphasis where inversion belongs; Inter (or a system face) used as display; and text that animates into existence rather than shipping settled and being flipped over.

**Key Characteristics:**

- Pure black ground; flap tiles one step off it with a hairline edge and a seam across their middle; white characters.
- Martian Mono carries every tile, label and display line; Inter carries prose only, never display.
- Inversion (white ground, black type) is the only state colour the system owns.
- Zero corner radius on every surface; the only curves are status dots.
- Depth is drawn with 1px hairlines and one-step tonal shifts — no box-shadow anywhere.
- Settled characters ship in the markup; an inline pre-paint script flips them to settle, and never runs under reduced motion.
- Every image is greyscaled to hold the achromatic rule.

## Colors

The palette is strictly achromatic: three steps of near-black for surfaces, one white for lit state and characters, three greys for type, and four white/black alphas for hairlines.

### Primary

- **Board White** (#ffffff): characters on tiles, display and heading type, and the lit ground of every active control — the current navigation cell, the primary button, the skip link, the scroll-progress bar, emphasis inside display type. When white becomes a *ground*, the type on it flips to black; that flip is the system's only state colour.

### Neutral

- **Housing Black** (#000000): the page ground, the board frame's interior, and the type on any lit surface.
- **Raised Black** (#0a0a0a): the one step up from the ground — image plates, the mentorship band, the footer field.
- **Flap Grey** (#161616): the fill of every flap tile and static cell, so a tile reads as one step off the housing rather than as a hole.
- **Body Grey** (#b8b8bd): lead paragraphs, body copy, and tag text — secondary prose that must still clear contrast on black.
- **Muted Grey** (#7e7e85): labels, metadata, section-head footnotes, footer microcopy — tertiary type only, never a heading.
- **Hairline White 13%** (rgba(255, 255, 255, 0.13)): the tile edge and the board frame — the light catching a physical flap.
- **Seam Black 70%** (rgba(0, 0, 0, 0.7)): the 1px seam across the middle of every tile, where the two physical flaps meet.
- **Rule White 17%** (rgba(255, 255, 255, 0.17)): the standard divider between rows, list items, and sections.
- **Rule White 36%** (rgba(255, 255, 255, 0.36)): the stronger border on framed objects — image plates, ghost buttons, the menu toggle.
- **Scroll Thumb / Hover** (#3f3f46, #71717a): the themed scrollbar, so browser chrome belongs to the palette.

### Named Rules

**The Inversion Rule.** Inversion — white ground, black type — is the only state colour the system owns, and it is spent only on what is active right now: the destination in view, the lit control, the emphasised phrase. If a surface wants to be noticed, it inverts; it never turns a colour.

**The No-Hue Rule.** No hue appears anywhere on the site, including in photography: every image ships greyscaled with a slight contrast lift. Selection, caret, focus ring, and scrollbar are themed from the same black-white-grey palette rather than left to the browser.

## Typography

**Display Font:** Martian Mono (self-hosted variable woff2, weights 100–800, latin + latin-ext subsets, with `ui-monospace, Menlo, Monaco, Consolas, monospace` behind it)
**Body Font:** Inter (self-hosted variable ttf, weights 100–900, with the system sans stack behind it)
**Label/Mono Font:** Martian Mono — the same face as display; labels are the display voice at label size.

**Character:** One mechanical voice and one quiet one. Martian Mono is the board speaking — squared, even, uppercase at small sizes — and it takes every tile, label, button, and heading. Inter is the person speaking: prose only, never display, never a heading, so running text recedes behind the board.

### Hierarchy

- **Display** (400, clamp(2.1rem, 5.2vw, 4.5rem), 1.04): page-opening headlines, which are rendered as rows of flap tiles rather than running type; also the footer signature (up to 5.5rem) and closing mail line.
- **Headline** (400, clamp(1.6rem, 3.4vw, 3.1rem), 1.06): section titles and card-group titles; tracking -0.03em, balanced wrap.
- **Title** (400, clamp(1.3rem, 2.4vw, 2.2rem), 1.1): project and card titles; tracking -0.025em.
- **Tile glyph** (500, 68% of tile width, 1.0): the character inside a flap — sized off the tile, never off the surrounding type scale; uppercase, pre-formatted so blanks hold their cell.
- **Lead** (400, clamp(1.05rem, 1.4vw, 1.3rem), 1.55, Body Grey): hero and section intro paragraphs, capped near 56ch.
- **Body** (400, 1rem, 1.7, Body Grey): all running prose; measure capped at 68ch globally, 46–52ch inside cards.
- **Label** (400, 0.6rem, 0.07em, uppercase, Muted Grey): eyebrows of metadata, section-head footnotes, nav links, tags, dossier terms — the board's small print.
- **Control** (400, 0.7rem, 0.06em, uppercase): button text.

### Named Rules

**The Two-Voice Rule.** Martian Mono carries every tile, label, and display line; Inter carries prose only and never appears as display. A heading set in Inter, or a paragraph of body copy set in Martian Mono, breaks the system.

**The Tile-Glyph Rule.** A character inside a flap is sized off the tile (68% of its width), not off the type scale. Headline size on the board is a decision about how many cells a line needs, not about a font size.

## Layout

Everything sits in a centred shell capped at 1440px with a fluid gutter (clamp(1.25rem, 4vw, 3.5rem)). Sections breathe on a fluid vertical rhythm (clamp(4.5rem, 8vw, 8rem), with a tight variant at clamp(3rem, 5vw, 5rem)); boards sit inside their frame on a matching inset (clamp(0.55rem, 1.5vw, 1.35rem)).

The home hero is a two-column band — reading column for lead and actions, facts dossier pinned to the right edge — collapsing to one column below 1024px, where the dossier moves under the actions. A four-cell recognition ledger runs full-bleed between hairlines and halves to two cells below 860px. Selected work is two columns with the right column offset downward, collapsing to a single ordered stream below 860px. Inner pages open on a board-framed title with a foot row: body copy left, metadata right, collapsing to one column below 720px.

The fixed header (height nav-height) hides its desktop destinations, status, and contact control below 1024px in favour of a full-screen numbered menu with focus trap and Escape. Footer columns go 3 → 2 at 900px → 1 at 640px. A short-screen query (max-height 820px) tightens the hero so the board still owns the fold on laptops.

The page is built to bleed: `viewport-fit=cover` lets the black ground run to the edge of a notched phone, so every fixed or full-bleed edge pays the display cutout back rather than letting content slide under it. Four inset tokens (`--safe-top/right/bottom/left`, all `env(safe-area-inset-…, 0px)`) are spent on the header's padding, the reading gutter (`.wrap`), the scroll-progress bar, the back-to-top control, the skip link, the footer's base row, and the menu's bottom; content offsets are measured from `--nav-offset` (nav-height + top inset) so nothing ever starts above the status bar. On a coarse pointer, links that read as a line of type get the height back as padding — `.arrow-link` to 45px, `.close__mail` to 46px — so no target on the site falls under the 24px floor, and the tap highlight is a white flash rather than the browser's blue. Sideways (max-height 500px, landscape) the tile width answers to `min(5vw, 7vh)` so a 390px-tall screen holds the whole headline, and the menu's six destinations plus its foot fit without a second scroll inside the menu.

Spacing rhythm: tight groups inside a block, generous separation between blocks, and a full hairline — usually with the section title attached beneath it — marking every boundary. The board's own metrics are fluid (tile width clamp(1.18rem, 5vw, 3rem), or clamp(1.18rem, min(5vw, 7vh), 3rem) on a short landscape screen; gap clamp(0.16rem, 0.5vw, 0.34rem)).

### Named Rules

**The Word-Group Rule.** On the board, a word and its trailing blank cell travel together as one inline group, so lines break on words with no scripting: tiles are a fixed width, the row wraps, the frame sizes itself. Audit test — the longest single word group in any page title (13 cells) must fit a 320px viewport at the clamp minimum.

## Elevation & Depth

This system has no shadows at all. Depth is drawn, not cast: a 1px hairline at three strengths (tile edge, standard rule, strong rule), one-step tonal shifts between the four near-black surfaces, and the seam line across every tile. The single blurred surface in the build is the fixed header, which mixes the ground to 88% opacity and blurs 12px behind it — a legibility measure for content scrolling underneath, not decoration.

### Shadow Vocabulary

- None. There is no `box-shadow` in the shipping system; elevation is declared once, as border.

### Named Rules

**The Hairline Rule.** Depth is declared once, as a border. Every framed object gets exactly one 1px edge at the strength its material earns; nothing sits under a shadow, and no surface carries both a border and a lift.

## Shapes

The form language is square and mechanical. Radius is 0px on every surface — buttons, tiles, plates, tags, cards, the back-to-top control — and the only curves in the build are the round status dots (50%) beside "Open to collaborations". Tiles are exact squares (aspect-ratio 1 / 1); framed image plates hold fixed ratios (16 / 10 for covers, 3 / 2 for card plates) and clip their contents. Borders are full 1px edges; nothing is defined by a bar down one side.

### Named Rules

**The Square Rule.** Corners stay square (0px) everywhere. If an element seems to need a radius to read as interactive, it should invert instead.

## Components

### Split-Flap Board (signature component)

The system's defining object: a line of copy set as flap tiles inside a shared frame. Shape — square tiles at the fluid tile width, fill one step off the ground, 1px edge, seam across the middle, upper half catching a faint gradient of light; glyphs uppercase, medium weight, sized off the tile. Behaviour — the markup ships with the settled characters in place (correct with JavaScript off and under reduced motion, and the accessible text is a parallel sr-only line); an inline, synchronous pre-paint script replaces each character with a random one and steps it home, staggered 7ms per tile in document order (left to right, then top to bottom), 55ms between steps, 4–7 steps per tile, each leaf falling 50ms on a steep ease. The flip runs *over* the settled text; it never reveals it, and the whole script returns early under `prefers-reduced-motion`. The same component opens every inner page as the board-framed `h1`, with metadata in the foot row beneath the board — never above it.

### Buttons

- **Shape:** square (0px), 1px border, min-height 3.25rem (2.5rem small), padding 0.85rem 1.35rem, control type.
- **Primary:** Board White ground, Housing Black type — the inverted flap. Hover inverts back to black ground / white type; active nudges down 1px; the arrow glyph slides 3px up-right on hover.
- **Ghost:** transparent ground, Board White type, Rule-White-36% border; hover inverts to Board White ground with black type.
- **Focus:** global 2px Board White outline, 3px offset.

### Navigation

Fixed header at nav height over a blurred 88%-black field with a standard hairline underneath. Identity mark is a static flap cell (about 2.15rem × 2.55rem) beside the name in display type and a 0.5rem tracked sub-label. Desktop destinations are numbered uppercase mono links: muted by default, hairline-bordered on hover, and — when it is the destination in view — fully inverted to white ground with black type, including its number. A status line with a round dot and a small contact button sit at the right; both, plus the desktop list, disappear below 1024px in favour of a two-line menu toggle that opens a full-screen numbered menu (Escape closes, focus is trapped and returned, active link inverted).

### Tags

Hairline-bordered chips, no fill, Body Grey uppercase mono at 0.56rem, tight padding, never wrapping their label. Static — no hover state; they are metadata, not controls.

### Plates & Covers

Image plates are framed surfaces: strong hairline border, Raised Black ground, image greyscale-locked, cover-cropped, scaling 1.025 with a slight brightness lift on hover over an 800ms expo ease. A corner label plate (mono micro-caps, black ground, two hairlines) sits at the top-left of a plate. When a project has no image, a typographic cover fills the same frame: 16/10, display title centred between two rows of micro-caps at 70% opacity, in one of the cover variants — inverted (Board White ground) or ink (black ground, strong hairline).

### Section Heads & Facts Dossier

A section head is a full-width white hairline with the title attached beneath it on the left and right-aligned mono metadata opposite; below 720px it stacks and the metadata aligns left. The home dossier opens with the same white hairline, then rows of mono term (fixed 5.2rem column) against body-sized value, each row divided by a standard hairline.

### Footer

Raised Black field under a standard hairline: a status row (round dot, emphasised status, mono note, inverted CTA), a three-column body (blurb, sitemap, connect — each list divided by hairlines with mono micro-caps), then the name at display size up to 5.5rem, and a mono base row. Focus outlines inside the footer switch to Board White.

## Do's and Don'ts

### Do:

- **Do** use inversion (Board White ground, Housing Black type) for every active or emphasised state — active nav cell, lit navigation number, primary button, emphasised phrase in a display line.
- **Do** set every heading, tile, label, and button in Martian Mono, and every paragraph in Inter at 1rem / 1.7 with measure held at 68ch or under.
- **Do** keep tiles square with a 1px edge and a seam across the middle, and size their glyphs off the tile width.
- **Do** ship settled characters in the markup and flip over them; run the flip left to right, top to bottom, and skip it entirely under `prefers-reduced-motion`.
- **Do** draw depth with a single 1px border (edge / rule / strong rule) and one-step tonal shifts between the near-black surfaces.
- **Do** theme browser surfaces from the palette — selection, caret, focus ring (2px white, 3px offset), and the scrollbar — and greyscale every image.
- **Do** keep page metadata in the foot row beneath the board heading, aligned right, collapsing left below 720px.
- **Do** inset every fixed and full-bleed edge by the display cutout (`--safe-*`) and measure content offsets from `--nav-offset`, so nothing begins above the status bar on a notched phone.
- **Do** give a coarse pointer at least 24px on every target; a link that reads as a line of type earns that height as padding, on touch only, leaving the desktop measure untouched.

### Don't:

- **Don't** introduce any hue — no accent colour for links, tags, statuses, or decoration; if something must stand out, invert it.
- **Don't** set display type in Inter or in a system face, or set running prose in Martian Mono.
- **Don't** add box-shadow, rounded corners, or a bar down one side of a surface; a border is the whole depth vocabulary.
- **Don't** animate text into existence — the flip scrambles characters that are already rendered, and reduced-motion readers get the settled line with no script at all.
- **Don't** use Unicode glyphs or emoji as icons; icons are authored SVG on one consistent stroke and weight.
- **Don't** put an eyebrow or kicker above a board heading; the heading carries itself and the metadata goes beneath it.
- **Don't** use gradient text or weight-only emphasis where inversion is the established device.
