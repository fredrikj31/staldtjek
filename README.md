# staldtjek
A full-stack application that is used by farms to keep track of their areas with animals

## Appwrite configuration

The project can be pushed to two Appwrite instances, each with its own root config:

| Config | Target |
| --- | --- |
| `appwrite.config.json` | The local instance at `http://localhost:1234/v1`. The CLI uses this one by default. |
| `appwrite.cloud.config.json` | The `staldtjek` Appwrite Cloud project at `https://fra.cloud.appwrite.io/v1`. |

A root config holds only what differs per instance: the project and organization ID, the endpoint and `settings` (services and auth). Both pull in the same resource files through `includes`, so the schema and the site are defined once:

| File | Contents |
| --- | --- |
| `appwrite-resources/tablesDB.json` | The `staldtjek` TablesDB database |
| `appwrite-resources/tables.json` | The tables, their columns, indexes and permissions |
| `appwrite-resources/buckets.json` | The storage buckets |
| `appwrite-resources/sites.json` | The `staldtjek` Site |

The CLI resolves a site's `path` relative to the file that defines it, so `appwrite-resources/sites.json` points at the app with `../app`.

The Cloud config enables only email/password sign-in, the only method the app uses. The local config leaves every method on.

The CLI refuses to push when a config's `endpoint` does not match the endpoint you are signed in to. Switch between signed-in instances with `pnpm appwrite login --switch --endpoint <endpoint>`.

## Appwrite schema

The database schema (TablesDB databases, tables, columns and permissions) and the storage buckets are defined in the shared resource files. Deploy them to the local instance with:

```sh
pnpm appwrite login --endpoint http://localhost:1234/v1
pnpm appwrite push tables
pnpm appwrite push buckets
```

To deploy them to Appwrite Cloud, see [Deploying to Appwrite Cloud](#deploying-to-appwrite-cloud).

`push tables` only adds and updates. With `--prune` it also deletes databases, tables and columns that are missing from the config, and recreates columns whose type changed, which deletes their data.

## Appwrite Site

The web app is deployed as the `staldtjek` Appwrite Site, defined in `appwrite-resources/sites.json`. Appwrite uploads `app/`, runs `npm install` and `npm run build` on the `node-22` runtime, and serves `dist/` statically with `index.html` as the SPA fallback. Deploy a new version with:

```sh
pnpm appwrite push sites --site-id staldtjek
```

The build reads `VITE_APPWRITE_ENDPOINT` and `VITE_APPWRITE_PROJECT_ID` from the site's variables (Console → **Sites** → staldtjek → **Settings** → **Environment variables**), not from `.env`. On the local instance the site is served at `http://<generated-id>.sites.localhost:1234`; the CLI's preview link omits the port and uses `https`.

## Deploying to Appwrite Cloud

The app runs in the `staldtjek` project on Appwrite Cloud (region `fra`), configured by `appwrite.cloud.config.json`. Every command below passes `--config-file appwrite.cloud.config.json`. Without it, the CLI uses `appwrite.config.json` and targets the local instance.

### First deploy

1. Sign in to Appwrite Cloud. If the CLI is signed in to the local instance, switch with `pnpm appwrite login --switch --endpoint https://cloud.appwrite.io/v1` instead.

   ```sh
   pnpm appwrite login
   ```

2. Push the project settings. This turns off every sign-in method except email/password, which a new Cloud project otherwise has on.

   ```sh
   pnpm appwrite push settings --config-file appwrite.cloud.config.json
   ```

3. Push the database and storage buckets:

   ```sh
   pnpm appwrite push tables --config-file appwrite.cloud.config.json
   pnpm appwrite push buckets --config-file appwrite.cloud.config.json
   ```

4. Create the site without building it:

   ```sh
   pnpm appwrite push sites --site-id staldtjek --no-code --config-file appwrite.cloud.config.json
   ```

5. In the Cloud Console, open **Sites** → staldtjek → **Settings** → **Environment variables** and add:

   | Variable | Value |
   | --- | --- |
   | `VITE_APPWRITE_ENDPOINT` | `https://fra.cloud.appwrite.io/v1` |
   | `VITE_APPWRITE_PROJECT_ID` | `staldtjek` |

   Set them in the Console, not in `appwrite-resources/sites.json`. That file is shared with the local instance, which needs other values. A build that runs before they are set produces an app that cannot reach Appwrite.

6. Build and deploy the site. The CLI streams the build log and prints the preview link when the deployment is ready.

   ```sh
   pnpm appwrite push sites --site-id staldtjek --config-file appwrite.cloud.config.json
   ```

7. The app has no sign-up page. Create users in the Cloud Console under **Auth**, and give admins the `admin` label (see [Admin users](#admin-users)).

### Later deploys

After changing the app, deploy a new version of the site:

```sh
pnpm appwrite push sites --site-id staldtjek --config-file appwrite.cloud.config.json
```

After changing `appwrite-resources/tables.json` or `appwrite-resources/buckets.json`, push the change:

```sh
pnpm appwrite push tables --config-file appwrite.cloud.config.json
pnpm appwrite push buckets --config-file appwrite.cloud.config.json
```

The Cloud build runs `npm install` in `app/` without the pnpm lockfile at the repository root, so it can install newer dependency versions than the ones tested locally.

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
