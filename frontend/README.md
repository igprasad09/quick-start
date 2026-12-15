# Frontend Starter Template

Simple, reusable React frontend boilerplate with Tailwind CSS, shadcn-style UI setup, Jotai state atoms, Firebase, and `react-hot-toast`.

## Structure
```
frontend/
├── .env                  # Local Vite env vars (git-ignored)
├── .env.example          # Env var template
├── components.json       # shadcn CLI config
├── jsconfig.json         # @/* import alias
├── vite.config.js        # React + Tailwind v4 + /api proxy to port 3000
└── src/
    ├── main.jsx          # App mount + Toaster
    ├── App.jsx
    ├── index.css         # Tailwind CSS + theme tokens
    ├── atoms/            # Jotai atoms (app.atom.js)
    ├── config/           # Firebase setup (firebase.js)
    ├── components/ui/    # shadcn UI components (button.jsx)
    ├── lib/              # utils.js (cn helper)
    └── pages/            # Page components (Home.jsx)
```

## Quick Start
1. Update `frontend/.env` with your Firebase credentials.
2. Run dev server:
   ```bash
   npm run dev
   ```
3. Add more shadcn components anytime:
   ```bash
   npx shadcn@latest add card input
   ```
