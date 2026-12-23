# Mohamed Morshed — profile site

A one-page personal profile site for Mohamed Morshed, Founder & CEO of EcoTech. It is in English and Arabic (with full RTL) and built with plain HTML, CSS and JavaScript. There is no build step.

All content comes from his LinkedIn profile: headline, About summary, experience, education, certifications and top skills.

## Sections

Hero (with key numbers) · About · Services (with a link to the service catalogue, plus SAP, Microsoft Dynamics, Odoo and EcoPro) · Value chain (the slide from his company profile: five stages, the platforms by company size, and change management underneath) · Experience (with education, certifications and skills) · Contact

`catalogue.html` is his interactive EcoTech service catalogue: six stages, every service and product, governance and industries, with a detail panel for each item. `catalogue.html#process` opens a stage directly (also `#discovery`, `#mdm`, `#platforms`, `#ai`, `#change`). It is in English only.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Profile page markup, with the English copy |
| `catalogue.html` | Interactive service catalogue (self-contained: its own styles and script) |
| `css/styles.css` | All styles |
| `js/main.js` | Language switching, scroll reveals, active nav link |
| `js/i18n.js` | Arabic translations (one key per `data-i18n*` attribute in the page) |
| `assets/photo.webp` | His profile photo, cropped round |
| `assets/favicon.svg` | Site icon |
| `assets/logos/` | EcoTech and partner logos used in the catalogue and the value chain |

## Before launch

- Replace `assets/photo.webp` with a higher-resolution photo. The current one is cropped from a LinkedIn screenshot.
- Optional: add email or WhatsApp buttons next to the LinkedIn button in the contact section.
- Remove the `noindex` meta tag in `index.html` and `catalogue.html` so search engines can list the site.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Add `?lang=ar` to the URL to see the Arabic version.
