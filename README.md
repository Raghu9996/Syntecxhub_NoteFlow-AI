# 🚀 NoteFlow AI — Premium AI-Powered Notes Platform

<div align="center">

![NoteFlow AI Banner](https://via.placeholder.com/800x200/6c47ff/ffffff?text=NoteFlow+AI)

**A full-stack SaaS productivity platform built with the MERN stack + Gemini AI**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat&logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat&logo=tailwind-css)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Live Demo](https://noteflow-ai.vercel.app) · [Report Bug](issues) · [Request Feature](issues)

</div>

---

## ✨ Features

### 🔐 Authentication
- JWT + bcrypt secure auth flow
- Register / Login / Logout
- Forgot & Reset Password via email
- Email verification
- Protected routes, rate limiting

### 📝 Notes Management
- Create, edit, delete (soft & hard)
- Archive & restore notes
- Pin important notes (always appear first)
- Mark favorites for quick access
- 10 background color themes per note
- Markdown editor with toolbar shortcuts
- Tags (up to 10), 8 categories
- Auto word count & reading time

### 🤖 AI Features (Gemini API)
- 📋 Summarize any note in 2-3 sentences
- ✨ Generate smart titles from content
- 🏷️ Auto-generate relevant tags
- ✅ Grammar & spelling correction
- 💡 Content expansion suggestions

### 🔍 Search
- MongoDB full-text search with relevance ranking
- Filter by category and tags
- Debounced real-time search
- Search suggestions

### 📊 Analytics Dashboard
- Total notes, words, views overview
- Notes by category (pie chart)
- Monthly activity bar chart
- 14-day productivity trend (line chart)
- Top tags bar visualization
- Recent activity feed

### 💎 UI/UX
- Glassmorphism dark theme
- Smooth Framer Motion animations
- Fully responsive (mobile-first)
- Loading skeletons
- Toast notifications
- Empty states
- Grid & list view modes
- Collapsible sidebar

---

## 🛠 Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React 18 + Vite | UI framework & fast builds |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion | Animations |
| React Router DOM 6 | Client-side routing |
| React Hook Form | Form management |
| Recharts | Analytics charts |
| Axios | HTTP client |
| React Hot Toast | Notifications |
| React Icons | Icon library |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js + Express | REST API server |
| MongoDB + Mongoose | Database + ODM |
| JWT + bcryptjs | Auth & password security |
| Helmet | HTTP security headers |
| express-rate-limit | API rate limiting |
| express-mongo-sanitize | NoSQL injection prevention |
| Nodemailer | Email sending |
| Morgan | Request logging |

---

## 📁 Project Structure

```
noteflow-ai/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, Reset
│   │   ├── noteController.js     # CRUD + Archive/Trash
│   │   ├── searchController.js   # Full-text search
│   │   ├── analyticsController.js # Aggregation pipeline
│   │   ├── profileController.js  # User profile
│   │   └── aiController.js       # Gemini AI features
│   ├── middleware/
│   │   ├── auth.js               # JWT protect + admin
│   │   └── errorHandler.js       # Global error handler
│   ├── models/
│   │   ├── User.js               # User schema + methods
│   │   └── Note.js               # Note schema + text index
│   ├── routes/
│   │   ├── auth.js
│   │   ├── notes.js
│   │   ├── search.js
│   │   ├── analytics.js
│   │   └── profile.js            # Profile + AI routes
│   ├── utils/
│   │   └── sendEmail.js          # Nodemailer utility
│   ├── server.js                 # Entry point
│   └── .env.example
│
└── frontend/
    └── src/
        ├── api/
        │   └── axios.js          # Axios instance + interceptors
        ├── components/
        │   ├── notes/
        │   │   ├── NoteCard.jsx  # Grid & list card
        │   │   └── NoteEditor.jsx # Full editor with AI panel
        │   └── ui/
        │       ├── EmptyState.jsx
        │       └── NotesSkeleton.jsx
        ├── context/
        │   ├── AuthContext.jsx   # Auth state + actions
        │   └── NotesContext.jsx  # Notes state + actions
        ├── layouts/
        │   └── DashboardLayout.jsx # Sidebar + main layout
        ├── pages/
        │   ├── LandingPage.jsx
        │   ├── FeaturesPage.jsx
        │   ├── PricingPage.jsx
        │   ├── auth/
        │   │   ├── LoginPage.jsx
        │   │   ├── RegisterPage.jsx
        │   │   ├── ForgotPasswordPage.jsx
        │   │   └── ResetPasswordPage.jsx
        │   └── app/
        │       ├── Dashboard.jsx
        │       ├── CreateNote.jsx
        │       ├── EditNote.jsx
        │       ├── NoteView.jsx
        │       ├── SearchPage.jsx
        │       ├── ArchivePage.jsx
        │       ├── TrashPage.jsx
        │       ├── FavoritesPage.jsx
        │       ├── AnalyticsPage.jsx
        │       └── ProfilePage.jsx
        └── App.jsx
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Gemini API key (optional for AI)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/noteflow-ai.git
cd noteflow-ai
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your values:
```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-super-secret-key
GEMINI_API_KEY=your-gemini-key
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

Backend runs at `http://localhost:5000`

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 🌐 API Reference

### Auth Routes
```
POST   /api/auth/register           Register new user
POST   /api/auth/login              Login user
POST   /api/auth/logout             Logout user
GET    /api/auth/me                 Get current user (protected)
POST   /api/auth/forgot-password    Send reset email
PUT    /api/auth/reset-password/:token  Reset password
GET    /api/auth/verify-email/:token    Verify email
```

### Notes Routes (all protected)
```
GET    /api/notes                   Get all notes (paginated, filterable)
POST   /api/notes                   Create note
GET    /api/notes/archived          Get archived notes
GET    /api/notes/trash             Get trashed notes
GET    /api/notes/favorites         Get favorite notes
GET    /api/notes/:id               Get single note
PUT    /api/notes/:id               Update note
DELETE /api/notes/:id               Soft delete (trash)
DELETE /api/notes/:id/permanent     Permanently delete
PUT    /api/notes/:id/restore       Restore from trash
PUT    /api/notes/:id/archive       Toggle archive
PUT    /api/notes/:id/pin           Toggle pin
PUT    /api/notes/:id/favorite      Toggle favorite
```

### Search Routes (protected)
```
GET    /api/search?q=query          Full-text search
GET    /api/search/suggestions?q=   Quick suggestions
```

### Analytics Routes (protected)
```
GET    /api/analytics               Full analytics dashboard
```

### Profile Routes (protected)
```
GET    /api/profile                 Get profile
PUT    /api/profile                 Update profile
PUT    /api/profile/password        Change password
DELETE /api/profile                 Delete account
```

### AI Routes (protected)
```
POST   /api/ai/summarize            Summarize note content
POST   /api/ai/title                Generate title from content
POST   /api/ai/tags                 Auto-generate tags
POST   /api/ai/grammar              Fix grammar & spelling
POST   /api/ai/suggest              Get content suggestions
```

---

## 🚀 Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com`
5. Deploy!

### Backend → Render

1. Create new Web Service on [Render](https://render.com)
2. Connect GitHub repo, set root directory to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all environment variables from `.env.example`
6. Deploy!

### Database → MongoDB Atlas

1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Whitelist all IPs: `0.0.0.0/0`
3. Create database user
4. Copy connection string to `MONGO_URI`

---

## 🔑 Environment Variables

### Backend `.env`
```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/noteflow
JWT_SECRET=change_this_to_a_very_long_random_string
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=noreply@noteflow.ai
FROM_NAME=NoteFlow AI
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=https://your-app.vercel.app
```

---

## 📸 Screenshots

| Landing Page | Dashboard | Note Editor |
|-------------|-----------|-------------|
| [screenshot] | [screenshot] | [screenshot] |

| Analytics | Search | Profile |
|-----------|--------|---------|
| [screenshot] | [screenshot] | [screenshot] |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

Built with ❤️ as a freelancing-portfolio quality SaaS project.

**[⭐ Star this repo if you found it helpful!](https://github.com/yourusername/noteflow-ai)**

</div>
