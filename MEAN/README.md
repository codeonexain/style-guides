# MEAN Stack Style Guide & Boilerplate

This folder provides a professional, production-ready MEAN (MongoDB, Express, Angular, Node.js) monorepo structure, with style guides and boilerplates for both backend and frontend.

## Structure

- `backend/` — Node.js + Express + MongoDB API
- `frontend/` — Angular SPA

Each subfolder contains its own README, example code, and a minimal working setup.

## Best Practices

- Use environment variables for all secrets and config.
- Keep backend and frontend codebases decoupled, but colocated for easy development.
- Use TypeScript for both backend and frontend for type safety.
- Use ESLint, Prettier, and Husky for code quality and formatting.
- Provide example .env files and scripts for local development.
- Organize backend by feature (routes/controllers/services/models) and frontend by feature (modules/components/services).

## Quickstart

From `MEAN/`:

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in a new terminal)
cd frontend
npm install
npm start
```

The backend will run on http://localhost:5000 and the frontend on http://localhost:4200 by default.

---

See each subfolder for more details and example code.
