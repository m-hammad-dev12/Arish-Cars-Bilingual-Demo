# Verification record

Checked on 7 December 2026.

## Automated checks

`npm test` passes **20 tests** across the inventory and enquiry modules:

- Combined brand, body, budget, year and transmission filters without mutating source data.
- Arabic brand search and stock-reference search.
- Ascending/descending prices, price-on-request handling and year sorting.
- Invalid budget ranges and no-match results.
- Required selling, shipping and contact fields.
- Phone formatting, model-year limits, whole-number mileage and optional OMR amounts.
- Arabic and Persian numeric inputs.
- Prepared message contents and bilingual enquiry-copy coverage.
- Oman-local viewing dates, midnight rollover, impossible dates and past times.

The production build succeeds with `npm run build`.

## Browser checks

Chrome was used to review the running Vite site. A temporary, development-only iframe harness exercised page layouts at **360, 390, 768, 1024 and 1440 CSS pixels** in both English and Arabic. This harness is excluded from the delivered source and build.

The homepage, inventory, vehicle details, saved cars, selling, import/export, about, contact and credits pages were measured at these sizes. No horizontal page overflow or clipped in-flow content was detected. Representative desktop, mobile and Arabic layouts were also visually inspected. This is responsive browser testing, not a claim of testing on physical phones.

Interaction checks covered:

- Homepage quick search carrying the selected brand and budget into inventory.
- Search empty state, clear filters and numeric price ordering.
- Language switching preserving the current route, filters, saved cars and entered form text.
- Saved cars and language surviving a reload.
- Thumbnail selection, lightbox navigation, keyboard focus wrapping, Escape dismissal and focus restoration.
- Mirrored Arabic mobile menu and filter drawers, including backdrop and Escape closing.
- Mobile filtering with the correct result count.
- Required-field errors and focus placement in contact, selling, shipping and viewing forms.
- English/Arabic error text and vehicle-specific WhatsApp link contents.
- Correct `tel:+96893588130` call targets.

No enquiry was sent to the dealership during verification.

## Assets and content

- Eight sample listings, six marked as featured, with two model-matched illustrative photographs per vehicle.
- All eighteen local WebP assets decode successfully and all referenced paths resolve.
- Image credit IDs resolve to the included attribution records.
- Business details follow the supplied brief; the map is a labelled business search rather than an unconfirmed pin.

## Scope

WhatsApp delivery, dealership responses, real stock, actual pricing, viewing availability and shipping arrangements are outside this frontend demo. The site prepares a message for the visitor to review and send in WhatsApp. Only language and saved vehicle IDs persist locally; enquiry form contents do not.
