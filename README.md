# Henok Sebratu — Personal Portfolio

A personal full-stack developer portfolio built with **React (Vite) + Tailwind CSS**, **Node.js + Express**, and **MongoDB**.

- **Name:** Henok Sebratu
- **Role:** Full Stack Developer (`I build what people use in real life`)
- **Location:** Addis Ababa, Ethiopia
- **GitHub:** [@henok-seb](https://github.com/henok-seb)

---

## Features

- **Light & Dark Themes:** Saved in `localStorage`, respects `prefers-color-scheme`, and uses an inline head script to avoid theme flash on load.
- **Animated Constellation Background:** Lightweight HTML5 `<canvas>` particle network that adapts to light/dark themes, respects `prefers-reduced-motion`, and pauses automatically when the browser tab is hidden.
- **Interactive Hero:** Typing-code snippet animation, floating frosted-glass architecture cards (`Frontend`, `Backend`, `Database`), and smooth-scroll navigation.
- **Animated Counters:** Scroll-triggered counters for shipped projects, technologies, and commits.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-accessible quick jumper for sections, projects, and theme switching.
- **Projects via MongoDB:** Served from `/api/projects` with a standalone seed script (`npm run seed`) and graceful fallback handling.
- **Live GitHub Contribution Graph:** Server-side proxy (`/api/github`) querying the GitHub GraphQL API with `GITHUB_TOKEN` kept secret, 15-minute in-memory caching, loading skeleton, and error fallback.
- **Contact Form with Spam Protection:** Validated `POST /api/contact` endpoint storing submissions in MongoDB with IP rate limiting and a honeypot field.

---

## Folder Structure

```text
my portfolio/
├── .env.example
├── README.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── henok-portrait.jpg
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── data/portfolioData.js
│       ├── hooks/
│       │   ├── useTheme.js
│       │   ├── useCountUp.js
│       │   └── useScrollSpy.js
│       ├── utils/api.js
│       └── components/
│           ├── Logo.jsx
│           ├── ParticleCanvas.jsx
│           ├── Navbar.jsx
│           ├── Hero.jsx
│           ├── FloatingCodeCards.jsx
│           ├── About.jsx
│           ├── Skills.jsx
│           ├── Projects.jsx
│           ├── GitHubActivity.jsx
│           ├── Contact.jsx
│           ├── Footer.jsx
│           └── CommandPalette.jsx
└── backend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── server.js
        ├── config/db.js
        ├── models/
        │   ├── Project.js
        │   └── Message.js
        ├── services/githubService.js
        ├── controllers/
        │   ├── projectController.js
        │   ├── githubController.js
        │   └── contactController.js
        ├── routes/
        │   ├── projectRoutes.js
        │   ├── githubRoutes.js
        │   └── contactRoutes.js
        ├── middleware/rateLimiter.js
        └── seed/seedProjects.js
```

---

## Local Setup

### 1. Prerequisites
- Node.js 20+
- MongoDB (local instance or MongoDB Atlas cluster)
- GitHub Personal Access Token (with `read:user` scope for the contribution graph)

### 2. Configure Environment Variables
Copy `backend/.env.example` to `backend/.env` and fill in your credentials:

```bash
cp backend/.env.example backend/.env
```

`backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/henok_portfolio
GITHUB_TOKEN=ghp_your_token_here
GITHUB_USERNAME=henok-seb
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Seed Projects into MongoDB

```bash
cd backend
npm run seed
```

### 5. Run Development Servers
In two terminals:

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

Vite automatically proxies `/api/*` requests to `http://localhost:5000` during local development.

---

## Deployment

### Backend (Render or Railway)
1. Create a new Web Service pointing to your repository with **Root Directory** set to `backend`.
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. Add environment variables in the platform dashboard:
   - `PORT=5000` (or platform-assigned port)
   - `NODE_ENV=production`
   - `MONGODB_URI=<your MongoDB Atlas connection string>`
   - `GITHUB_TOKEN=<your GitHub personal access token>`
   - `GITHUB_USERNAME=henok-seb`
   - `CLIENT_ORIGIN=https://<your-vercel-domain>.vercel.app`
5. Once deployed, run the seed script once (`npm run seed`) or let `/api/projects` auto-seed on the first request.

### Frontend (Vercel)
1. Import your repository in Vercel and set **Root Directory** to `frontend`.
2. **Framework Preset:** Vite
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`
5. Add environment variable:
   - `VITE_API_URL=https://<your-backend-service>.onrender.com` (or your Railway URL, no trailing slash)
6. Deploy and verify light/dark modes, mobile navigation, `/api/projects`, `/api/github`, and `/api/contact`.
