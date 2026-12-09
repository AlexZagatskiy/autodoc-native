# AutoParts — J1 Carbon style guide

**Version 1.0 · Mobile POC · Design handoff**

## 1. Purpose and authority

Carbon is a modern automotive parts shop with a restrained industrial identity: realistic mechanical objects, dark neutral surfaces, precise typography and signal orange. The experience is vehicle-first, not a futuristic dashboard. Preserve familiar commerce flows and prioritize categories and product cards over decoration.

This guide consolidates the approved conversation and original POC specification. Written decisions override generated visual references where they disagree. Numeric dimensions, motion timings and font weights below are proposed implementation defaults, not pixel measurements from the mockups. Branding and Polish copy are illustrative. No backend, real checkout or authentication is introduced.

## 2. Visual references

![Long home screen](home_screen.png)

![Product drawer](product_details_drawer.png)

Reference images are directional, not pixel-perfect assets. Ignore remaining section numbers, the extra compatibility tab, inconsistent green shades, and any apparent gradient/glow. Footer links must be larger than depicted. The home reference's spark plug is not appropriate for the sample diesel vehicle; use a compatible glow plug or another verified mock part. Product ratings and specifications are fictional. Do not extract production assets from these screenshots.

## 3. Design tokens

| Token | Hex | Role |
|---|---|---|
| background | `#101211` | App canvas |
| surface | `#1B1E1C` | Cards, drawers, navigation |
| surface-raised | `#242724` | Inputs, pressed surfaces |
| border | `#343A36` | Decorative neutral separators |
| border-strong | `#707770` | Functional control outlines when needed |
| foreground | `#F0F1ED` | Primary text |
| muted | `#A3A9A3` | Secondary text, metadata |
| primary | `#FF5900` | Brand, CTA, active underline, stars |
| on-primary | `#101211` | Text and icons on orange |
| success | `#2ECC71` | Positive feedback and benefit icons |
| on-success | `#101211` | Text on filled green |
| danger | `#FF7777` | Error feedback |

Orange is fixed. Emerald green is the latest explicit palette proposal; earlier lime and generated neon shades are not authoritative. Green is a cool contrasting accent, not the literal complementary hue of orange. Use it sparingly; never repeat compatibility on every product. Raised surface, strong border and danger are proposed supporting tokens.

Use solid fills, neutral 1 dp borders and no glow, gradient borders, glass effects, complex masks or heavy shadows. Functional outlines must remain distinguishable; decorative borders need not carry meaning.

## 4. Typography and geometry

Use locally bundled Manrope (400, 500, 600, 700, 800; verify Polish glyphs). Use a real italic face if available for the brand/section headings, otherwise upright bold; do not rely on synthetic italic. Logo is a separate asset. Technical metadata uses the same family, with tabular numerals where supported. Respect system font scaling.

| Role | Size / line height (dp) | Weight |
|---|---|---|
| Product drawer title | 24 / 30 | 800 |
| Section heading | 20 / 26 | 700 |
| Price | 22 / 28 | 800 |
| Category / card title | 16 / 22 | 700 |
| Body / footer link / CTA | 16 / 24 | 400 / 700 for CTA |
| Secondary text | 14 / 20 | 400 |
| Metadata | 12 / 16 | 500 |

Spacing: 4, 8, 12, 16, 20, 24, 32, 40 dp. Default page gutter 16 dp; section gap 24 dp; card padding 12–16 dp; row gap 8 dp. Card/input radius 12 dp, small controls 8 dp, drawer top radius 24 dp, central cart pill fully rounded. Minimum interactive target 48 × 48 dp. Allow text wrapping; do not force fixed heights on text-heavy rows.

## 5. Home screen

Mobile only; safe-area-aware vertical scroll. On web preview constrain to a mobile width (suggested 430 dp maximum). No section numbers anywhere. No oversized hero.

1. Header: orange double-slash logo mark and wordmark left, neutral outlined phone icon button right. Header scrolls away. Phone action uses native linking with mock contact data.
2. Garage: label “Twój garaż”, compact vehicle card with isolated photo, model, engine/year/power and orange down chevron. No active badge, no green border. Tap opens vehicle selection with current selection, other vehicles and “Dodaj pojazd” placeholder. Switching updates recommendations from local compatibility data.
3. Search: full-width dark input, orange search icon, placeholder “Szukaj części lub numeru OEM”. No scanner. Explore sticky behavior after scrolling past initial position; respect keyboard and top safe area. Full search engine out of scope.
4. Popular categories: heading with orange slash motif; expandable rows with realistic part photo, title, short subcategory summary and chevron rotating down on expansion. Suggested rows: Hamulce, Filtry, Zawieszenie, Oświetlenie, Układ silnika; electrical category may be added per requirements. Expanded children remain in flow. No numbering.
5. Recommendations: “Polecane do Twojego auta”. Horizontal carousel, approximately two cards and a hint of the next on a typical phone; adapt width to viewport. Card: photo, manufacturer, name, price in PLN, orange star and rating/count; optional orange discount label with dark text. No favorites or compatibility badges. All products must match selected vehicle. Tap opens drawer. Optional page dots reflect actual scroll position.
6. Benefits: compact green outline icons and readable labels for delivery, quality, returns and expert support. Wrap into two columns on narrow screens if needed.
7. Marketing: photo-led banner, heading, short paragraph and orange CTA with dark text. Example “Zadbaj o swoje auto na każdą trasę”. CTA is a placeholder until behavior is agreed. Follow with “Dlaczego AutoParts?” and concise benefit rows with green icons. Use one-time subtle entrance animations. Delivery/return claims are illustrative, not actual policies.
8. Footer: logo, short brand description, support heading, phone number and optional opening hours, full-width orange “Zadzwoń do nas” button using the same contact action as header. Links grouped as Pomoc and O nas; e.g. Dostawa, Zwroty, Reklamacje, Kontakt, O AutoParts, Regulamin, Polityka prywatności. Use 16 dp text, 48 dp minimum targets, single-column on narrow screens. Legal pages are placeholders. Add copyright and bottom inset so nav never covers links.

### Persistent navigation

Three actions: Menu (left), Koszyk (center), Konto (right). Solid surface with neutral top separator, white icons and labels, orange pill cart with dark icon/text. Respect bottom safe area. Menu opens from left, account from right, cart from top. Only one overlay at a time; backdrop dismisses, Android back closes overlay first. Menu includes language selector; account includes mock logout. No real cart state.

## 6. Product details drawer

Modal bottom sheet above the entire home screen and navigation. Home stays mounted and dimmed by black backdrop (suggested opacity 0.60); its nav is covered and non-interactive. Show a small portion of home above the sheet. Suggested max height 90% of available viewport; allow scroll rather than compressing content. Top corners rounded, drag handle and close button with 48 dp target. Support downward dismissal, backdrop tap and Android back.

Content order:

- Dedicated product image area first, no overlapping title. Optional gallery dots only if multiple mock images exist; single image is sufficient.
- Manufacturer, product title, optional short subtitle and part number below image.
- Three tabs only: **Opis**, **Specyfikacja**, **Opinie**. Selected white bold label and orange underline; inactive muted labels. No compatibility tab or banner. Proposed behavior: tabs scroll to corresponding sections in the same scrollable content (matches reference showing description and reviews together); confirm during refinement if switching panels is preferred.
- Description is plain text, no feature icon strip.
- Specification is a simple label/value list of local mock data.
- Reviews: average rating, total count, five horizontal bars ordered 5 to 1, muted tracks and green fills, orange star icons, percentages. No donut, individual review, or all-reviews action. Compute average and percentages from the same counts; animate widths on open. Example counts [1040, 160, 25, 10, 5] sum to 1240 and average rounds to 4.8; calculate percentages from these counts rather than copying the inconsistent mockup chart.
- No maintenance tip/random fact (explicitly removed from original POC).

### Fixed purchase area

Separate from the scroll view, always visible above bottom safe area. Price, editable positive integer quantity with minus/plus, and orange “Dodaj do koszyka” CTA with dark text/icon. On narrow screens use two rows (price + quantity, then full-width CTA) rather than shrinking touch targets. Suggested quantity range 1–99, clamp on commit; disable controls at bounds. Display unit price or clearly labeled total if quantity changes; proposed default is total. Mock add action gives visual/haptic feedback only. Scroll content must not be hidden behind purchase area. Keyboard must not obscure CTA when quantity is edited.

## 7. Components, states and imagery

| Component | Default | Interaction |
|---|---|---|
| Primary button | Orange fill, dark label, radius 12, min height 48 | Press opacity or darker fill; disabled muted surface |
| Secondary/icon button | Surface, neutral border, white icon | Press raised surface |
| Input | Raised surface, neutral/strong outline, muted placeholder | Orange focus outline, error text with danger |
| Vehicle/category card | Surface, neutral border, 12 radius | Press surface-raised; selected vehicle indicated by text/check in selector only |
| Product card | Surface, neutral border, photo above text | Subtle press scale; no glow |
| Tab | Muted label | White selected label, orange underline |
| Empty/loading | Neutral skeleton or short explanatory text | No infinite shimmer required |

Use a consistent outline icon family from Expo Vector Icons (e.g. Feather), 20–24 dp, 2 dp visual stroke where supported. Brand slash motif is decorative and excluded from accessibility tree. Product and vehicle imagery should be realistic, isolated transparent WebP/PNG, consistent angle and lighting, no baked text or fake technical grids. Expo Image with contain for products, cover for marketing photos; use local assets and placeholders. Technical SVG accents only if useful. Do not ship generated brand packaging as verified product photography.

## 8. Motion and accessibility

Suggested motion defaults: press 100–150 ms; accordion 200–250 ms; vehicle recommendation crossfade 180–220 ms; drawer open 280–350 ms, close 200–250 ms; review bars 400–500 ms; marketing entrance 200–300 ms once. Prefer ease-out on entry, ease-in on exit; spring for gesture release without excessive bounce. Card-origin transition optional; fade/slide fallback preferred over fragile shared-element work. Use Reanimated, Gesture Handler and Expo Haptics; light feedback on meaningful selection, drawer open/close and mock add confirmation, not on scrolling. Respect reduced motion (no entrance travel, no animated chart widths when enabled).

Accessibility: semantic labels/roles, expanded and selected states, modal focus isolation and restoration, screen reader announcement for vehicle changes, chart text equivalents, dynamic type, 48 dp touch targets, sufficient contrast, no color-only status. Dark text on orange is mandatory. Verify on iOS/Android, small screens and larger font sizes. Decorative borders may be subtle; use strong outline for controls requiring visible boundaries. Calculated WCAG contrast: see table below. These values do not replace device testing.

| Pair | Contrast (approx.) | Normal text AA |
|---|---:|---|
| Carbon on orange | 5.98:1 | Pass |
| White on orange | 3.14:1 | Fail |
| Emerald on surface | 8.0:1 | Pass |
| Muted on surface | 7.0:1 | Pass |

## 9. NativeWind / Tailwind integration

The accompanying `tailwind.theme.cjs` is a reusable theme extension for **NativeWind v4 / Tailwind CSS v3**, conditional on the actual installed versions. Merge it into the existing configuration; do not overwrite existing content globs or presets. For a v5/Tailwind v4 project, translate tokens into its CSS-first theme syntax instead of installing v3 blindly. No project package manifest was provided, so compatibility has not been executed.

```js
// tailwind.config.js (CommonJS example, adapt to project module format)
const carbon = require('./tailwind.theme.cjs');
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: { extend: carbon },
  plugins: [],
};
```

```tsx
<Pressable className="min-h-12 items-center justify-center rounded-card bg-primary px-4 active:opacity-80" accessibilityRole="button">
  <Text className="font-manrope-bold text-body text-on-primary">Dodaj do koszyka</Text>
</Pressable>
```

Load fonts via expo-font before rendering, mapping aliases exactly as defined in the theme. Use NativeWind for static styling; use StyleSheet or Reanimated animated styles for measured heights, safe-area insets, dynamic chart widths, gestures and transforms. Avoid dynamically constructed utility strings. For native icon colors and animated styles, import the same token object (or expose a typed wrapper) rather than duplicating hex values. NativeWind rem defaults may differ from web; this extension uses explicit px values for native spacing and type. Validate actual dp rendering. Do not introduce a UI framework.

## 10. Handoff checklist

- Home matches hierarchy, no section numbers, active badge, favorites, scanner or compatibility labels.
- All recommended products match selected mock vehicle; switching updates data.
- Footer has readable links and working mock click-to-call action; navigation does not overlap content.
- Product drawer covers navigation, has image-first layout, three tabs, text description, five-bar chart and fixed purchase controls; no tip or compatibility panel.
- Orange exactly #FF5900, dark text on orange, neutral borders; green used consistently.
- Test scrolling, safe areas, keyboard, gestures, Android back, reduced motion, accessibility and font scaling on both platforms.
- Confirm installed NativeWind/Tailwind versions, tab behavior, green token, typography and mock marketing/contact data during requirements refinement.

This is a design handoff, not an implemented or device-tested UI.
