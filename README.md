# Clinic Demo Website

A mobile-first static demo website template for local small businesses (clinics, schools, PGs, gyms, restaurants, etc.) in Bengaluru, India. No frameworks, no build step, no external JS libraries — just `index.html`, `style.css`, `script.js`, and `data.js`.

## How to use

1. Duplicate this folder for each client.
2. Edit only `data.js` — change the business name, phone, WhatsApp number, address, hours, services, reviews, FAQ answers, and map link.
3. Open `index.html` in a browser or serve it locally:
   ```bash
   python3 -m http.server 8768
   ```

## What's included

- **Mobile-first design** — looks right at 360px, scales up to desktop
- **Sticky bottom bar** — Call and WhatsApp buttons for in-person pitches
- **FAQ accordion** — native `<details>/<summary>`, no JavaScript needed
- **Google Maps embed** — live map from `data.js`
- **JSON-LD structured data** — `Dentist` schema with opening hours
- **Timezone-aware status** — shows "Open now" / "Closed now" in Asia/Kolkata time
- **One Google Font only** (DM Sans) with system fallback
- Total page weight under 1 MB

## Rules

- All business-specific content lives in `data.js`
- No invented reviews, prices, or claims — use placeholders like `[Add real review]`
- CSS/SVG shapes used instead of photos so nothing shows broken
- Footer credit: `Demo website by Molla Rahil Ajam | 9641100957`

## License

Free to use for local business demos.
