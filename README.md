# ProBerry Fudge — Marketing Teaser Site

The launch teaser for **ProBerry Fudge** — a chocolate-coated protein fudge bar
(15g protein / 150 calories).

> **Satisfy the Hunger. Reward the Hustle.**

A self-contained static site. No build step, no dependencies — the site files
live at the repository root so it can be served directly by GitHub Pages.

## Structure

| File | Purpose |
|------|---------|
| `index.html` | Single-page teaser: hero, marquee, product, benefits, flavors, email capture, footer |
| `styles.css` | Brand styling — chocolate / raspberry / gold palette, responsive, reduced-motion aware |
| `script.js` | Scroll-reveal animations + client-side email validation |
| `assets/` | Product photo + teaser key art |
| `.github/workflows/deploy.yml` | Auto-deploys the site to GitHub Pages on every push to `main` |

## View locally

```bash
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploy to GitHub Pages

This repo ships a GitHub Actions workflow that publishes the site automatically.

**One-time setup:** in the repo go to **Settings → Pages → Build and deployment**
and set **Source: GitHub Actions**. After that, every push to `main` runs the
workflow and deploys. The live URL appears in the workflow run summary (and under
Settings → Pages), typically:

```
https://jimschellens.github.io/ProBerry-Fudge/
```

## Before going live

The email signup is **client-side only** right now (validates the address and
shows a success message; it does not persist the lead). Wire `script.js` up to
your email provider (Mailchimp, Klaviyo, ConvertKit, HubSpot, etc.).

Launch checklist:

- Wire the signup form to your ESP.
- Confirm nutrition claims — the `0g added sugar` / macro figures are placeholders
  from the teaser art; verify against the final formulation.
- Add real privacy / terms links in the footer.
- Set the production `og:image` URL for social sharing.
- Swap in final brand-approved photography.
