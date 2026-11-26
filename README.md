# Clinic Demo Website

A polished, mobile-first static demo website for a fictional dental clinic. No frameworks, no build step, no external JavaScript libraries — just `index.html`, `style.css`, `script.js`, `data.js` and the bundled images in `assets/`.

The sample business, clinician, services, hours, contact details and map area are **fictional demo content**. Replace them with verified information before launch.

## How to use

1. Duplicate this folder for each client.
2. Edit `data.js` — replace the sample business name, phone, address, hours, services, clinician profile, FAQ answers and map link with verified details.
3. Replace the illustrative stock photographs in `assets/` with verified clinic photographs and update their alt text in `script.js`.
4. Open `index.html` in a browser or serve it locally:
   ```bash
   python3 -m http.server 8768
   ```

## What's included

- **Premium responsive design** — warm ivory surfaces, deep navy authority colour, restrained gold accents, Fraunces display type and DM Sans body type
- **Accessible navigation** — semantic header, keyboard-friendly mobile menu, current-section indication and a skip link
- **Appointment request flow** — validates input and prepares a copyable request; it never claims a booking is confirmed
- **Complete page structure** — hero, approach, treatments, care team, about, booking, timings, reviews, FAQ, urgent care, location and a multi-column footer
- **Sticky mobile action bar** — Call and Contact actions; hidden on larger screens
- **Native FAQ accordion** — `<details>` / `<summary>` with enhanced focus and reduced-motion support
- **Conditional Google Maps embed** — driven by `business.mapQuery`
- **Structured data disabled for the demo** — enable it in `script.js` only after the sample identity is replaced with verified business details
- **Timezone-aware status** — uses `business.timezone` from `data.js` to show live open/closed states
- **Honest empty states** — unverified testimonials and unavailable details are never presented as real

## Rules

- All business-specific content lives in `data.js`
- Treat every value as fictional until it has been verified
- Do not invent real reviews, credentials, prices, claims, addresses or contact details
- Every visible action must lead somewhere meaningful; no fake booking confirmations
- Replace the bundled stock images before launch

## License

Free to use for local business demos.
