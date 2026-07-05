# Notee — Notes Management System

A full-stack, production-ready notes application built on the MERN stack. Users register and log in with a JWT-secured account, then create, search, filter, sort, and manage personal notes from a polished dashboard that nobody else can see or touch.

---

## Project overview

Notee is split into two independently deployable pieces:

- **`backend/`** — a Node.js + Express REST API, with MongoDB (via Mongoose) for storage and JWT for authentication.
- **`frontend/`** — a React 18 + Vite single-page app styled with Tailwind CSS, talking to the API over Axios.

Every note belongs to exactly one user; the API enforces that at the database-query level, not just in the UI.

## Features

**Authentication**
- Register, log in, log out
- Passwords hashed with bcrypt, never stored or returned in plaintext
- JWT issued on login/register, verified on every protected request
- Auto-login on page load if a valid token is already stored
- Protected routes and API-side ownership checks (`middleware/auth.js`)

**Dashboard**
- Personalized welcome message
- Stat cards: total notes, category count, last-updated date
- "Recent Notes" strip showing the four most recently updated notes
- Live search (debounced, no page refresh) across title, description, and category
- Category filter and sort (newest, oldest, recently updated, title A–Z/Z–A)
- Pagination

**Notes CRUD**
- Create, read, update, delete, each scoped to the logged-in user
- Modal form for add/edit with client- and server-side validation
- Confirmation modal before delete
- Toast notifications for every success/error outcome
- Empty state UI when there's nothing to show, loading skeleton/spinner while fetching

**UI/UX**
- Sidebar navigation + top navbar with profile dropdown and logout
- Floating add button on mobile
- Dark mode, persisted across visits
- Glassmorphism accents, rounded corners, soft shadows, blue/purple gradient brand color
- Fully responsive: mobile, tablet, laptop, desktop

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router DOM, Axios, Tailwind CSS, React Icons, Framer Motion (installed, available for extra motion polish) |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT (`jsonwebtoken`), bcrypt.js, dotenv, cors |
| Deployment | Frontend → Netlify · Backend → Render · Database → MongoDB Atlas |

## Folder structure

```
notes-app/
│
├── backend/
│   ├── config/
│   │   └── db.js                 → MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     → register / login / me
│   │   └── noteController.js     → notes CRUD + search/filter/sort
│   ├── middleware/
│   │   ├── auth.js               → JWT verification (protect)
│   │   └── errorHandler.js       → centralized error responses
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── asyncHandler.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/           → Navbar, Sidebar, NoteCard, NoteModal, ConfirmModal, etc.
    │   ├── pages/                → Login, Register, Dashboard, NotFound
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx
    │   ├── context/              → AuthContext, ToastContext, ThemeContext
    │   ├── hooks/                → useAuth, useDebounce
    │   ├── services/             → api.js (Axios instance), authService, noteService
    │   ├── utils/
    │   │   └── validators.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## Installation

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd notes-app

cd backend && npm install
cd ../frontend && npm install
```

### 2. Environment variables

**`backend/.env`** (copy from `backend/.env.example`):

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/notesapp?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
PORT=5000
CLIENT_URL=http://localhost:5173
```

**`frontend/.env`** (copy from `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

> Get a free `MONGO_URI` by creating a cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register), adding a database user, and allowing your IP (or `0.0.0.0/0` for quick testing) under Network Access.

### 3. Run the backend

```bash
cd backend
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```

The API starts on `http://localhost:5000` and logs a MongoDB connection confirmation.

### 4. Run the frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`, register a new account, and you're in.

### 5. Build for production

```bash
cd frontend
npm run build     # outputs static files to frontend/dist
```

## API reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account, returns a token |
| POST | `/api/auth/login` | Public | Log in, returns a token |
| GET | `/api/auth/me` | Private | Fetch the current user (used for auto-login) |
| GET | `/api/notes` | Private | List notes — supports `?search=&category=&sort=&page=&limit=` |
| GET | `/api/notes/search` | Private | Dedicated search endpoint (same filters as above) |
| GET | `/api/notes/:id` | Private | Fetch a single note |
| POST | `/api/notes` | Private | Create a note |
| PUT | `/api/notes/:id` | Private | Update a note you own |
| DELETE | `/api/notes/:id` | Private | Delete a note you own |

All private routes require `Authorization: Bearer <token>`.

## Deployment guide

**Database — MongoDB Atlas**
1. Create a free cluster, a database user, and open network access.
2. Copy the connection string into your backend's `MONGO_URI`.

**Backend — Render**
1. Push this repo to GitHub.
2. On [Render](https://render.com), create a new **Web Service** pointing at the `backend/` folder (set the root directory to `backend`).
3. Build command: `npm install`. Start command: `npm start`.
4. Add the same environment variables from `backend/.env` in Render's dashboard, setting `CLIENT_URL` to your deployed Netlify URL.

**Frontend — Netlify**
1. On [Netlify](https://app.netlify.com), create a new site from the same GitHub repo, with the base directory set to `frontend`.
2. Build command: `npm run build`. Publish directory: `frontend/dist`.
3. Add an environment variable `VITE_API_URL` pointing at your deployed Render API, e.g. `https://your-api.onrender.com/api`.
4. Deploy — Netlify gives you a live URL.

Once both are live, update `CLIENT_URL` on Render to match the final Netlify URL exactly (no trailing slash) so CORS allows requests from your production frontend.

## Security notes

- Passwords are hashed with bcrypt before storage; the hash is never selected by default in queries (`select: false` on the schema).
- Every notes route runs through `protect` middleware, which verifies the JWT and attaches the real user record to the request — there's no way to query another user's notes by guessing an ID, since ownership is checked on every read/update/delete.
- Secrets (`MONGO_URI`, `JWT_SECRET`) live only in environment variables, never in source control (`.env` is git-ignored on both sides).

## Screenshots

*(add screenshots of the login page, dashboard, dark mode, and the note modal here)*

```
screenshots/
├── login.png
├── dashboard-light.png
├── dashboard-dark.png
└── note-modal.png
```

## Future improvements

- Keyboard shortcuts (`n` for new note, `/` to focus search)
- Auto-save drafts while editing a note
- Rich text / markdown support in the note editor
- Shareable notes or a "trash" with restore instead of hard delete
- Refresh tokens for longer-lived sessions without re-login

## Author

Built as a full-stack engineering portfolio project. Feel free to fork, adapt, and extend it.

## License

MIT — free to use, modify, and distribute.
