# EcoTech MENA — website redesign concept

A redesign concept for [ecotech-mena.com](https://ecotech-mena.com/). **This is not the official EcoTech MENA website.**

A single-page, bilingual (English / Arabic, with full RTL) site built with plain HTML, CSS and JavaScript, animated with [GSAP](https://gsap.com/) (loaded from a CDN). There is no build step.

## Sections

Hero · About · Approach (value chain) · Solutions (SAP, Odoo, EcoPro and more platforms) · GROW vs RISE with SAP · EcoPro pricing · ERP lifecycle · Data & AI · Industries · Services · Stats · Insights · FAQ · Offices · Contact

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup, with the English copy |
| `css/styles.css` | All styles |
| `js/main.js` | Interactions, animation, language switching, pricing toggle |
| `js/catalogue.js` | Service catalogue data used to build the approach, lifecycle, Data & AI and industry sections |
| `js/i18n.js` | Arabic translations, plus strings used only by JavaScript |
| `assets/favicon.svg` | Site icon |

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Add `?lang=ar` to the URL to see the Arabic version.

## Publish with GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: **main** / **(root)**.

## Notes

- EcoPro prices (SAR) were taken from ecopro.ecotech-mena.com in December 2026. Check them before sharing.
- The contact form does not send anything; it explains that this is a concept and points to EcoTech's email.
