---
name: Horama Studio
description: One-page site of a Paris web studio; a fixed sidebar beside large rounded grey and white panels, a tight grotesk headline over two pill buttons and three ticked promises, and the studio's crafts as tilted word-pills dropped onto a line.
colors:
  ground: "#ffffff"
  panel: "#f4f4f2"
  edge: "#e9e9e7"
  ink: "#111111"
  soft: "#5c5c59"
  line: "#8d8d89"
  grey-pill: "#ececea"
  sun: "#ffd23f"
  lilac: "#b48cf2"
  blue: "#1f8bff"
  magenta: "#f25cf0"
  err: "#b3261e"
  night-ground: "#0e0e0e"
  night-panel: "#191918"
  night-edge: "#272726"
  night-ink: "#f2f2f0"
  night-soft: "#a9a9a5"
  night-line: "#6f6f6c"
  night-grey-pill: "#2c2c2a"
  night-err: "#ff8a80"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 5vw, 70px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 48px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  word-pill:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(16px, 3.4cqw, 44px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  offer-pill:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 32px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  summary:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(22px, 2.1vw, 28px)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  pill: "999px"
  panel: "28px"
  panel-mobile: "22px"
  card: "22px"
  art: "20px"
  field: "14px"
spacing:
  gutter: "16px"
  gutter-mobile: "10px"
  panel-pad: "clamp(28px, 4.2vw, 60px)"
  sidebar: "260px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  proof-tick:
    backgroundColor: "{colors.sun}"
    textColor: "#111"
    rounded: "{rounded.pill}"
    size: "22px"
  quote-dock:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    height: "54px"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "48px"
  pick-pill:
    backgroundColor: "{colors.grey-pill}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  word-pill-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    typography: "{typography.word-pill}"
    rounded: "{rounded.pill}"
  word-pill-lilac:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  word-pill-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  word-pill-black:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
  panel-grey:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  panel-white:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  form-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
    padding: "clamp(20px, 2.8vw, 32px)"
  arrow-button:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "48px"
  faq-toggle:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "32px"
  faq-toggle-open:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
---

# Design System: Horama Studio

## Overview

**Creative North Star: "The Studio Desk"**

A calm, product-style page: identity and wayfinding sit still in a fixed left sidebar while the work happens in large rounded panels, alternating pale grey and white, laid side by side and stacked down the page, 16px apart. The voice is one grotesk, Schibsted Grotesk, set heavy and tight for headlines and plain for everything else. Colour is held back to white, a warm pale grey and ink, then spent in one place at full strength: the word-pills that name what the studio builds, tilted like physical objects that have dropped onto a line.

Density is generous but not airy; panels carry 28-60px of padding and every list is a ruled list (a hairline above each item) rather than a grid of cards. Imagery is drawn, not photographed: a phone lying tilted on textured stone in the hero, and drawn example screens in the reel, each labelled as an example. The system replaces an earlier serif, glow-and-badge direction; nothing of that world carries over.

Light is the default; a `night` class swaps the neutral tokens for a dark set while the pill colours stay the same.

**Key Characteristics:**
- Fixed 260px sidebar (wordmark, six nav links with a dot marker, a black pill CTA, blurb, email, dark switch) beside a 16px-gutter panel column.
- Rounded panels in two fills that alternate down the page: pale grey and white, both with a hairline border.
- One family, Schibsted Grotesk 400-900 variable; display at weight 600 and -0.045em.
- Full-round pills for every action and label: buttons, word-pills, offer headings, form picks, tags.
- A five-colour pill set (grey, sun, lilac, blue, black) plus a magenta round dot, used for crafts and their matching offers and picks.
- Ruled lists in the inclusions panel, the offers and the method.
- Drawn line icons only; flat surfaces with depth reserved for the drawn imagery.

## Colors

A near-monochrome warm-neutral page that spends saturated colour only on its pills.

### Primary
- **Ink** (ink): Text, primary buttons, the sidebar's active dot, offer list bullets, the selected-pick ring and the focus outline. In light mode it is the only "action" colour; buttons are ink with white text.

### Secondary
- **Sun Yellow** (sun): The loudest pill (Boutique Shopify), the open state of FAQ toggles, and text selection. Always paired with ink text (#111).
- **Soft Lilac** (lilac): The Landing page pill, offer heading and pick.
- **Electric Blue** (blue): The Refonte pill, offer heading and pick, with ink text.

### Tertiary
- **Magenta** (magenta): Only the round "+" dot that closes the word-pill cluster. Never a text or surface colour.

### Neutral
- **Paper White** (ground): Page ground, sidebar, white panels, form fields, arrow buttons and FAQ toggles.
- **Pale Warm Grey** (panel): Grey panels (hero intro, inclusions, projects, questions), the form card, the dark switch.
- **Hairline** (edge): 1px borders on panels, fields and the mobile header; FAQ dividers.
- **Pebble Grey** (grey-pill): The neutral word-pill and pick.
- **Muted Ink** (soft): Ledes, notes, inactive nav links, supporting copy.
- **Rule Grey** (line): Hairline rules above inclusions, offers, method steps and the maintenance row; field hover border. Never text.
- **Error Red** (err): Validation messages and invalid field borders.

The `night` set (night-ground, night-panel, night-edge, night-ink, night-soft, night-line, night-grey-pill, night-err) replaces the matching light token one for one. Sun, lilac, blue, magenta and the black pill keep their values in both modes.

### Named Rules
**The Pills Carry The Colour Rule.** Saturated colour appears only as a pill fill (word-pills, offer headings, picks, the open FAQ toggle) or the magenta dot. Panels, text and borders stay neutral.

**The Matched Craft Rule.** Each craft keeps one colour everywhere it appears: Site vitrine grey, Boutique Shopify sun, Landing page lilac, Refonte blue, Maintenance black, in the cluster, the offer headings and the form picks.

**The Two Fills Rule.** Panels are pale grey or white with a hairline border, alternating down the page. There is no dark panel; a control sits on the opposite fill to its panel (white fields, arrows and toggles; a grey form card on a white panel).

**The Ink-On-Colour Rule.** Every colour pill carries #111 text; only the black pill carries white.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Schibsted Grotesk (same stack)

**Character:** One family doing all the work: dense and tightly tracked at weight 600 for headlines and pill headings, plain weight 400 at 17px for reading. The contrast comes from size and tracking, not from a second face.

### Hierarchy
- **Display** (600, clamp 40-64px, 1.0, -0.045em): The hero promise only, max 15ch, set on two lines with a forced break.
- **Headline** (600, clamp 34-48px, 1.02, -0.04em): Every panel heading.
- **Word-pill** (500, clamp 16-44px by container width, 1.1, -0.02em): The crafts cluster; scales with the stage so the composition holds.
- **Offer pill** (600, clamp 24-32px, -0.035em): Offer headings set inside a tilted pill.
- **Summary** (500, clamp 22-28px, 1.3, -0.02em): The one-sentence statement in the inclusions panel ("Le même socle pour chaque projet, quelle que soit l'offre."), max 18ch. It never repeats the hero promises.
- **Title** (600, 21px, 1.2, -0.02em): Method step headings, the form's done heading (30px).
- **Title small** (600, 18px, 1.25, -0.01em): Inclusions list headings; FAQ questions use 500 at 18px.
- **Wordmark** (600, 22px, -0.04em): "horama studio" with a small superscript ©.
- **Body** (400, 17px, 1.55): Reading text; ledes at 18px in the hero, max 42-46ch; FAQ answers max 62ch.
- **Label** (500, 15px): Form labels, picks, legends, inclusions copy (400).
- **Small** (400, 13-14px): Notes, privacy line, sidebar foot, tags on imagery (500, 13px).

### Named Rules
**The One Family Rule.** Schibsted Grotesk is the only face, self-hosted as a 400-900 variable file. Hierarchy comes from weight 600, size and negative tracking.

**The Tight Display Rule.** Anything at headline size or above is weight 600 with tracking between -0.035em and -0.045em and line-height at or under 1.02.

## Layout

A two-column shell: a fixed left sidebar (260px) and a main column of panels with a 16px outer padding and 16px gaps. Panels are full-width blocks; the hero splits into a grey intro panel and an image panel at roughly 1.38 : 1 with a min-height of min(700px, 100svh - 32px). Inside panels, a header row puts the headline left and a lede or controls right (wrapping), then content in two-column ruled lists (inclusions 1 : 1.9 with a summary column, offers 2-up, method 4-up, FAQ 1 : 1.7, contact 0.9 : 1.3). The word-pill cluster sits in a container-query stage, 29em by 7.2em, on a hairline baseline.

Responsive behaviour:
- **1180px:** method steps go 2-up.
- **1000px:** the sidebar becomes a sticky top bar (wordmark left, black "Menu" pill right) with a hairline bottom border; nav and sidebar foot hide; the menu opens as a rounded card (22px) under the bar. The hero, inclusions, FAQ and contact stack to one column; gutters drop to 10px; the dark switch moves into the footer.
- **700px:** panels round to 22px; all two-up grids go single column; the reel shows 80vw cards; the hero buttons go full width and stack; the hero photo crops to a square; the wordmark gets a 44px tap height; the quote dock appears.
- **600px:** the cluster recomposes onto two baselines (two pills above a hairline, the rest on the bottom line) at a fixed 16px base.

The footer sits beside the sidebar offset: copyright and the dark switch on mobile. Legal mentions are removed for now and must return before launch.

## Elevation & Depth

The interface is flat. Depth is carried by fill changes (alternating white and grey panels) and 1px hairlines, never by shadow on panels, buttons or fields. Depth belongs to the drawn imagery: the phone casts a blurred shadow onto the stone, the example screens sit on their own drawn tables and walls.

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 24px 48px -24px rgba(0,0,0,.3)`): Only on the open mobile menu card, which floats over content.
- **Dock drop** (`box-shadow: 0 14px 30px -12px rgba(0,0,0,.45)`): Only on the mobile quote dock, which floats over the page while scrolling.
- **Selected ring** (`box-shadow: 0 0 0 2px var(--ground), 0 0 0 4px var(--ink)`): A gapped ink ring on a checked form pick. A state marker, not elevation.
- **Inset outline** (`box-shadow: inset 0 0 0 1.5px var(--ink)`): The line button's border.

### Named Rules
**The Flat Panel Rule.** Panels, buttons and fields never cast shadows; the two floating surfaces (open mobile menu, mobile quote dock) are the only exceptions. Separation is fill, hairline and the 16px gap.

## Shapes

Two shape families only. Containers are large soft rectangles: panels 28px (22px under 700px), the form card and mobile menu 22px, reel art 20px, fields 14px. Everything a person reads as a label or presses is a full pill (999px): buttons, word-pills, offer headings, picks, tags, toggles, the dark switch. Round 48px arrow buttons, 32px FAQ toggles and 1.5em icon dots are circles. Word-pills and offer headings are rotated (offers at -3deg; cluster pills from -11deg to 58deg) so they read as objects set down, not UI chrome. The brand mark repeats the geometry: a circle beside a tilted pill.

## Components

### Buttons
- **Shape:** Full pill (999px), min-height 48px.
- **Primary:** Ink fill, white text, 500 at 16px, 0 24px padding. The CTA is always "Demander un devis" or a direct variant of it.
- **Hover / Press / Focus:** The button itself never moves on hover; only a trailing arrow icon slides 3px right (0.3s, house ease). On press it scales to 0.97 (0.12s ease-out; none with reduced motion). Focus is a 2px ink outline at 3px offset.
- **Line:** Transparent with a 1.5px inset ink outline; used for the secondary "modify" action after the form.
- **Text link:** 500 weight with a trailing arrow that slides 4px on hover; min-height 44px.

### Hero actions (two buttons and three promises)
- **Buttons:** black primary "Demander un devis gratuit" (to #contact) beside a line button "Voir les réalisations" (to #projets), 10px apart, pushed to the bottom of the grey intro panel. Under 700px both go full width and stack.
- **Promises:** a wrapping row of three short facts (quote in 48 h, live in 3-8 weeks, one contact), 15px 500, each led by a 22px sun circle holding a #111 tick. Never a price.

### Quote dock (mobile only)
Under 700px a full-width black pill "Demander un devis gratuit" (54px, 17px) floats 12px above the bottom edge (plus the safe-area inset) with a soft drop shadow. It slides up (400ms, cubic-bezier(.32,.72,0,1)) once the hero has left the viewport and slides away while the contact panel or footer is in view; when hidden it is inert. No transition with reduced motion.

### Word-pill cluster (signature)
Five craft pills (grey, sun, lilac, blue, black) and three 1.5em icon dots (two white with hairline, one magenta) absolutely placed on a hairline baseline, each with its own rotation. Desktop sits on one baseline. Under 600px the absolute layout is dropped: pills and dots flow as a wrapping row on a shelf of hairlines every 3.1em (pills at clamp(15px, 4.3vw, 17px), tilts reduced to -8deg to 5deg, dots interleaved), so nothing overlaps and every pill keeps its own tap area. On first scroll into view the pieces drop in from 7em above with a springy overshoot (0.9s, cubic-bezier(.3,1.35,.5,1)), staggered 0-0.42s; with reduced motion they are simply placed. Pills are links to their offer; hover lifts them 0.18em and turns them 3deg further (200ms, precise pointers only).

### Chips / Picks
- **Form picks:** 44px pills in the matched craft colours, 15px 500. Checked adds a gapped ink ring and an animated tick that grows in from zero width.
- **Image tags:** 13px 500 white pills top-left on imagery, always followed by a black "Exemple" pill while the work is fictional.

### Cards / Containers
- **Panels:** 28px radius, hairline edge border, panel padding; pale grey or white, alternating: hero intro grey, crafts white, inclusions grey, offers white, projects grey, method white, questions grey, contact white.
- **Form card:** Pale grey (on the white contact panel), hairline border, 22px radius, 20-32px padding, two-column grid.
- **Reel cards:** 11:10 art at 20px radius, caption below (600 name left, muted category right), in a horizontal snap-scrolling reel with round prev/next arrows (48px, white fill, hairline; hover border ink; disabled 35% opacity).

### Ruled lists
Items separated by a hairline above, not boxed: the eight inclusions (line, 2-up, muted copy, beside the one-sentence statement; no decorative mark), the four offers (line, 2-up), the four method steps (line, 4-up). Offers lead with a tilted pill heading, a 19px 500 promise, a list with 7px round ink bullets and an arrow link. The maintenance row closes the offers on its own rule.

### Inputs / Fields
- **Style:** White fill on the grey form card, hairline border, 14px radius, 12px 14px padding, min-height 48px, 16px text. Selects use a drawn chevron.
- **Hover:** Border to rule grey. **Focus:** global 2px ink outline.
- **Error:** Error-red border with a 14px 500 message below.

### FAQ
Rows separated by hairlines; 18px 500 question with a 32px round white toggle holding a drawn "+". Open rotates it 45deg and fills it sun yellow.

### Navigation
- **Desktop:** Sidebar links at 17px in muted ink; hover and current turn ink, and the current link shows a 6px ink dot that fades and grows in from half size (200ms). A black pill CTA closes the list. Scroll position drives the current state.
- **Mobile:** Sticky top bar with a black "Menu" / "Fermer" pill; the nav opens as a floating rounded card with 20px links; Escape and outside click close it.

### Dark switch
A grey pill labelled "Mode sombre" with a 36x22 track whose ink knob slides 14px; lives in the sidebar foot on desktop and the footer below 1000px.

## Do's and Don'ts

### Do:
- **Do** keep every action and label a full pill (999px) and every container a 28px soft rectangle (22px under 700px).
- **Do** keep each craft's colour matched across cluster, offer heading and pick (grey, sun, lilac, blue, black).
- **Do** set colour pills with #111 text; only the black pill takes white.
- **Do** separate list items with a hairline above (edge or line) instead of boxing them as cards.
- **Do** use drawn line icons (1.8-2.2px strokes, round caps) and drawn imagery; label every fictional project with a black "Exemple" pill.
- **Do** honour reduced motion: the cluster is placed without the drop, smooth scrolling is off, details open instantly, the theme swaps without a crossfade, the menu fades without scaling, the dark-switch knob jumps.
- **Do** keep motion to state changes plus the one pill drop: details expand (::details-content block-size, .26s house ease), theme crossfade (view transition, .28s), menu card entrance (opacity + scale .96 from top right, .2s), success panel arrival (.28s from 10px below), button and arrow press (.97, 160ms cubic-bezier(.23,1,.32,1)), hovers 200ms; the pill-drop transition is removed after the drop so hovers stay quick. No scroll reveals, no hover lifts, no entrance choreography.
- **Don't** repeat the hero promises (48 h, 3-8 weeks, one contact) as a summary elsewhere; say each fact once where it is decided.
- **Do** alternate grey and white panels down the page; never add a dark panel.

### Don't:
- **Don't** add a second typeface; Schibsted Grotesk carries display and body.
- **Don't** put shadows on panels, buttons or fields; the only floating surfaces are the open mobile menu and the mobile quote dock.
- **Don't** use sun, lilac, blue or magenta as text, panel or border colours.
- **Don't** show prices in the hero, pills, offers or footer; pricing is discreet by owner request and lives in one indicative FAQ answer.
- **Don't** present example work, clients or results as real.
