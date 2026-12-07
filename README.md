# EcoTech — website

A short, bilingual (English / Arabic, with full RTL) one-page site for EcoTech, built with plain HTML, CSS and JavaScript. There is no build step and no external script library.

## Sections

Hero · Solutions (SAP, Odoo, EcoPro) · Services · About us · Offices · Contact

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup, with the English copy |
| `css/styles.css` | All styles |
| `js/main.js` | Language switching, mobile menu, scroll reveals, contact form |
| `js/i18n.js` | Arabic translations, plus English strings used only by JavaScript |
| `assets/` | EcoTech logo and mark, product images, partner badges, team photo, flags |

The logo, product images, partner badges, team photo and flags come from ecotech-mena.com, used at EcoTech's request.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Add `?lang=ar` to the URL to see the Arabic version.

## Before launch

- Remove `<meta name="robots" content="noindex, nofollow" />` from `index.html` so search engines can list the site.
- Confirm the office details. ecotech-mena.com shows different Egypt and Kuwait addresses, phone numbers and emails on its English and Arabic pages; this site uses the English page's details.
- The contact form opens the visitor's email app addressed to `info@ecotech-mena.com` (set in `js/main.js`). Confirm that address, or connect a form service so messages are sent directly.
