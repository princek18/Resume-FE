# Vite React Auth + Resume Demo

This is a minimal Vite + React frontend demonstrating signup, login (JWT stored in sessionStorage), and protected dashboard flows that call a real backend.

Quick start

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

Notes

- Set the backend base URL in `.env` using `VITE_API_BASE` (example provided).
- JWT token is stored in `sessionStorage` under `jwt_token` and user in `user`.

API endpoints used by the frontend:

- Signup: `POST ${BASE}/auth/signup`
- Login: `POST ${BASE}/auth/login`
- Upload resume: `POST ${BASE}/api/uploadResumeDetails` (protected)
- Get resume by id: `GET ${BASE}/api/getResumeById/:id` (protected)
- Get resume by name: `GET ${BASE}/api/getResumeByName/:name` (protected)

Files of interest

- `src/pages/Signup.jsx` - signup form
- `src/pages/Login.jsx` - login form
- `src/pages/Dashboard.jsx` - protected dashboard with upload / search
- `src/api.js` - API wrapper (mock + real modes)
