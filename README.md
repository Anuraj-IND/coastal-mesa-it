# Coastal Mesa IT

Coastal Mesa IT (CMIT) is a static agency website built with Astro, TypeScript and CSS. It covers managed cybersecurity, Microsoft security, AI automation, AI governance, identity and data protection, security consulting, and web development.

The site includes a homepage, an About page, a Contact page, seven service categories and 38 individual service pages. Astro generates all 48 pages at build time.

## Run locally

Use Node.js 24 and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321) or the address printed by Astro. Local development requires no API keys or external accounts.

## Build and preview

```sh
npm run build
npm run preview
```

The build writes the static site to `dist/`. To deploy, publish the contents of that directory at the root of a static host. The preview server is for local checks.

## Edit the site

| File | Purpose |
| --- | --- |
| `src/services.ts` | Service names, slugs, descriptions, icons, scope and examples |
| `src/Layout.astro` | Shared navigation, mega menu and footer |
| `src/Banners.astro` | Seven linked homepage banners, two-second rotation, swipe controls and reduced-motion support |
| `src/pages/` | Homepage, About and Contact pages |
| `src/pages/services/` | Templates for category and individual service pages |
| `src/site.ts` | Desktop and mobile navigation behavior |
| `src/style.css` | Shared typography, colors and responsive layout |
| `public/` | Static illustrations |

When adding a service, keep its name and offering details in the same position within the category lists in `src/services.ts`. Keep existing slugs stable so bookmarked links continue to work. If you rename a featured service slug, update its reference in `src/Banners.astro` too.

## Before publishing

The Contact page prepares an email draft and copies it to the visitor’s clipboard. It does not send or store enquiries. Connect a monitored inbox or form handler before accepting enquiries, and review service descriptions and availability with the team.

After content changes, run the build and check the desktop mega menu, mobile navigation, banner links and service selection on the Contact page.
