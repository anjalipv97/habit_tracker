# Build and release guide

## Local validation

From the project root:

```sh
npm install
npx expo install --check
npm test
npm run typecheck
npm run build:web
```

The web export is written to `dist/`. The [verification report](verification.md) records build and device-test results.

## Web preview and deployment

Run `npm run web` for development preview. A successful web export can be hosted over HTTPS with routing fallback to `index.html`. Local account and habit data are associated with the browser origin. Native reminders are unavailable on the web.

## Android and iOS

Start the app with `npx expo start` and use a compatible Expo Go client or development build. For a packaged Android preview, configure EAS for the appropriate Expo account and package identifier, then run:

```sh
npx eas-cli@latest build --platform android --profile preview
```

iOS packaging requires an appropriate Apple developer account and signing configuration. Store distribution requires compatible SDK versions, signing, store assets, privacy disclosures and platform review.

## Project information

- [Figma design reference](../design/README.md)
- [Verification report](verification.md)
- [Marketplace listing draft](marketplace-listing.md)
- [Privacy notice](privacy.md)
