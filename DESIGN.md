# Design Brief

## Direction

JAY AMBE PROPERTY SOLUTION — Premium real estate platform positioning investment specialists in GIFT City & Gandhinagar with trust-driven, deal-focused design.

## Tone

Clean professional minimalism with premium spaciousness; authority through deep navy + gold, never flashy or luxury-maximalist.

## Differentiation

Bold GIFT City & Gandhinagar expertise messaging tied to investment ROI positioning, not generic broker branding.

## Color Palette

| Token      | OKLCH         | Role                                  |
| ---------- | ------------- | ------------------------------------- |
| background | 0.99 0 0      | White primary, content clarity        |
| foreground | 0.08 0.02 262 | Deep navy text on light               |
| primary    | 0.15 0.03 265 | Deep navy (#0B1F3A) — headings, trust |
| accent     | 0.62 0.16 78  | Gold (#C9A14A) — CTAs, highlights    |
| muted      | 0.92 0 0      | Light grey (#F5F5F5) — section zones  |

## Typography

- Display: General Sans (700–800 weight) — headlines, hero, section titles
- Body: DM Sans (400–500 weight) — paragraph text, 1.6 line-height, high readability
- Scale: h1 3.5rem, h2 2.5rem, h3 1.5rem, body 1rem (mobile: h1 2.5rem, h2 1.75rem)

## Elevation & Depth

Layered through white + light-grey alternating sections and card-specific shadows (shadow-card 0 2px 8px, shadow-elevated 0 8px 20px); minimal rounded corners (8px max).

## Structural Zones

| Zone           | Background           | Border           | Notes                                      |
| -------------- | -------------------- | ---------------- | ------------------------------------------ |
| Header         | Deep navy primary    | None             | Sticky, white text + gold accent on hover  |
| Hero           | Gandhinagar image    | None             | Full-width, slow zoom parallax             |
| Content        | White + Light grey   | Subtle (0.93)    | Alternating sections for rhythm            |
| Property cards | White card           | None             | 5% zoom on hover, shadow-card              |
| Footer         | Deep navy primary    | Top border (0.2) | White text, contact + links                |

## Spacing & Rhythm

Premium spacious: py-16 to py-24 on desktop (py-8 to py-12 mobile); section gaps 4rem desktop, 2rem mobile; card padding consistent 1.5rem; micro-spacing (gap) 0.75rem–1rem.

## Component Patterns

- Buttons: Primary (gold bg, deep navy text, 0.3s ease hover shadow-lift), Secondary (white border, deep navy text, hover gold text), CTA Floating (gold + pulse-soft animation)
- Cards: 8px radius, white bg, shadow-card, zoom-subtle on hover
- Search bar: White bg, light grey input, deep navy label, gold focus ring

## Motion

- Entrance: Fade-in with 0.3s ease on page load (no bounce)
- Hover: Card shadow-lift + 5% zoom (0.3s ease), underline accent expand 0.3s ease, button brightness 0.3s ease
- Decorative: Floating CTAs pulse-soft 2s infinite, hero bg slow zoom (0.1s per px scroll)

## Constraints

- No external animation libraries; CSS transitions + keyframes only (0.2s–0.3s ease)
- No rounded-full buttons; max 8px radius for semantic clarity
- No full-page gradients or blur effects; depth through layered backgrounds + shadows only
- Mobile-first responsive (640px tablet, 1024px desktop)

## Signature Detail

Floating CTA buttons (WhatsApp + Call) with soft pulse animation in bottom-right, anchoring user engagement without aggressive pop-ups — trust-driven interaction design.
