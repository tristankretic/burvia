# BURVIA Motorworks

A self-contained, bilingual static website. Open `index.html` in a browser. There is no framework, build command, npm installation or application server.

## What is included

- Nine English pages and matching pages in `sl/`.
- Shared design in `css/site.css`.
- Small navigation, reveal and form enhancements in `js/site.js`.
- Public form configuration in `js/config.js`.
- Local, open-license fonts in `assets/fonts/`, with their licenses.
- User-supplied technical car illustration, with a PNG fallback and five responsive WebP sizes. Original PNG preserved in `assets-incoming/`.
- English and Slovenian social images, favicon, sitemap and robots file.
- Research notes in `docs/inspiration.md` and asset inventory in `assets-incoming/ASSETS.md`.

All visible content and navigation exist in the HTML. With JavaScript disabled, the navigation stays visible and the content stays readable. Forms remain disabled with an explanation.

## Edit the site

Open an HTML file in a text editor. Edit the corresponding file in `sl/` when changing the translation. The header and footer are deliberately repeated in each page so the site works directly from disk and without JavaScript. Apply shared navigation changes to all 18 files.

The CSS variables at the start of `css/site.css` control the palette. Page and asset links are relative, including the language switcher, so the website also works under a GitHub Pages project subfolder.

The header uses the live-text BURVIA / MOTORWORKS lockup from the latest brief. The supplied PNGs are preserved unchanged as references. Replace the `.brand-word` / `.brand-sub` markup with an approved SVG when available. The empty `.brand-symbol-slot` is reserved for an approved symbol; no symbol has been invented.

## Connect the forms

1. Finish the privacy notice and operator details before collecting personal data.
2. Create your form at Formspree or another provider that accepts an ordinary form POST and supports browser requests.
3. Paste its HTTPS endpoint into `waitlistAction` or `contactAction` at the top of `js/config.js`.
4. Upload the changed file and send a test enquiry. Verify receipt with the provider.

For Netlify Forms, enable form detection for the project, deploy the HTML forms, then set the relevant action to `"/"`. The HTML includes named forms, hidden form-name fields and honeypots. Each language has its own form name. Netlify Forms requires a Netlify-hosted deployment; it will not work from a local file or another hosting service.

The JavaScript posts URL-encoded fields and requests JSON responses. A custom API must support that request, return a successful HTTP status only after accepting the submission, and allow the website origin through CORS if it is on another domain. Never put secrets in config.js. Empty endpoints show an explicit “Form not connected yet” message and send nothing.

## Domain and social metadata

The portable source deliberately uses `https://example.com` as requested. Before publishing to your final address, replace it in every HTML file, `sitemap.xml` and `robots.txt`.

For GitHub Pages project hosting, use the complete base URL, for example `https://YOUR-USER.github.io/YOUR-REPOSITORY`. Do not change the relative navigation paths. The optional Sites deployment copy in `dist/` uses its assigned hosting origin; the portable source retains the requested placeholder.

## Publish with GitHub Pages

1. Create a public GitHub repository for the website.
2. Upload the website files so `index.html`, `css/`, `js/`, `assets/` and `sl/` are at the repository root. Include `.nojekyll`.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the branch you uploaded to and the **/(root)** folder, then save.
6. Wait for GitHub to show the site URL. Replace the example.com metadata with that URL and upload the changes.

No Actions workflow or build command is needed. See [GitHub's publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Publish with Netlify Drop

1. Extract the delivered ZIP.
2. Open [Netlify Drop](https://app.netlify.com/drop) and sign in to keep control of the site.
3. Drag the extracted folder containing `index.html` onto the drop area.
4. Open the assigned address. Update metadata, legal information and form configuration, then drop the updated folder again.

This is a manual static deploy; no build command is required. See [Netlify's deployment guide](https://docs.netlify.com/deploy/create-deploys/).

## Publish with Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Choose the Pages option to create an application using **Direct Upload**.
3. Name the project and upload the extracted website folder or ZIP, with `index.html` at its root.
4. Deploy and open the assigned `pages.dev` address.
5. Update the example.com metadata and upload a new deployment.

Cloudflare also promotes Workers Static Assets for new static projects; Pages Direct Upload remains the requested no-build option where offered. Follow [Cloudflare's Direct Upload guide](https://developers.cloudflare.com/pages/get-started/direct-upload/) for current dashboard labels.

## Add a custom domain later

Buy or use an existing domain, then add it in the chosen hosting provider's domain settings. Copy the exact DNS records the provider gives you into your domain's DNS panel. Wait for verification and HTTPS to become active. Replace the old base URL in the metadata, sitemap and robots file and redeploy. Domain registration is separate from free hosting, and provider free tiers have limits.

## Remaining owner inputs

- Approved SVG logo and, if desired, a symbol.
- Approved photographs (none are required for the current illustrated layout).
- Registered company name, address, registration number, VAT status and contact email.
- Reviewed privacy/legal notices, processor details and retention periods.
- Form endpoints, official social links and the final domain.

All vehicle images are labelled concepts. The supplied car drawing replaces the previous inline SVG car illustrations. No prices, specifications, approvals, customers or delivery dates are claimed. “Crafted in Ajdovščina” is explicitly presented as an intention.

## Verification

18 pages were checked for local links, fragment links, one H1, language metadata and external scripts. All passed. Browser checks covered every page at 360px, representative layouts at 1440px and the home page at 2560px; no horizontal overflow was found. Language navigation and the disconnected Slovenian contact-form message were exercised. Text palette pairs meet 4.5:1 contrast, including the corrected input placeholder colour.

The CSS includes reduced-motion rules and a JavaScript-free navigation fallback. An independent full WCAG audit and Lighthouse scores have not been obtained; 95+ remains a target, not a reported result. Real endpoint delivery cannot be verified until an endpoint is supplied.
