# DUNMARK Creative Group website

A responsive, static business website built with HTML, CSS and JavaScript for GitHub Pages.

Brand palette: vivid red (#ED101C), charcoal (#17191D), near-black (#090A0C), white, and neon lime (#D7FF00) as a restrained highlight accent.

## Files

- `index.html` — page content and sections
- `styles.css` — responsive styling and DUNMARK red/charcoal/white brand palette
- `script.js` — mobile navigation, current year and enquiry form behaviour
- `config.js` — update email and WhatsApp details here
- `assets/` — logo and favicon SVG files

## Before publishing

1. Open `config.js`.
2. Replace `hello@dunmark.co.ke` with your real business email if different.
3. Add your WhatsApp number in international format without `+` or spaces. For Kenya, start with `254`.
4. Replace the sample portfolio panels in `index.html` with photos of your completed projects when ready.
5. Check all contact details before sharing the website.

The quote form currently opens the visitor's email application using a `mailto:` link. It does not save submissions to a database. A hosted form service or backend can be connected later if you want enquiries to arrive without relying on the visitor's email app.

## Publish with GitHub Pages

1. Sign in at https://github.com and create a new public repository, for example `dunmark-website`.
2. Extract this ZIP file on your computer.
3. Upload the contents of the `dunmark-website` folder to the repository root. `index.html` should be visible at the top level, not inside an extra nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. Your website address will look like `https://YOUR-USERNAME.github.io/dunmark-website/`.

If you later connect a custom domain, configure it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Notes

- Google Fonts are loaded online; the site has fallback fonts if they are unavailable.
- The site is static and does not require a build step.
- Keep file and folder names exactly as provided, including letter case.
