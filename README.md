# BAO.web

A small full-stack bookmarks manager used to demonstrate a working Cloud Agent
development environment end to end.

- **Client** — [Vite](https://vitejs.dev/) + [React](https://react.dev/) + TypeScript (`client/`)
- **Server** — [Express](https://expressjs.com/) + TypeScript REST API (`server/`)
- Organized as npm workspaces.

## Requirements

- Node.js >= 20 (developed against Node 22)
- npm >= 10

## Getting started

```bash
npm install          # installs both workspaces
npm run dev:server   # API on http://localhost:3001
npm run dev:client   # Web app on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to the API on port `3001`, so open
the web app at http://localhost:5173 and add a bookmark to see it persist through
the backend.

## Scripts

Run from the repository root:

| Command | Description |
| --- | --- |
| `npm install` | Install all workspace dependencies |
| `npm run dev:server` | Start the API in watch mode (port 3001) |
| `npm run dev:client` | Start the web dev server (port 5173) |
| `npm run build` | Type-check and build both workspaces |
| `npm test` | Run the API test suite (Vitest + Supertest) |
| `npm run lint` | Lint the client |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/bookmarks` | List bookmarks |
| `POST` | `/api/bookmarks` | Create a bookmark (`{ title, url }`) |
| `DELETE` | `/api/bookmarks/:id` | Delete a bookmark |

> Data is stored in memory and resets when the API restarts.

## Cloud Agent environment

`.cursor/environment.json` installs dependencies with `npm install` and runs the
API (`api`) and web (`web`) dev servers as persistent terminals.
