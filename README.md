# Arish Cars — bilingual showroom demo

A complete frontend demonstration for **Arish Cars / شركة أريش للسيارات**, using React, Vite and JavaScript. The site supports English and Arabic, including right-to-left navigation, forms and galleries.

The business details come from the supplied brief. The vehicle listings, mileage, specifications and prices are illustrative; they are not confirmed Arish Cars inventory. The interface labels this clearly.

## Run locally

Use **Node.js 24** with npm. The installed Vite 7 package declares support for Node `^20.19.0 || >=22.12.0`; do not use older Node releases. See [Vite 7 compatibility](https://v7.vite.dev/guide/migration#node-js-support).

Open a terminal in the folder containing `package.json`:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Stop the server with `Ctrl+C`.

To produce and review the deployment files:

```bash
npm run build
npm run preview
```

Run the included filtering, validation, date/time and message tests with `npm test`. See [TESTING.md](TESTING.md) for the checks completed on this demo.

`npm run build` writes the production site to `dist/`. `npm run preview` serves that build for local checking; it is not a production hosting server. Do not open `index.html` by double-clicking it: the app uses JavaScript modules and should be served over HTTP.

Commit `package-lock.json` with source changes. On a clean automated build, `npm ci` installs the locked dependency versions.

## Included experience

- Homepage with a vehicle hero, quick search, six featured examples, services and contact actions.
- Inventory with search, brand, body, price, year and transmission filters; price/year sorting; result count; mobile filter drawer; and a no-results state.
- Vehicle detail pages with local photographs, thumbnails, keyboard-operated lightbox, specifications, related vehicles and viewing requests.
- Locally saved vehicles and a saved-cars page.
- Sell Your Car, Import & Export, About Us and Contact pages.
- Fully translated navigation, form labels, validation, notices and WhatsApp templates.
- Correct supplied phone/WhatsApp/Instagram links and a labelled business search on Google Maps.
- Image credits, responsive styles, keyboard focus, modal focus management and reduced-motion support.

## Routes and deployment

The project uses React Router's **HashRouter**. A route such as `#/cars/toyota-corolla` stays within the same static `index.html`, so a host does not need to rewrite page routes.

| Hash route | Page |
| --- | --- |
| `#/` | Home |
| `#/cars` | Vehicle inventory |
| `#/cars/:id` | Vehicle details |
| `#/saved` | Saved vehicles |
| `#/sell` | Sell Your Car |
| `#/import-export` | Import, export and shipping enquiries |
| `#/about` | About Arish Cars |
| `#/contact` | Contact and general enquiry |
| `#/credits` | Photograph credits |

Filters live in the hash-route query string, for example `#/cars?brand=Toyota&max=10000`. Changing language preserves the current route and filters.

For Netlify, Vercel and GitHub Pages, see [DEPLOYMENT.md](DEPLOYMENT.md). The output directory is `dist`; no API server, environment secrets or database are required.

## Project guide

| File or folder | What to edit |
| --- | --- |
| `src/config/business.js` | Business names, location, phone, WhatsApp, opening hours, Instagram and map-search URL |
| `src/data/vehicles.js` | Sample vehicles, gallery image references, hero image and image-credit metadata |
| `src/i18n/translations.js` | Shared English/Arabic labels, demo notices and footer text |
| `src/lib/enquiries.js` | Sell, shipping and contact copy; field validation; prepared WhatsApp messages |
| `src/lib/vehicleFilters.js` | Inventory filter/sort logic, vehicle labels and vehicle enquiry template |
| `src/lib/whatsapp.js` | WhatsApp URL encoding and the general enquiry message |
| `src/context/AppContext.jsx` | Language state, document direction, saved vehicles and formatting |
| `src/components/` | Shared layout, modals, cards and enquiry form |
| `src/pages/` | Page-specific layouts and bilingual page content; viewing request in `VehicleDetail.jsx` |
| `src/styles.css` | Main theme, typography, header, homepage, footer and responsive layout |
| `src/styles/vehicles.css` | Inventory, cards, detail pages and galleries |
| `src/styles/enquiries.css` | Selling, shipping and contact pages |
| `public/images/` | Optimised, local vehicle photographs |
| `public/favicon.svg` | Typographic demonstration favicon |
| `IMAGE_CREDITS.md` | Photograph authors, sources, licences and image processing notes |
| `index.html` | Initial document metadata and app mount point |
| `vite.config.js` | Build settings and asset base path |

The wordmark is a typographic demo treatment, not an official logo provided by the business.

### Update business information

Edit the relevant fields in `src/config/business.js`. Keep English and Arabic values together for `name`, `location` and `hours`. Keep `phone`, `phoneDisplay`, `whatsappNumber` and `whatsappUrl` consistent if the contact number changes.

The current public location is **Muscat, Oman**. The map link performs a business search; it is not a confirmed showroom pin. Once the owner supplies the exact location, update the map URL and contact copy together. Add a map embed only when the correct pin is confirmed. Do not add a guessed address, email or social account.

### Replace sample vehicles

Edit `src/data/vehicles.js`. Each vehicle has a stable `id`, `stockId`, `brand`, `model`, `year`, `mileage`, `transmission`, `fuel`, `bodyType`, `price`, `color`, `engine`, `seats`, `featured`, `description` and `images`.

- Keep `id` unique and stable; routes and saved-vehicle IDs depend on it.
- Store `price` as a number in OMR, or `null` for “Price on Request.” Store mileage as a number of kilometres.
- Use the existing machine values for filter fields, such as `automatic`, `petrol`, `sedan` and `suv`; translate their display labels in the shared content.
- Keep both `en` and `ar` values for descriptions, colours and image alt text.
- Give every vehicle at least one suitable image and provide consistent images for its gallery.
- Set `featured: true` on the vehicles to appear on the homepage; the homepage shows up to six.

Add photos to `public/images/`, then reference them through the data file's existing asset-path helper so they work under subfolder deployments. Use owner-provided photographs with permission, or correctly licensed alternatives. Update the credits when assets change.

Replacing data alone does not remove the demo notices. Before presenting the site as a live showroom, obtain the business's approved stock, descriptions, specifications and prices, then deliberately update the demo wording throughout the relevant shared/page content. The `business.demo` value is descriptive configuration, not a switch that automatically verifies inventory or removes all notices.

### Translate or edit copy

Content uses matching `en`/`ar` structures. Shared strings are in `src/i18n/translations.js`; enquiry content is in `src/lib/enquiries.js`; page-specific content is beside its page. Edit both languages whenever a business statement or label changes.

`AppContext` updates `<html lang>` and `dir`. CSS uses logical alignment where needed. Phone numbers, stock references and mixed Latin vehicle names remain readable inside their appropriate text direction. English Inter and Arabic Tajawal are supplied through the `@fontsource/inter` and `@fontsource/tajawal` dependencies and bundled locally during the build. No Google Fonts network call is needed for visitors. Lucide supplies the consistent icon set.

## Enquiries, storage and limits

Contact, vehicle, viewing, selling and shipping actions prepare a message for **+968 9358 8130**. WhatsApp opens for the visitor to review and send it. The website does **not** automatically send messages, reserve vehicles, confirm viewings, produce valuations or approve shipping arrangements. Form submissions keep a fallback WhatsApp link available if a new tab does not open.

Language and saved vehicles are stored only in the current browser's local storage (`arish-language` and `arish-saved-cars`). They are not accounts and do not sync across devices. Clearing browser data clears these preferences. If browser storage is unavailable, the current session still works.

Form values are held in page state, not saved to local storage or a database. They are cleared when the page is left or reloaded. No backend, authentication, admin system, payment flow or analytics is included. External call, WhatsApp, Instagram and map actions require the corresponding device capability or internet service.

Shipping prices, timing, documentation and transit-plate requirements must be confirmed directly with the business. No Friday/Saturday opening hours are assumed.

## Checking your changes

After editing, run `npm run build` and inspect the production preview. Check both languages at 360, 390, 768, 1024 and 1440 pixels, including navigation, filtering, sorting, saved cars, detail links, thumbnails, lightbox/Escape behavior, form validation, correct WhatsApp message contents and phone links. Confirm there are no missing images or horizontal scrollbars. A successful build verifies compilation; visual and interaction checks remain necessary after content/layout changes.

Photograph licence details are in [IMAGE_CREDITS.md](IMAGE_CREDITS.md). Fonts and code dependencies retain their own upstream licences in the installed packages.
