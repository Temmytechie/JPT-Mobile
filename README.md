# JPT Mobile

A mobile-first Expo app for browsing JPT's digital services. The catalog is
organized into:

- **SMS & numbers** — receive SMS and rent phone numbers
- **eSIM & mobile data** — browse plans and manage eSIM profiles
- **Social media services** — grouped by platform
- **Marketplace extras** — proxies and other digital add-ons

## Run locally

Requires Node.js and npm.

```sh
npm install
npm start
```

Use the Expo Go app to scan the development QR code, or run `npm run android`,
`npm run ios`, or `npm run web` for a platform-specific preview.

## Deploy on Vercel

Import this repository from GitHub with the project root set to the repository
root. `vercel.json` configures the Expo web export and `dist` output directory;
deployments from `main` will be published automatically.

## Current MVP scope

The app includes the responsive navigation shell, searchable and filterable
service catalog, dashboard, order empty state, wallet, and account screens.
These screens use honest guest states: authentication, live service inventory
and pricing, order placement/history, and payments are not connected to the JPT
backend yet. No live balance or order data is fabricated.

## Checks

```sh
npm run lint
npm run typecheck
```

The existing `LICENSE` file is the Expo starter's MIT license; review project
licensing before publishing.
