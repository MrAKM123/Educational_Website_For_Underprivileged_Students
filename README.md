<div align="center">

# Edu4all

**Free, accessible learning platform for underprivileged students in Classes 7–12**

### Live Website: [https://edu4all-c3mq.onrender.com](https://edu4all-c3mq.onrender.com)

[![Open Live Site](https://img.shields.io/badge/▶%20OPEN%20LIVE%20WEBSITE-edu4all--c3mq.onrender.com-FA4B37?style=for-the-badge)](https://edu4all-c3mq.onrender.com)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-24303A?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://sqlite.org/)

</div>

> [!IMPORTANT]
> **Try it live right now:** **[https://edu4all-c3mq.onrender.com](https://edu4all-c3mq.onrender.com)**
> Use **Quick Demo Login (1-Click Student Access)** on the sign-in screen to explore immediately *(first load on Render's free tier may take ~30–50s to wake up)*.

---

## About the Project

**Edu4all** started as my **2nd-year college project** at Rajkiya Engineering College, Kannauj, and has evolved into a full-stack web application built to help students from Classes 7 to 12 study NCERT subjects, clear doubts, and practice quizzes without expensive coaching.

### Key Features

| Feature | Description |
| :--- | :--- |
| **Gated Student Access & 1-Click Demo** | Secure registration/sign-in required on entry, plus an instant **1-Click Demo Student Login** for quick evaluation. |
| **Classes 7–12 Lectures & Notes** | NCERT-aligned chapters for Maths, Science, Physics, and Chemistry with curated video playlists, concise summaries, PDF sample papers, and progress tracking. |
| **Persistent Doubt Chat Box** | Ask doubts tagged by class and subject, attach screenshots (PNG/JPG/WebP up to 2 MB), reply to threads, and mark doubts resolved. |
| **Server-Graded Daily Quiz** | Practice MCQs across Physics, Chemistry, Mathematics, and Science with instant answer explanations and saved score history. |
| **Student Dashboard & Admin Panel** | Track watched lectures, revised notes, and quiz scores; manage student roles safely without ever exposing passwords. |

### Screenshots

<details>
<summary><strong>Preview 5 screenshots (Login, Home, Lectures, Doubt Box, Daily Quiz)</strong></summary>
<br>

| Login & 1-Click Demo | Home Page | Lectures (Classes 7–12) |
| :---: | :---: | :---: |
| <img src="screenshots/login.png" alt="Login and 1-Click Demo" width="250"> | <img src="screenshots/home.png" alt="Edu4all Home" width="250"> | <img src="screenshots/lectures.png" alt="Free Online Lectures" width="250"> |

| Doubt Chat Box | Daily Quiz |
| :---: | :---: |
| <img src="screenshots/doubt-box.png" alt="Doubt Chat Box" width="250"> | <img src="screenshots/daily-quiz.png" alt="Daily Quiz" width="250"> |

</details>

---

## Security & Engineering Highlights

- **Password Hashing**: `bcryptjs` — plaintext passwords are never stored or returned in API responses.
- **Session Management**: Server-side SQLite sessions with `HttpOnly`, `SameSite=Lax`, and production `Secure` cookies (`__Host-edu4all_sid`), plus `Clear-Site-Data` on logout.
- **CSRF & Request Guards**: Per-session `X-CSRF-Token` validation (`crypto.timingSafeEqual`), `Sec-Fetch-Site` checks, and `express-rate-limit` on auth and API routes.
- **XSS & Header Hardening**: Strict `helmet` Content Security Policy (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`) and safe DOM rendering via `textContent` / `createElement`.

---

## Tech Stack

- **Backend**: Node.js (`>=22.13`), Express, built-in `node:sqlite`, `bcryptjs`, `helmet`, `express-rate-limit`, `multer`
- **Frontend**: Semantic HTML5, responsive CSS3, vanilla JavaScript
- **Hosting**: Render ([render.yaml](./render.yaml))

---

## Run Locally

```bash
git clone https://github.com/MrAKM123/Educational_Website_For_Underprivileged_Students.git
cd Educational_Website_For_Underprivileged_Students
npm install
cp .env.example .env
npm start
```

Open `http://localhost:3000`.

> Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` (or your hosting environment variables) before deploying to production.

---

## Project Structure

```text
.
├── server.js                   # Express server, auth gate, security middleware & static routing
├── package.json
├── render.yaml                 # Render free-tier deployment blueprint
├── .node-version               # Pins Node 22.14.0 for node:sqlite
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
├── public/                     # Static frontend served by Express
│   ├── index.html
│   ├── pages/
│   └── assets/
├── screenshots/                # App preview screenshots (login, home, lectures, doubt-box, daily-quiz)
└── docs/
    └── pc-view.png
```

---

## Author

**Akash Kumar Maurya**  
B.Tech Student, Rajkiya Engineering College, Kannauj

- **GitHub:** [github.com/MrAKM123](https://github.com/MrAKM123)
- **LinkedIn:** [linkedin.com/in/akash-maurya-ba13362a7](https://www.linkedin.com/in/akash-maurya-ba13362a7)
- **Email:** [akashmaurya2905@gmail.com](mailto:akashmaurya2905@gmail.com)
