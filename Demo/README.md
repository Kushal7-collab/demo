# Demo Care Clinic — Rate List Website (Demo Template)

A plain HTML/CSS/JavaScript website showing a general OPD clinic's
**rate list, doctors, timings and patient information** in **English,
Marathi and Hindi**. Built as a demonstration to show real clinic owners.

> **This is demo/sample data.** The clinic name, address, phone number,
> doctor names, registration numbers and prices are all fictional.
> The site makes **no claim of government approval or legal compliance**.
> The yellow "DEMO - SAMPLE DATA ONLY" banner appears on screen and in
> print until the owner replaces the data (see below).

No backend, no framework, no build step. Open `index.html` directly in a
browser, or host the folder anywhere static.

## Files

| File | Purpose |
|---|---|
| `index.html` | The rate-list page |
| `poster.html` | Printable A4 wall poster with QR code |
| `data.js` | **All** clinic content — the only file a new clinic edits |
| `app.js` / `poster.js` | Page logic (language, search, printing) — normally untouched |
| `style.css` | Mobile-first styling + print styles |
| `vendor/qrcode.min.js` | QR code library (davidshimjs/qrcodejs, MIT), stored locally so the poster works offline |

## Setting up a real clinic — edit only `data.js`

Open `data.js` and replace the sample values:

1. **`siteUrl`** — the real live address of the site (used for the poster
   QR code). Example: `"https://yourclinic.github.io/"`.
2. **`mapsUrl`** — Google Maps link for the Directions button.
3. **`phoneDisplay`, `phoneTel`, `whatsappNumber`** — real clinic numbers
   (WhatsApp number: country code + number, no `+` or spaces). While
   **`demoMode: true`** is set, the Call/WhatsApp buttons do not dial —
   they show a "disabled in demo" message — and the number is plain text.
   Set `demoMode: false` once the real numbers are in.
4. **`clinicName`, `tagline`, `address`, `timings`** — provided in
   English, Marathi (`mr`) and Hindi (`hi`).
5. **`doctors`** — real names (3 languages), qualifications and
   registration numbers.
6. **`rates`** — every service with its price in ₹ and name in 3 languages.
   `category` must be one of `consultation`, `procedures`, `tests`.
7. **`ratesLastUpdated`** — set to `YYYY-MM-DD` whenever prices change;
   it is shown on the page and on the printed rate list.
8. **`i18n`** — all interface text in the 3 languages (buttons, headings,
   search placeholder, poster text, etc.).
9. **Patient information** — `rightsSample` and `billSample` are short
   sample texts labelled "Sample" (no legal claims). The clinic owner
   must replace them with their own wording before real use.
10. **Demo banner** — the banner text lives in `i18n.demoBanner` /
    `demoBannerSub` in `data.js`. Only remove/change it after *all*
    sample names, numbers and prices above have been replaced.

Save the file and reload the page — no build step, no server needed.

## Features

- **Language switch** (English / मराठी / हिन्दी) — every visible string
  changes; the choice is remembered on that device (`localStorage`) and
  can also be forced with `?lang=mr` or `?lang=hi` (the QR code uses this).
- **Header** with clinic name, address, timings, and Call / WhatsApp /
  Directions buttons. In demo mode Call/WhatsApp show a "disabled in
  demo" message instead of dialling, and the number is not a `tel:` link.
- **Searchable rate list** grouped by Consultation, Procedures and Tests,
  prices in ₹, with the "last updated" date. Search matches service
  names in all three languages.
- **Doctors** section: name, qualification, registration number.
- **Patient information**: patient rights and how to request a bill or
  records — short sample text labelled "Sample" until the owner
  supplies their own wording.
- **Print rate list** button — prints a clean A4 page in the selected
  language (everything except the rate list is hidden).
- **Print poster (A4)** button — opens `poster.html`; print it and put
  it on the clinic wall. Patients scan the QR code to open the rate
  list on their phone.

## Deploying to GitHub Pages (free)

1. Create a free account at [github.com](https://github.com).
2. Create a new repository, e.g. `demo-care-clinic`
   (Settings → "New repository"; keep it **Public** for free Pages hosting).
3. Upload **all files and the `vendor` folder**, keeping the same
   structure (`index.html` at the repository root). You can drag-and-drop
   in the GitHub web UI ("Add file → Upload files"), or use `git`:

   ```sh
   git init
   git add .
   git commit -m "Clinic rate list website"
   git branch -M main
   git remote add origin https://github.com/YOURNAME/demo-care-clinic.git
   git push -u origin main
   ```
4. In the repository, go to **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main`, folder: `/ (root)`
   - Click **Save**.
5. After a minute, the site is live at
   `https://YOURNAME.github.io/demo-care-clinic/`.
6. Put that address into `siteUrl` in `data.js`, commit/push again,
   then print the poster — its QR code now points at the live site.

To update prices later: edit `rates` (and `ratesLastUpdated`) in
`data.js`, upload/commit the change, and re-print the rate list if needed.

## Notes

- **Works offline / from disk:** pages load `data.js` with a plain
  `<script>` tag (no `fetch()`), so opening `index.html` directly
  (`file://`) works, and there are no CDN fonts or images to slow
  things down on poor connections.
- **Mobile first:** large text (18px), big tap targets, tested at
  360px width in all three languages.
- The vendor QR library `vendor/qrcode.min.js` is included locally
  under the MIT licence; if it ever fails to load, the poster still
  prints the website address as text under the QR box.
# demo-care-clinic
