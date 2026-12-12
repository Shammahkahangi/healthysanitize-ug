---
name: Clinova
description: Medical-grade hospital laundry in Kampala, organised by a linen colour code.
colors:
  navy: "hsl(214 74% 21%)"
  navy-deep: "hsl(214 78% 14%)"
  code-red: "hsl(350 85% 42%)"
  code-yellow: "hsl(44 96% 48%)"
  code-green: "hsl(149 58% 43%)"
  code-green-ink: "hsl(150 68% 27%)"
  linen: "hsl(210 33% 96%)"
  white: "hsl(0 0% 100%)"
  navy-muted: "hsl(214 30% 34%)"
  rule-light: "hsl(214 30% 84%)"
typography:
  display:
    fontFamily: "Archivo, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "lnum"
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  hairline: "2px"
  sm: "4px"
  tag: "0.3rem"
spacing:
  row: "28px"
  gutter-sm: "20px"
  gutter: "32px"
  section-sm: "80px"
  section: "112px"
  container: "1240px"
components:
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-navy-hover:
    backgroundColor: "{colors.navy-deep}"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-outline-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-white-hover:
    backgroundColor: "{colors.linen}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0 0.875rem"
    height: "3rem"
  field-label:
    textColor: "{colors.navy}"
    typography: "{typography.label}"
  tag-red:
    backgroundColor: "{colors.code-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.tag}"
    width: "5.5rem"
  tag-yellow:
    backgroundColor: "{colors.code-yellow}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.tag}"
    width: "5.5rem"
  tag-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.tag}"
    width: "5.5rem"
  tag-green:
    backgroundColor: "{colors.code-green}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.tag}"
    width: "5.5rem"
---

# Design System: Clinova

## Overview

**Creative North Star: "The Linen Code"**

Clinova's site is organised the way a hospital laundry is: by a colour code that tells anyone, at a glance, where the linen is. Red means soiled linen in, yellow means in process, white means inspected, green means sealed and clean going out. Navy, taken from the logo, carries all type, rules and structure; the four code colours carry meaning and nothing else. The ground is clean-linen white, broken by pale linen bands for alternating sections and a navy footer.

The system is flat and ruled, not boxed. Content sits in lists and tables divided by navy hairlines, opened by a heavier 2px navy rule. Display type is heavy Archivo set tight; body is Atkinson Hyperlegible Next at a generous 17px, chosen for readability by busy administrators. The one physical object in the world is the punched linen-bag tag: a chamfered tag with an eyelet, hung on a string from a 5px navy rail, swinging once into place on load. It is the only thing with a shadow and the only thing that moves.

The world rejects the category default of a blue-gradient photo hero over a grid of icon cards.

**Key Characteristics:**
- Navy on white, with four code colours that always mean a stage of the linen cycle.
- Heavy, tight Archivo display; highly legible Atkinson body.
- Ruled lists and tables, never cards.
- Small 4px radii, 2px navy borders on interactive frames.
- The punched linen tag on a navy rail as the signature object.
- Code-yellow focus ring and text selection.

## Colors

A disciplined navy-and-white structure carrying a four-colour linen code, each code colour bound to one stage of the cycle.

### Primary
- **Clinova Navy** (navy): every heading, body text tint, button fill, rule, border and the rail. The colour of structure.
- **Night Navy** (navy-deep): hover state of navy buttons, text on yellow, green and white tags, eyelet ring and tag shadow tint.

### Secondary: the linen code
- **Bag Red** (code-red): soiled linen in. Red tags, the first band of the cycle, and form error text and invalid field borders.
- **Process Yellow** (code-yellow): linen in process. Yellow tags and bands; also the focus ring and text selection, where it reads as "attention here".
- **Checked White** (white with a navy outline): inspected linen. Never a bare white fill in a code context; always outlined in navy (2px inset ring on bands and swatches, a navy outer shape on tags).
- **Cross Green** (code-green): sealed, clean linen out, from the logo cross. Green tags and bands, link underlines, active nav underline, the "Recommended" tag.
- **Cross Green Ink** (code-green-ink): the text-safe green (5.8:1 on white) for checkmarks, the text caret and active mobile nav text.

### Neutral
- **Clean White** (white): the page ground and the default section background.
- **Linen** (linen): alternating section bands (the cycle band, the motto), the recommended column of the comparison table, and selected radio options.
- **Muted Navy** (navy-muted): the system's muted-foreground role.
- **Light Rule** (rule-light): default border colour. In practice most hairlines are navy at 15 to 20% opacity.

### Named Rules
**The Code Means Cycle Rule.** Red, yellow, white-outlined and green appear only to signify the linen stage they belong to, or in a mark that lists all four in order. They are never decoration or a generic accent; the only borrowed uses are red for errors, yellow for focus and selection, and green for link underlines.

**The Green Ink Rule.** Code green (2.87:1 on white) is a fill and an underline colour, never text on white. Green text uses Cross Green Ink.

**The Outlined White Rule.** A white code mark is always outlined in navy, so it reads as a code and not as empty space.

## Typography

**Display Font:** Archivo, self-hosted variable 400–900 (with Atkinson Hyperlegible Next, system-ui)
**Body Font:** Atkinson Hyperlegible Next, self-hosted variable 400–700 (with system-ui)

**Character:** A heavy, compact grotesque that speaks in short declaratives over a body face designed for legibility. All numbers are lining; phone numbers and step numbers use tabular figures.

### Hierarchy
- **Display** (900, 2.35rem to 6rem, line-height 0.98, -0.035em): the home h1 only, about 17ch wide. Inner-page h1s use the same weight at 2.4rem to 4.5rem, line-height 1.02.
- **Headline** (900, 2.25rem mobile to 3rem, line-height 1.05, -0.02em): section h2s, kept to 16 to 22ch. Large phone numbers in the footer and contact aside share this voice.
- **Title** (800, 1.25rem to 1.5rem): list-row and step h3s, table column heads, the vision and mission terms.
- **Body** (400, 1.0625rem, line-height 1.6): running copy, pretty-wrapped. Body text is navy at 75 to 85% opacity.
- **Lead** (400, 1.125rem to 1.25rem): the paragraph under a heading, capped at 52 to 64ch.
- **Label** (Archivo 700, 0.8125rem to 0.875rem, uppercase, 0.06em): field labels and the stage or option label that follows a title (for example "Option Two", "In process"). Labels sit after or beside the thing they name, never above a heading.

### Named Rules
**The Heavy Headline Rule.** Every h1 and h2 is Archivo 900 with negative tracking and balanced wrap. Weight, not colour, creates hierarchy.

**The Tabular Number Rule.** Phone numbers, step numbers and quantity inputs use tabular figures.

## Layout

A single 1240px container with 20px gutters on phones and 32px from 640px up. Sections are full-bleed bands with 80px vertical padding on phones and 112px from 640px. Bands alternate white and linen and the page closes on a navy footer.

Layout is left-aligned and asymmetric: headings and leads sit in the left column, with two-column grids (roughly 0.9fr/1.1fr or 1.35fr/0.9fr) from 1024px. Lists are ruled rows: a 2px navy rule opens the list, and each row is closed by a navy hairline at 15 to 20% opacity, with 24 to 28px of vertical padding. The cycle reads left to right as seven columns from 1280px, four at 1024px, two at 640px, one on phones. The comparison table becomes stacked ruled rows below 768px.

The navy rail (5px) spans the full window width under the fixed 72px header on the home page and at the top of every inner-page hero.

## Elevation & Depth

The system is flat. Depth comes from navy rules, 2px navy frames and the linen band, not from shadow. The header is a white sheet at 95% opacity with a backdrop blur and a navy hairline beneath.

### Shadow Vocabulary
- **Tag drop** (`filter: drop-shadow(0 4px 5px hsl(214 78% 14% / 0.18))`): the only shadow in the system, under a hanging tag so it reads as an object in front of the page. It is a filter on the wrapper because the tag's clip-path would cut a box-shadow.

### Named Rules
**The Only Tags Hang Rule.** Nothing is lifted except a hanging linen tag. Buttons, fields, tables and panels stay flat.

## Shapes

Corners are small and practical: 4px on buttons, fields, panels and the quote frame; 2px on code swatches and the focus ring. Interactive frames use full 2px navy borders (the hero quote starter, the confirmation panel, outline buttons); fields use a 2px navy border at 40% opacity that firms to full navy on focus.

The tag is the one distinctive silhouette: a rectangle with its top two corners chamfered (the top edge runs from 22% to 78% of the width, the chamfer drops 14% of the height), 0.3rem radius on the bottom corners, and a round punched eyelet centred near the top, ringed in Night Navy. Strings are 2px navy lines that run into the eyelet.

## Components

### Buttons
Solid, compact and direct: heavy Archivo label, no shadow, no gradient.
- **Shape:** gently squared (4px), minimum height 48px (44px in the header), 1.4rem side padding, Archivo 700 at 1rem.
- **Navy (primary):** navy fill, white text; hover darkens to Night Navy over 150ms. One per view region; it carries "Request a quote".
- **Outline (secondary):** 2px navy border, navy text, transparent fill; hover fills navy with white text. Used for the alternative choice beside a navy button and for "Call" on mobile.
- **White (on navy):** white fill, navy text; hover goes to linen. Used only on the navy footer.
- **Arrow:** a trailing arrow icon nudges 4px right on hover.
- **Focus / Disabled:** 3px code-yellow outline at 2px offset; disabled at 50% opacity with a not-allowed cursor.

### Inputs / Fields
- **Style:** white fill, 2px navy border at 40% opacity, 4px radius, minimum height 48px, 1rem text, navy placeholder at 65%. Selects carry a custom navy chevron.
- **Hover / Focus:** border to 70% on hover; full navy border plus a 3px code-yellow outline at 1px offset on keyboard focus.
- **Error:** border turns Bag Red; the message sits under the field in bold Bag Red at 0.95rem.
- **Label:** uppercase Archivo 700 label above the field, 6px gap. Optional qualifiers follow in sentence case at 75% navy.
- **Choice tiles:** radio options are 4px-radius tiles with a 2px navy border at 30%; checked becomes full navy on a linen fill.

### Navigation
- **Header:** fixed, 72px, white at 95% with backdrop blur and a navy hairline. Logo left, three links centre, phone number and a compact navy button right.
- **Links:** Archivo 600 navy at 80%; hover goes full navy with a 2px underline; the active page carries a 2px Cross Green underline.
- **Mobile:** a menu toggle opens a white sheet of ruled links (Archivo 700, 1.125rem), active in Cross Green Ink, followed by full-width navy and outline buttons.
- **Text links:** Archivo 700 navy with a 2px Cross Green underline that turns navy on hover.

### Ruled Lists and Tables
- A 2px navy rule opens the set; navy hairlines at 15 to 20% divide rows. No cards, no backgrounds, except Linen to mark the recommended column.
- A small code swatch (0.8rem, 2px radius) can mark list items in code order.

### The Linen Tag (signature)
A punched linen-bag tag in one of the four code colours.
- **Form:** chamfered top, punched eyelet, 0.3rem bottom radius; default width 5.5rem, scaled through a width variable, with every proportion derived from the width.
- **Fill:** red with white text; yellow, green and white with Night Navy text. The white tag is a navy outer shape with an inset white shape 2px in, so the outline follows the chamfer.
- **Content:** a big Archivo 900 number or word, then optional title and uppercase stage label pushed to the bottom.
- **Hanging:** on a rail, each tag hangs from a 2px navy string of varied length at a small resting angle (between -2° and 2°), with the tag drop.
- **Motion:** on load, each hanging tag swings from about 9° through a damped arc to rest over 2.4s (cubic-bezier(0.16, 1, 0.3, 1)), staggered 70ms per tag. Hover gives a 1.1s nudge. Under reduced motion, tags rest at their angle with no animation.
- **Uses:** the seven-step rail on the home page (each tag links to its step), one tag per inner-page hero in that page's code, a tag per step in the services list, and the green "Recommended" tag on the comparison table.

## Do's and Don'ts

### Do:
- **Do** set every heading in Archivo 900 navy with negative tracking.
- **Do** use the four code colours only for their linen stage, in the order red, yellow, white, green.
- **Do** outline every white code mark in navy.
- **Do** separate content with a 2px navy rule and navy hairlines at 15 to 20%.
- **Do** keep corners at 4px (2px for swatches).
- **Do** use code yellow for the 3px focus ring and for text selection.
- **Do** use Cross Green Ink for any green text.
- **Do** honour reduced motion: tags rest without swinging.

### Don't:
- **Don't** use a blue-gradient photo hero or a grid of icon cards.
- **Don't** put content in shadowed or bordered cards; use ruled rows.
- **Don't** add shadows to anything but a hanging linen tag.
- **Don't** use a code colour as decoration or as a generic accent.
- **Don't** set code green as text on white.
- **Don't** put an uppercase label above a heading; labels follow what they name.
- **Don't** set tag or label text below 0.8rem.
