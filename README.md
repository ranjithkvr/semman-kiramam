# Semman Kiramam — Mobile App

React Native (Expo) storefront for Semman Kiramam: cold-pressed groundnut and
coconut oils, plus cashew packs sourced through Indian farming communities. This repository
contains the mobile codebase and a bundled web homepage.

## Stack

- **Expo SDK 58** / React Native 0.88 / React 19, TypeScript (strict)
- **Expo Router** for file-based navigation (`src/app`)
- **react-native-svg** for the pack artwork and botanical illustrations
- **AsyncStorage** for cart persistence
- Google Fonts: Plus Jakarta Sans (display) and Barlow Condensed (editorial copy)

## Run

> Expo SDK 58 requires Node.js 22.13 or newer.

```bash
npm ci
npm start             # then press a / i, or scan the QR code in Expo Go
npm run web           # web homepage mirrors the HTML site; order uses the app screen
```

Other commands:

```bash
npm run typecheck                 # tsc --noEmit
npm run check:config              # verify all Expo environment identities
npm run export:web                # static web export with the HTML homepage
npm run prepare:pages             # GitHub Pages routes and 404 page
npx expo export --platform android # production bundle check
```

Installable Android builds can be created with `npm run build:dev`,
`npm run build:qa`, `npm run build:stage`, or `npm run build:production` after
linking the app to an EAS project. Internal profiles produce installable builds
for testers; production builds are intended for store distribution.

## Routes

| Route | Screen | Purpose |
| --- | --- | --- |
| `/` | `src/app/index.tsx` (native), `src/app/index.web.tsx` (web) | Native home or the existing HTML landing page |
| `/order` | `src/app/order.tsx` | Searchable catalog with category filters and cart summary |
| `/product?product=<id>` | `src/app/product.tsx` | Product details, pack variants, quantity, cart, payment and WhatsApp checkout on all platforms |

The product screen accepts a product id (for example `groundnut-oil` or
`cashew-w180-500g`) or a product name from the HTML catalog. Products that are
not yet available for online ordering remain visible and link to WhatsApp support.

## Structure

```
src/
  app/          Expo Router routes and root layout (fonts, cart provider, stack)
  components/   Reusable UI: artwork, cards, marquee, modals, toasts, form fields
  context/      CartProvider with persisted cart state
  data/         Catalog, FAQs, business details and the image registry
  theme/        Colors, fonts, spacing and shadows
  types/        Shared TypeScript models
  utils/        Rupee formatting and deep-link builders (WhatsApp / UPI / mail)
```

## Business configuration

Phone, WhatsApp number, UPI id, email and address live in
`src/data/business.ts`. Catalog items, pack variants, prices and MRP live in
`src/data/products.ts`.

## Order flow

1. Pick a pack variant and quantity, then add to cart or buy now.
2. The cart is stored on-device and survives app restarts.
3. Checkout collects name, phone and delivery address, then offers GPay (UPI
   intent) or WhatsApp Pay.
4. After payment confirmation, the app composes the full order message and
   opens WhatsApp for sending.

No payment is processed inside the app; the existing UPI/WhatsApp flow from the
website is preserved.

The web homepage can be synchronized from a companion website checkout beside
this repository (`index.html`, `styles.css`, `script.js`, and the required
images in `assets/`). If those source files are absent, the bundled homepage
is kept. Order links open the Expo `/order` catalog, and specific product links
open `/product`, so shopping uses the same screens as iOS and Android.

## Engineering and environments

- [Engineering guide](ENGINEERING.md) — project layout, local workflow, and
  quality gates.
- [Environment and release strategy](docs/environments.md) — environment
  setup, GitHub Pages deployment, and required repository protections.
