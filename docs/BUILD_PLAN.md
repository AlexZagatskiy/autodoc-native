# Automotive Parts POC build plan

A returning driver starts on Home with a vehicle already selected, switches to another vehicle, and opens a compatible part in the product details drawer. This phase demonstrates the Polish mobile UI and the vehicle-to-product flow.

Follow the [style guide](ui/STYLE_GUIDE.md), [home mockup](ui/home_screen.png), and [product drawer mockup](ui/product_details_drawer.png). The guide takes precedence over the mockups for visual treatment. This plan defines the agreed behavior and scope for this phase.

## Requirements

### Home

- Use the existing Home route with a safe-area-aware vertical scroll and persistent bottom navigation. Keep this order: header, garage, search placeholder, popular categories, recommendations, purchasing benefits, marketing banner, “Dlaczego AutoParts?” benefit rows, and footer. Keep the footer clear of the bottom navigation. Retain the phone-width constraint for the optional web preview.
- Put the logo and phone action in the scrolling header. The footer shows support information, informational and legal link placeholders, and “Zadzwoń do nas”. Both phone actions open the device dialer with the same mock contact number. Display “Zobacz promocje” and the footer links without opening destinations. Animate the marketing content subtly on its first appearance, respecting reduced motion.
- Show the current vehicle in “Twój garaż”. Tapping the garage card toggles a short list directly below it. The chevron reflects the expanded state, the current vehicle is marked, and “Dodaj pojazd” is a placeholder at the end. Selecting a vehicle collapses the list without jumping away from the garage. A vehicle change resets the horizontal recommendations to the first card, briefly animates the refresh, and is announced to screen readers.
- Show “Szukaj części lub numeru OEM” as a visual placeholder in the scroll flow. It does not open the keyboard or filter content.
- Show **Hamulce**, **Filtry**, **Zawieszenie**, **Oświetlenie**, and **Układ silnika**. All start collapsed. Each header independently toggles its subcategory labels with an inline animation and an expanded state. Several categories can be open at once. The labels are read-only.
- Show a horizontal “Polecane do Twojego auta” carousel. Every displayed part must match the selected mock vehicle. Cards use a local photo, manufacturer, product name, PLN price, average rating, and review count. Tapping a card opens that product’s drawer. Size cards for the viewport so the row can be swiped on narrow phones.

### Navigation overlays

- Keep **Menu**, **Koszyk**, and **Konto** available in the bottom navigation, with **Koszyk** emphasized. Each opens a titled Polish placeholder from the left, top, or right respectively. They stay on the Home route. Language selection, account actions, and cart state are out of scope.
- Present one overlay at a time. Use a consistent dimmed backdrop that closes the overlay on tap, and provide an accessible close control. Android Back closes the overlay first. Keep Home mounted and its controls inactive behind the overlay. Contain screen reader focus in the overlay and restore it to the opening control on dismissal.

### Product details drawer

- Open a bottom drawer over Home and its navigation. Fade and expand a rounded shape from the tapped card into the drawer, then fade in the details. Use a short fade and slide when the card position is unavailable. Use light haptics on drawer open and close and on meaningful selections. Support close button, downward swipe, backdrop tap, and Android Back. Closing restores Home’s scroll position and the originating card’s focus.
- Show a single product image first, then the manufacturer, product name, part number, and the tab row in this order: **Opis**, **Specyfikacja**, **Opinie**. **Opis** is selected on every open and shows a short plain-text description. The other tabs are visual labels with no tap behavior. Specification content is deferred.
- Show the review summary below the description, outside the tab content. Derive the average, total count, and percentages from the same five star-rating counts used for the recommendation card’s rating and total. Show five labeled horizontal bars ordered from five stars to one, with text equivalents. Animate the bars on open and honor reduced motion.
- Keep the entire footer fixed above the bottom safe area. It shows the PLN unit price, quantity set to `1`, minus and plus controls, and “Dodaj do koszyka”. Keep their normal visual treatment and press feedback. Presses leave the price and quantity unchanged, do not open a keyboard, and produce no cart update or confirmation.
- Keep the drawer body non-scrollable in this phase. At default text size, fit the full content and footer on the portrait phones used for acceptance. On shorter phones, shrink the image area first and use concise mock descriptions. Keep system text scaling enabled. Scroll support for more constrained layouts is deferred.

### Data and accessibility

- Use local JSON for the garage, product catalog and fitment, review counts, and mock contact. Use at least two vehicles with distinct recommendation sets, including compatible parts with review counts for the drawer demo. Use bundled imagery and local component state. Backend services, API endpoints, databases, authentication, and purchase integrations are out of scope.
- Use NativeWind and the existing Carbon tokens as the styling baseline. Follow the guide for readable wrapping, contrast, and 48 dp touch targets. Give interactive controls accessible names and roles, expose expanded and selected states where applicable, and respect system text scaling and reduced motion.

## Implementation checklist

1. **Apply the Carbon theme and build the Home scaffold.** Use the existing Expo Router and NativeWind setup. Lay out the Home sections in order and reserve space for the persistent bottom navigation.
   - **Acceptance** — The Home route uses the Carbon palette and typography. On a portrait phone, the header scrolls away, the bottom navigation stays visible, and the footer can scroll clear of it. The optional web preview stays at phone width.
2. **Add the local demo data.** Define the garage, catalog, vehicle fitment, five review counts per product, mock contact, and associated local images.
   - **Acceptance** — Inspect the JSON and trace two distinct, nonempty recommendation sets to their vehicles. Each referenced product and local image exists. Each product has a part number, PLN price, short description, and five counts with a positive review total.
3. **Build the garage picker and recommendations.** Connect the inline picker and carousel to the local fixtures. Wire the product-card action in task 7.
   - **Acceptance** — The default vehicle is marked in the picker. Switch to the other vehicle and back. The picker closes each time, Home stays near the garage, and the carousel shows the correct set from the first card. Card ratings and counts agree with the fixture. The add-vehicle row opens no flow.
4. **Build the popular categories accordion and search placeholder.** Add the five category rows and their read-only subcategories in the Home scroll flow.
   - **Acceptance** — All five categories start closed. Open two, close one, and verify that the other stays open and the content below reflows. The search placeholder gives no keyboard or results.
5. **Complete the Home benefits, marketing, footer, and phone action.** Add the photo-led banner, benefit content, placeholder links, and shared mock dialer action.
   - **Acceptance** — The banner animates on first entry and stays steady when revisited. Tap the promotion and footer links and verify that Home remains visible. Both phone buttons open the dialer with the same number on a device with dialer support.
6. **Build the three navigation placeholders and overlay behavior.** Wire the bottom navigation to the titled placeholders and establish common backdrop, dismissal, and focus behavior.
   - **Acceptance** — Each tab opens its placeholder from the specified edge. Only one overlay is visible and Home cannot be activated behind it. The close button, backdrop, and Android Back dismiss the placeholder and return focus to its opening button.
7. **Build and connect the product details drawer.** Open the drawer from a recommendation card and add its image, identity, static tab row, description, and dismissal gestures.
   - **Acceptance** — Open two different cards in turn and verify that the entrance begins at each card’s on-screen position and shows the matching product. **Opis** is selected on each open, and tapping either other label leaves the content unchanged. The drawer covers the bottom navigation. Close by button, swipe, backdrop, and Android Back, and verify that Home returns to the same scroll position and card.
8. **Add the review chart and fixed purchase footer.** Render the derived review summary and the visual purchase controls. Fit the complete drawer to the portrait acceptance layouts.
   - **Acceptance** — The average, total, and five bar percentages agree with the fixture. The bar labels are available to a screen reader. On a standard and a compact portrait phone at default text size, the drawer shows the full chart and footer above the safe area without scrolling. The minus, plus, and add-to-cart controls give press feedback without changing the displayed price or quantity or showing confirmation.
9. **Verify the complete flow and accessibility on iOS and Android.** Run the agreed device checks with the finished Home and overlays.
   - **Acceptance** — On both platforms, switch vehicles, open a compatible part, and return to the same Home position. Check overlay focus containment and restoration, the vehicle change announcement, category state, readable Home text at a larger system text setting, and reduced motion for transitions and review bars. Verify the non-scrolling drawer layout on compact portrait at default text size.
