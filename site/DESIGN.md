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

<!-- impeccable:design-map -->
Name: Horama Studio
Colors: primary: ink #111111; secondary: sun #ffd23f; tertiary: magenta #f25cf0; neutral: ground #ffffff; error: err #b3261e; primary: night-ink #f2f2f0; secondary: lilac #b48cf2 (+13 more in the sidecar)
Fonts: Schibsted Grotesk (display, headline, word-pill, offer-pill, summary, title, title-sm, wordmark, body, label, small)
Spacing: gutter 16px, gutter-mobile 10px, panel-pad clamp(28px, 4.2vw, 60px), sidebar 260px
Radius: pill 999px, panel 28px, panel-mobile 22px, card 22px, art 20px, field 14px
North Star: "The Studio Desk"
Rules:
- The Pills Carry The Colour Rule. Saturated colour appears only as a pill fill (word-pills, offer headings, picks, the open FAQ toggle) or the magenta dot.
- The Matched Craft Rule. Each craft keeps one colour everywhere it appears: Site vitrine grey, Boutique Shopify sun, Landing page lilac, Refonte blue, Maintenance black, in the cluster, the offer headings and the form picks.
- The Two Fills Rule. Panels are pale grey or white with a hairline border, alternating down the page.
- The Ink-On-Colour Rule. Every colour pill carries #111 text; only the black pill carries white.
- The One Family Rule. Schibsted Grotesk is the only face, self-hosted as a 400-900 variable file.
- The Tight Display Rule. Anything at headline size or above is weight 600 with tracking between -0.035em and -0.045em and line-height at or under 1.02.
- The Flat Panel Rule. Panels, buttons and fields never cast shadows; the two floating surfaces (open mobile menu, mobile quote dock) are the only exceptions.
Elevation:
- Menu drop: 0 24px 48px -24px rgba(0,0,0,.3)
- Dock drop: 0 14px 30px -12px rgba(0,0,0,.45)
- Selected ring: 0 0 0 2px var(--ground), 0 0 0 4px var(--ink)
- Inset outline: inset 0 0 0 1.5px var(--ink)
Don't:
- Don't add a second typeface; Schibsted Grotesk carries display and body.
- Don't put shadows on panels, buttons or fields; the only floating surfaces are the open mobile menu and the mobile quote dock.
- Don't use sun, lilac, blue or magenta as text, panel or border colours.
- Don't show prices in the hero, pills, offers or footer; pricing is discreet by owner request and lives in one indicative FAQ answer.
- Don't present example work, clients or results as real.
Full: .impeccable/design-full.md (read a section when you need its detail)
