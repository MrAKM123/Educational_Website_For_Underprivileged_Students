# Edu4all

**Live Site:** https://edu4all-c3mq.onrender.com

An educational web platform for underprivileged students in **Classes 7–12**, originally started as a 2nd-year college project by **Akash Kumar Maurya** and upgraded into a full-stack application with real authentication, SQLite persistence, and security hardening.

## Features

- **Classes 7–12 Lectures & Notes** — NCERT-aligned chapter breakdowns, curated lecture playlists, concise concept summaries, downloadable PDF sample papers, and personal completion tracking.
- **Persistent Doubt Chat Box** — Ask doubts tagged by class and subject, attach screenshots (PNG/JPG/WebP up to 2 MB), post peer/mentor replies, and mark threads resolved.
- **Subject-Wise Daily Quiz** — Server-graded MCQs for Physics, Chemistry, Mathematics, and Science with explanations and saved score history.
- **Student Dashboard & Admin Directory** — Track watched lectures, revised notes, quiz attempts, and manage student accounts without ever exposing passwords.

## Security Architecture

- **Password Hashing**: `bcryptjs` (no plaintext passwords stored or returned).
- **Sessions & Cookies**: Server-side sessions stored in SQLite with `HttpOnly`, `SameSite=Lax`, and `Secure` (production) cookies (`__Host-edu4all_sid`).
- **CSRF & Request Guards**: Per-session `X-CSRF-Token` verification on mutations, `Sec-Fetch-Site` check, and `express-rate-limit` on auth and API routes.
- **HTTP Headers & XSS Defense**: `helmet` Content Security Policy (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`), `Clear-Site-Data` on logout, and safe DOM rendering (`textContent` / `createElement`).

## Tech Stack

- **Backend**: Node.js (`>=22.13`), Express, built-in `node:sqlite`, `bcryptjs`, `helmet`, `express-rate-limit`, `multer`
- **Frontend**: Semantic HTML5, responsive CSS3, vanilla JavaScript

## Running Locally

```bash
npm install
cp .env.example .env
npm start
```

Open `http://localhost:3000`.

### Default Admin Account (Development)

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before first run (defaults in `.env.example` are for local testing only — change `ADMIN_PASSWORD` before deploying).

## Deployment (Render / Railway)

Because Edu4all runs a Node.js backend + SQLite database, deploy it on a Node host such as Render or Railway (rather than static GitHub Pages). A `render.yaml` blueprint is included in the repository root.

## Project Structure

```text
.
├── server.js                   # Express server, security middleware & static routing
├── package.json
├── render.yaml                 # Render deployment blueprint
├── .env.example
├── src/
│   ├── db.js                   # SQLite schema & initial seed data
│   ├── data/
│   │   ├── curriculum.js       # Classes 7–12 NCERT subjects, chapters & PDFs
│   │   └── quizzes.js          # Server-graded subject quiz bank
│   ├── middleware/
│   │   ├── auth.js             # Session, RBAC & CSRF verification
│   │   └── security.js         # Helmet CSP, Fetch Metadata & rate limiters
│   └── routes/
│       ├── admin.js
│       ├── auth.js
│       ├── curriculum.js
│       ├── doubts.js
│       └── quiz.js
├── public/                     # Public static frontend served by Express
│   ├── index.html
│   ├── pages/
│   └── assets/
└── docs/
    └── pc-view.png
```
