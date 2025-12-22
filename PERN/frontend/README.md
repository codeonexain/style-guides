# PERN Stack Frontend (React + Vite + TypeScript)

This is the frontend for the PERN stack example, built with React, Vite, and TypeScript.

## Structure

- `src/` — Main source code
  - `features/user/` — Example user feature (list users, API client)
  - `App.tsx` — Main app component
  - `main.tsx` — Entry point
  - `App.css` — Basic styling
- `public/` — Static assets and HTML
- `vite.config.ts` — Vite configuration
- `tsconfig.json` — TypeScript configuration

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Lint code
- `npm run test` — Run tests

## Example User Feature
- Fetches users from `/api/users` (proxied to backend)
- Displays user list

## Getting Started

1. Install dependencies:
	```sh
	npm install
	```
2. Start the dev server:
	```sh
	npm run dev
	```
3. The app will be available at [http://localhost:3000](http://localhost:3000)

---

See the backend README for API details.
