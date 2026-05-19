# Uday Creative Portfolio

A MERN stack portfolio for a video editor. The React frontend presents a cinematic creative portfolio, while the Express backend exposes portfolio and contact APIs with optional MongoDB persistence.

## Run Locally

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm.ps1` is blocked, use:

```bash
npm.cmd install
npm.cmd run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## MongoDB

Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`. Without MongoDB, the app still serves portfolio content and accepts contact requests in demo mode.
