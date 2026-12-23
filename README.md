# Fusion

Fusion is a React microfrontend demo with three independently built Vite apps. Host loads Feed and Users at runtime through Module Federation. The apps share React and React DOM as singletons.

| App | Local URL | Role |
| --- | --- | --- |
| Host | [localhost:3000](http://localhost:3000) | Routes, DummyJSON login, quotes, and shared Zustand state |
| Feed | [localhost:3001](http://localhost:3001) | Federated Feed page |
| Users | [localhost:3002](http://localhost:3002) | Federated Users page and cart controls |

Host owns the signed-in profile and cart count. Feed and Users connect to the same Zustand store when Host mounts them. In Feed, **View user** sends a browser event that Host handles by opening Users.

## Run locally

Install Node.js 24 and Bun. From the repository root, copy the examples for any missing environment files.

```sh
cp -n host/.env.example host/.env
cp -n feed/.env.example feed/.env
cp -n users/.env.example users/.env
```

Run one block per terminal from the repository root.

```sh
cd feed
bun install --frozen-lockfile
bun run dev
```

```sh
cd users
bun install --frozen-lockfile
bun run dev
```

```sh
cd host
bun install --frozen-lockfile
bun run dev
```

Open [Host](http://localhost:3000) and log in with the prefilled DummyJSON demo credentials. Open Feed and click **View user** to test the event. Change the cart count in Users and return to Home to see the same value. The standalone remote pages show their own module origins.

## Environment variables

| App | Variable | Value |
| --- | --- | --- |
| Host | `VITE_SERVER_BASE_URL` | DummyJSON API base URL |
| Host | `VITE_FEED_REMOTE_URL` | Full URL to Feed's `remoteEntry.js` |
| Host | `VITE_USERS_REMOTE_URL` | Full URL to Users' `remoteEntry.js` |
| Feed and Users | `VITE_APP_ORIGIN` | Each app's development server origin |

The `.env.example` files contain local values. After changing the URLs, restart the affected dev server or rebuild the app.
