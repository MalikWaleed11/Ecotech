# Mohamed Morshed — profile site

A one-page personal profile site (English / Arabic, with full RTL) built with plain HTML, CSS and JavaScript. There is no build step.

## Sections

Hero · About · Services · Experience (with certifications and skills) · Contact

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup, with the English copy |
| `css/styles.css` | All styles |
| `js/main.js` | Language switching, scroll reveals, active nav link |
| `js/i18n.js` | Arabic translations |
| `assets/favicon.svg` | Site icon |

## Still to add from his LinkedIn profile

Every element with the `ph` class is a placeholder, shown as a dashed yellow box:

- Job title, photo (`assets/photo.jpg`, then replace the `.portrait` placeholder), short bio
- Location, years of experience, languages
- Experience entries (role, company, dates, one line each)
- Certifications and skills
- Email and WhatsApp links in the contact section

When everything is filled in, remove the `.draft-bar` element and the `noindex` meta tag in `index.html`.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Add `?lang=ar` to the URL to see the Arabic version.
