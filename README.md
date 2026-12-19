# staldtjek
A full-stack application that is used by farms to keep track of their areas with animals

## Appwrite schema

The database schema (TablesDB databases, tables, columns and permissions) and the storage buckets are defined in `appwrite.config.json`. Deploy them to your Appwrite instance with:

```sh
pnpm appwrite login --endpoint http://localhost:1234/v1
pnpm appwrite push tables
pnpm appwrite push buckets
```

## Appwrite Site

The web app is deployed as the `staldtjek` Appwrite Site, defined under `sites` in `appwrite.config.json`. Appwrite uploads `app/`, runs `npm install` and `npm run build` on the `node-22` runtime, and serves `dist/` statically with `index.html` as the SPA fallback. Deploy a new version with:

```sh
pnpm appwrite push sites --site-id staldtjek
```

The build reads `VITE_APPWRITE_ENDPOINT` and `VITE_APPWRITE_PROJECT_ID` from the site's variables (Console → **Sites** → staldtjek → **Settings** → **Environment variables**), not from `.env`. On the local instance the site is served at `http://<generated-id>.sites.localhost:1234`; the CLI's preview link omits the port and uses `https`.

## Installing on a phone (PWA)

The web app is a Progressive Web App: a web app manifest and service worker (via `vite-plugin-pwa`) let it be installed to a phone's home screen, where it opens full-screen like an app. The service worker caches the app itself, so it opens without a connection, but data and saving a check always need one.

- **Android (Chrome):** open the site and choose **Installér app** in the avatar menu, or **Installér app** / **Føj til startskærm** in Chrome's menu.
- **iPhone/iPad (Safari):** tap Share → **Føj til hjemmeskærm**. The avatar menu's **Installér app** shows these steps.

Installing, the camera button, GPS and the service worker all need the site served over **HTTPS** (`localhost` is the only exception). Opening the site from a phone at `http://<LAN-IP>` will not work.

When a new version is deployed, an open app shows a "Ny version af Staldtjek er klar" toast and reloads only when the user taps **Opdatér**, so a check in progress is never lost.

The icons in `app/public/` are generated from `app/public/icon.svg`. After changing it, run:

```sh
pnpm --filter @staldtjek/app generate-pwa-assets
```

## Admin users

Only admins can create, edit and delete areas. Every signed-in user can see them. To make a user an admin, open the Appwrite Console → **Auth** → select the user → **Labels** and add the label `admin`. The `areas` table grants write access to `label:admin`, so Appwrite enforces this server-side.

## Checks & audit log

Every signed-in user can check an area from **Dagens tjek**. A check records the area's status (`good`, `attention` or `concern`), optional notes, up to 4 photos, the user's GPS position and who made it. A check counts for a specific day, which defaults to today and can be set to an earlier day.

Checks are stored in the `checks` table, and photos in the `checks` storage bucket. The table grants `create` and `read` to users, but no `update` or `delete`, so a saved check can never be changed. Checking an area again adds a new row, and an area's status for a day is its latest check that day. The rows therefore double as the audit log: the area's history page (`/farm/:areaId`) and **Seneste aktivitet** on the dashboard show who checked what and when.

The checking user's id and name are written by the client, like `createdById`/`createdByName` on areas. A tamper-proof log would need a server-side Appwrite Function.
