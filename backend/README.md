# Backend Starter Template

A minimal, reusable Node.js + Express + MongoDB backend boilerplate configured for port `3000`.

## Stack
- **Express.js** — Web framework
- **MongoDB / Mongoose** — Database & ODM
- **dotenv** — Environment variable management
- **cors** — Cross-Origin Resource Sharing (with credentials support)
- **cookie-parser** — Cookie parsing middleware
- **nodemon** — Auto-reload in development

## Project Structure
```
├── .env                 # Local environment variables (git-ignored)
├── .env.example         # Template environment variables
├── package.json
└── src/
    ├── index.js         # Entry point (loads dotenv, connects DB, starts server)
    ├── app.js           # Express app, middlewares, routes, error handlers
    ├── config/
    │   └── db.js        # MongoDB connection
    ├── controllers/
    │   └── health.controller.js
    ├── middlewares/
    │   └── error.middleware.js
    ├── models/
    │   └── sample.model.js
    ├── routes/
    │   ├── index.js     # Central /api/v1 router
    │   └── health.routes.js
    └── utils/
        └── asyncHandler.js
```

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Update `.env` with your MongoDB URI and CORS origin (defaults to `PORT=3000`).
3. Start development server:
   ```bash
   npm run dev
   ```
4. Test health endpoint:
   - `GET http://localhost:3000/`
   - `GET http://localhost:3000/api/v1/health`
