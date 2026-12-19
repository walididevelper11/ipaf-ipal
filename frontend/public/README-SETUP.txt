# IPAF ePAL — PWA/TWA starter files

Target website: https://ipaf-ipal-e2wd.vercel.app/
App name: IPAF ePAL
Default Android package name: com.maxyy.ipafepal
PWA start URL: /experience

## Where to copy these files

Copy the contents of this ZIP's `public` folder into your React/Vite frontend's `public` folder.
Expected paths:
- `frontend/public/manifest.json`
- `frontend/public/sw.js`
- `frontend/public/icons/icon-192.png`
- `frontend/public/icons/icon-512.png`
- `frontend/public/icons/icon-maskable-512.png`

If your app already has a manifest or service worker, do not overwrite it blindly. Merge the settings and keep only one service worker registration.

## Add to frontend/index.html

Inside `<head>` add:

```html
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#12345a" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-title" content="IPAF ePAL" />
<link rel="icon" type="image/png" href="/icons/icon-192.png" />
```

## Register the service worker

In `frontend/src/main.jsx`, after importing the CSS and before or after `createRoot(...).render(...)`, add:

```js
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
```

Do not add a second registration if the project already registers a service worker.

## Deploy and verify

After copying the files and code:
1. Build and deploy the frontend to the same Vercel domain.
2. Open `https://ipaf-ipal-e2wd.vercel.app/manifest.json` and confirm it returns JSON.
3. Open `https://ipaf-ipal-e2wd.vercel.app/sw.js` and confirm it returns JavaScript.
4. Test the site in Chrome on Android.

## TWA / APK next step

Install Bubblewrap on a computer with Node.js and Java/Android SDK configured:

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://ipaf-ipal-e2wd.vercel.app/manifest.json
bubblewrap build
```

During initialization, use the Android package name `com.maxyy.ipafepal` unless you want a different unique package name.

## Important: Digital Asset Links

A TWA needs a real SHA-256 signing-certificate fingerprint. The file
`public/.well-known/assetlinks.json.example` is only a template. Do NOT deploy it
with the placeholder value. After Bubblewrap creates/uses the signing key, obtain
the SHA-256 fingerprint and create the real file at:

`frontend/public/.well-known/assetlinks.json`

Use the exact package name and fingerprint from the signing key used for the APK.
The file must be publicly reachable at:

`https://ipaf-ipal-e2wd.vercel.app/.well-known/assetlinks.json`

## Icon note

The included icons are simple temporary IPAF ePAL text icons. Replace them with your approved app logo before publishing.
