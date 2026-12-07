# Semman Kiramam — Mobile App

React Native (Expo) port of the Semman Kiramam storefront: cold-pressed oils and
TRV cashew packs from Panruti, Tamil Nadu. The original website remains at the
repository root; this folder is the mobile codebase.

## Stack

- **Expo SDK 58** / React Native 0.88 / React 19, TypeScript (strict)
- **Expo Router** for file-based navigation (`src/app`)
- **react-native-svg** for the pack artwork and botanical illustrations
- **AsyncStorage** for cart persistence
- Google Fonts: Plus Jakarta Sans (display) and Barlow Condensed (editorial copy)

## Run

> Expo SDK 58 requires Node.js 22.13 or newer.

```bash
npm install
npm start             # then press a / i, or scan the QR code in Expo Go
npm run web           # web homepage mirrors the HTML site; order uses the app screen
```

Other commands:

```bash
npm run typecheck                 # tsc --noEmit
npm run export:web                # static web export with the HTML homepage
npx expo export --platform android # production bundle check
```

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

The web homepage is synchronized from the repository-root `index.html`,
`styles.css`, `script.js`, and its image assets before `npm start`, `npm run
web`, or `npm run export:web`. Order links open the Expo `/order` catalog, and
specific product links open `/product`, so shopping uses the same screens as
iOS and Android.
