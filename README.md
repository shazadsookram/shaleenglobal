# Shaleen Global website

Static website for Shaleen Global. This update preserves the original service categories, logo, WhatsApp contact, and the [live 30-minute Cal.com booking page](https://cal.com/shaleenglobal/30min). It also adds the forms and filing service, recruitment and training wording, Georgetown address, and Facebook handle supplied in the business flyer.

## Booking and contact

The **View available times on Cal.com** button opens the live schedule in a new tab. Cal.com shows available slots in the visitor's local time zone. The site retains the existing GYD 15,000 consultation fee, Guyana business hours, and pending-until-payment process. WhatsApp contact and payment proof are separate actions.

This site has no booking form, server, database, analytics, or tracking code. It does not store appointment details. Cal.com receives information visitors enter when they open and use its booking page. WhatsApp receives messages and attachments visitors choose to send. The site advises visitors to hide unrelated account details in payment screenshots.

## Editing

- `index.html` contains the page copy, nine service cards, price, hours, WhatsApp links, payment instructions, address, email, Facebook handle, and Cal.com URL. Review those details whenever they change.
- `styles.css` contains the design and responsive layout.
- `app.js` only enhances the mobile menu, email copy button, and copyright year. The services and booking link remain usable without JavaScript.
- `assets/` contains optimized versions of the circular brand logo and favicon.
- `_headers` supplies security headers when deployed on Cloudflare Pages. The HTML also has a CSP meta tag for hosts that cannot set response headers.

Never put passwords, API keys, private documents, customer data, or payment records in this public repository.

## Preview

Open `index.html` in a browser or serve this directory with any static web server. Check desktop and mobile widths, expand each service, and confirm the Cal.com and WhatsApp links before publishing. The Cal.com schedule can change independently of this website.

## Hosting from GitHub

Use this GitHub repository as the source for a static host that permits a business website, such as Cloudflare Pages. In Cloudflare Pages, connect the repository, use `exit 0` as the build command, and serve the repository root (`.`) as the output directory so `_headers` is deployed alongside `index.html`. Configure a custom domain and HTTPS in the hosting dashboard if desired. Review the deployed response headers and links after migration.

GitHub Pages' [published limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) exclude use as free hosting for an online business. The current GitHub Pages URL may remain available during migration, but `_headers` applies only on Cloudflare Pages; the CSP meta tag provides a narrower interim policy on GitHub Pages.

Security headers and a static site reduce attack surface; they cannot guarantee a site will never be compromised. Keep the GitHub account protected with two-factor authentication and review repository changes before deployment.
