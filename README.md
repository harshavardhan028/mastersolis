# Mastersolis Infotech - Full-Stack Application

A comprehensive web application for Mastersolis Infotech featuring a modern website with admin dashboard, CMS, blog, careers portal, and AI-powered features.

---

## ⚡ New Here? Start Here!

👉 **[Quick Start Guide](./QUICKSTART.md)** - Get up and running in 10 minutes  
👉 **[MongoDB Setup Guide](./MONGODB_SETUP.md)** - Complete MongoDB installation & configuration  
👉 **[Troubleshooting Guide](./TROUBLESHOOTING.md)** - Fix common issues quickly

This README contains complete documentation. For a streamlined first-time setup, follow the Quick Start Guide above.

---

## 🎯 Features Overview

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Seeding Sample Data](#seeding-sample-data)
- [Admin Access](#admin-access)
- [API Documentation](#api-documentation)
- [Features Overview](#features-overview)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### Public Site
- **Home Page** - Enhanced Three.js hero with mouse parallax & performance optimizations
- **About Page** - Mission, vision, values, team, and milestones
- **Services** - AI-generated service descriptions
- **Projects** - Portfolio with tag-based filtering (client & server-side)
- **Blog** - Posts with AI summarization button
- **Careers** - Job listings with smart application system & resume scoring
- **Contact** - Form with AI auto-reply emails (real SMTP delivery)
- **AI Chatbot** - Floating assistant on all pages (powered by Google Gemini)

### Admin Dashboard (JWT-protected)
- **Analytics** - Visitor counts, submissions, AI-generated narrative
- **CRUD Management** - Pages, Services, Projects, Posts, Jobs, Testimonials, Case Studies
- **AI Tools** - Generate/rephrase content with one click (rate-limited)
- **Application Manager** - Sort by score/date, reject, delete, view ATS resume (with auth)
- **Contact Manager** - View submissions and AI auto-replies
- **Health Monitor** - Real-time service status (MongoDB, AI, SMTP)

### Résumé Module
- **Auto-parsing** - Extract name, email, skills, education, experience
- **Scoring** - Match candidates to job requirements (0-100)
- **Skills Analysis** - Show matched and missing skills
- **ATS Export** - Clean HTML résumé format
- **AI Suggestions** - Mock skill recommendations

### AI Integration (REQUIRED)
- **Powered by Google Gemini API**
- **Endpoint:** `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
- Requires valid GOOGLE_API_KEY (get FREE at https://makersuite.google.com/app/apikey)
- Requires GOOGLE_MODEL configuration (default: `gemini-1.5-flash`)
- No mock mode - server will not start without AI configured
- Used for: descriptions, summaries, testimonials, emails, analytics, chatbot
- Rate limited: 10 req/min for admin, 5 req/min for chatbot
- Auto-retry on transient errors (429, 500, 502, 503)

## 🛠 Tech Stack

**Frontend:**
- React 18 + Vite
- TailwindCSS for styling
- React Router for navigation
- Three.js + React Three Fiber for 3D hero
- Axios for API calls

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Multer for file uploads
- Nodemailer for emails
- Zod for validation

## 📦 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas (cloud)
- **npm** or **yarn** package manager
- **Google API Key** - [Get it FREE here](https://makersuite.google.com/app/apikey) (REQUIRED)
- **SMTP Credentials** - [Free test account](https://ethereal.email/) (REQUIRED)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Navigate to project directory
cd /Users/harshavardhan.d.v/atria_hack

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Set Up Required API Keys

**Important:** The application requires valid API keys before it will start.

1. **Get Google API Key (FREE):**
   - Visit https://makersuite.google.com/app/apikey
   - Click "Create API Key"
   - Copy the API key (starts with `AIza`)

2. **Get SMTP Credentials (Free):**
   - Visit https://ethereal.email/create
   - Note down the SMTP credentials (host, port, user, pass)

### 3. Configure Environment Variables

**Backend** (`backend/.env`):
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your actual credentials:
```env
# Database & Server (REQUIRED)
MONGO_URI=mongodb://127.0.0.1:27017/mastersolis
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5001

# SMTP (REQUIRED - Get free credentials at https://ethereal.email/)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your_ethereal_user@ethereal.email
SMTP_PASS=your_ethereal_password

# Google Gemini API (REQUIRED - Get FREE at https://makersuite.google.com/app/apikey)
GOOGLE_API_KEY=AIzaSyDbhqGhTm5RtuPWm8pBY4ATqTgMYAuLpK4
GOOGLE_MODEL=gemini-1.5-flash

# ⚠️ Server will fail to start if any of the above are missing
```

**Frontend** (`frontend/.env`):
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_BASE=http://localhost:5000/api
```

### 4. Validate Environment Configuration

```bash
cd backend
npm run test:env
```

This will check that all required environment variables are set. **The server will not start if any are missing.**

### 5. Start MongoDB

```bash
# macOS/Linux
mongod

# Or if using MongoDB Atlas, update MONGO_URI in backend/.env
```

### 6. Seed Sample Data

```bash
cd backend
npm run seed
```

**Note:** Seeding requires valid AI_API_KEY as it generates all content using real AI.

This creates:
- Admin user: `admin@mastersolis.com` / `admin123`
- AI-generated service descriptions
- AI-generated blog summaries and SEO
- AI-rephrased testimonials
- AI-generated case study summaries
- Job postings and About page content

### 7. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

### 8. Access the Application

- **Public Site:** http://localhost:3000
- **Admin Login:** http://localhost:3000/admin/login
  - Email: `admin@mastersolis.com`
  - Password: `admin123`
- **API Health Check:** http://localhost:5000/api/health
  - Verify AI, SMTP, and MongoDB connectivity

## 📁 Project Structure

```
mastersolis/
├── backend/
│   ├── src/
│   │   ├── config/         # Environment & database config
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── utils/          # AI, email, resume parsing, seed
│   │   ├── app.js          # Express app setup
│   │   └── server.js       # Server entry point
│   ├── uploads/            # Uploaded résumés (created automatically)
│   ├── .env                # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/         # Reusable UI components
│   │   │   ├── layout/     # Navbar, Footer, Sidebar
│   │   │   └── three/      # Three.js hero canvas
│   │   ├── pages/
│   │   │   ├── public/     # Public pages
│   │   │   └── admin/      # Admin dashboard pages
│   │   ├── lib/            # API client, auth utils
│   │   ├── App.jsx         # Main app with routing
│   │   ├── main.jsx        # React entry point
│   │   └── styles.css      # Tailwind styles
│   ├── .env                # Frontend config
│   └── package.json
└── README.md
```

## ⚙️ Configuration

### Required: Email Setup

The application requires SMTP configuration to send emails.

For testing, use **Ethereal Email** (free):
1. Visit https://ethereal.email/create
2. Copy all SMTP credentials (host, port, user, pass)
3. Update `backend/.env` with these credentials
4. When emails are sent, check console for Ethereal preview URLs

**The server will not start without valid SMTP configuration.**

### Required: AI API Integration

The application requires a valid AI API key to function.

1. Get an API key from OpenAI: https://platform.openai.com/api-keys
2. Add to `backend/.env`: `AI_API_KEY=sk-your-key-here`
3. The default implementation uses OpenAI's GPT-3.5-turbo
4. To use a different provider (Gemini, Bedrock), update `backend/src/utils/aiText.js`

**The server will not start without a valid AI_API_KEY.**

### Failure Modes

The application implements strict fail-fast validation:

**Startup Failures:**
- Server will **abort with exit code 1** if any required environment variable is missing
- Missing variables: `MONGO_URI`, `JWT_SECRET`, `AI_API_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- Error messages list exactly which variables are missing and where to get them

**Runtime Failures:**
- AI API calls bubble up errors to the user (no silent fallbacks)
- SMTP failures throw errors (no console-only logging)
- Health endpoint (`/api/health`) returns `503` if any service is degraded

**Seed Script Failures:**
- Seed script will abort if any AI generation call fails
- All content (services, posts, testimonials, case studies) requires working AI API

Run `npm run test:env` before starting to catch configuration issues early.

## 🏃 Running the Application

### Development Mode

```bash
# Backend (with auto-reload)
cd backend
npm run dev

# Frontend (with hot-reload)
cd frontend
npm run dev
```

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# Preview production build
npm run preview

# Start backend in production mode
cd backend
npm start
```

## 🌱 Seeding Sample Data

Run the seed script to populate the database:

```bash
cd backend
npm run seed
```

**Seed Data Includes:**
- 1 Admin user
- 5 Services
- 4 Projects
- 3 Blog posts with AI summaries
- 3 Testimonials
- 4 Job postings
- 1 Case study
- About page

To reset the database:
1. Drop the MongoDB database: `mongosh` → `use mastersolis` → `db.dropDatabase()`
2. Run seed again: `npm run seed`

## 🔐 Admin Access

### Login Credentials
- **URL:** http://localhost:3000/admin/login
- **Email:** admin@mastersolis.com
- **Password:** admin123

### Admin Features
- **Dashboard:** Overview with analytics and AI summary
- **Pages:** Manage custom pages with JSON blocks
- **Services:** Add/edit services with AI description generation
- **Projects:** Portfolio management
- **Posts:** Blog with AI SEO generation
- **Testimonials:** AI rephrase feature
- **Case Studies:** AI summary generation
- **Jobs:** Job posting management
- **Applications:** View/sort by score, ATS résumé export
- **Contacts:** Manage contact submissions
- **Analytics:** Detailed metrics with AI insights

## 📡 API Documentation

### Public Endpoints

```
GET    /api/services
GET    /api/projects?tag=...
GET    /api/projects/:id
GET    /api/posts
GET    /api/posts/:id
GET    /api/posts/:id/summarize
GET    /api/jobs
GET    /api/jobs/:id
GET    /api/testimonials
GET    /api/pages/:slug
POST   /api/contact
POST   /api/applications (multipart)
POST   /api/analytics/event
```

### Admin Endpoints (Require JWT)

```
POST   /api/auth/login
POST   /api/admin/generateText

# CRUD for: pages, services, projects, posts, testimonials, caseStudies, jobs
GET    /api/admin/{resource}
GET    /api/admin/{resource}/:id
POST   /api/admin/{resource}
PUT    /api/admin/{resource}/:id
DELETE /api/admin/{resource}/:id

# Applications
GET    /api/admin/applications?jobId=...&sortBy=score&order=desc
GET    /api/admin/applications/:id
PATCH  /api/admin/applications/:id
GET    /api/admin/applications/:id/resume

# Contacts
GET    /api/admin/contacts
PATCH  /api/admin/contacts/:id

# Analytics
GET    /api/admin/analytics/summary
```

## 🎯 Features Overview

### Three.js Hero
- Animated particle field on home page
- WebGL detection with graceful fallback
- 60fps target, optimized performance

### Résumé Parsing
- **Automatic extraction:** Name, email, skills, education, years of experience
- **Skill matching:** Compares candidate skills against job requirements
- **Scoring formula:** `(matched_skills/total_skills)*70 + min(exp_years/5)*30`
- **ATS format:** Clean HTML output for recruiters

### AI Features
- **Service descriptions:** Generate professional copy
- **Blog summaries:** TL;DR generation
- **SEO meta tags:** Auto-generate descriptions
- **Testimonial rephrasing:** Polish client feedback
- **Case study summaries:** Executive summaries
- **Email auto-replies:** Personalized responses
- **Analytics narrative:** Insights from data

### Analytics Tracking
- Page views
- Application submissions
- Contact form submissions
- Sortable application table by score
- AI-generated summary of website performance

## 🐛 Troubleshooting

### Missing Environment Variables
```
FATAL: Missing required environment variables
```
**Solution:**
- Run `npm run test:env` to see which variables are missing
- Get AI_API_KEY from https://platform.openai.com/api-keys
- Get SMTP credentials from https://ethereal.email/
- Update `backend/.env` with all required values

### MongoDB Connection Error
```
Error: MongoDB Connection Error
```
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `backend/.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
- Kill the process: `lsof -ti:5000 | xargs kill -9`
- Or change PORT in `backend/.env`

### Cannot Find Module
```
Error: Cannot find module 'xyz'
```
**Solution:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Three.js Not Loading
**Solution:**
- Check browser console for errors
- Ensure WebGL is supported in browser
- Fallback gradient will show if WebGL unavailable

### Uploads Failing
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```
**Solution:**
- The `uploads/` folder is created automatically
- Check file upload size limits (5MB default)
- Verify file types (PDF, DOC, DOCX, TXT)

### AI API Errors
```
AI generation failed: AI API error (401)
```
**Solution:**
- Verify AI_API_KEY is valid and not expired
- Check OpenAI account has available credits
- Ensure no extra spaces in the API key
- Test the key at: https://platform.openai.com/playground

### Email Send Failures
```
Email delivery failed: Invalid login
```
**Solution:**
- Verify SMTP credentials are correct
- Check Ethereal account is active (they expire after inactivity)
- Create a new Ethereal account if needed: https://ethereal.email/
- For Ethereal, check console for preview URLs even if send fails

## 📝 Demo Workflow

### For Reviewers/Testers:

**Prerequisites:** Ensure you have valid AI_API_KEY and SMTP credentials configured!

1. **Validate Configuration:**
   ```bash
   cd backend
   npm run test:env
   ```
   All checks must pass before proceeding.

2. **Start the app** (see Quick Start above)

3. **Check Health Endpoint:**
   - Visit http://localhost:5000/api/health
   - Verify all services show `"ok"`

4. **Explore Public Site:**
   - Visit http://localhost:3000
   - Navigate through all pages
   - Submit a contact form
   - Check backend console for Ethereal preview URL
   - Apply to a job with a résumé

5. **Access Admin Panel:**
   - Go to http://localhost:3000/admin/login
   - Login: `admin@mastersolis.com` / `admin123`

6. **Test AI Features:**
   - Create a new service (click ✨ AI Generate button)
   - Create a blog post (generate AI SEO description)
   - Rephrase a testimonial
   - Generate case study summary
   - All AI calls are real and will show errors if API key is invalid

7. **Test Application System:**
   - View applications (check scoring and résumé parsing)
   - Check contacts (see AI auto-replies)
   - Verify emails were sent (check console for Ethereal URLs)

5. **Test Résumé System:**
   - Create a test résumé file with:
     - Name and email
     - Skills mentioned in job posting
     - "5 years experience" phrase
   - Upload via Careers page
   - View in Admin → Applications
   - Check score and matched skills
   - Click "View ATS Resume"

## 🎉 Completion Checklist

- ✅ All public pages responsive and functional
- ✅ Three.js hero with fallback
- ✅ Admin login and JWT auth
- ✅ Full CRUD for all entities
- ✅ **Real AI generation** (no mocks - OpenAI GPT-3.5)
- ✅ **Mandatory environment validation** (fail-fast startup)
- ✅ **Real SMTP email sending** (Ethereal.email support)
- ✅ Contact form with AI auto-reply emails
- ✅ Blog with AI summarization and SEO
- ✅ Careers with application system
- ✅ Résumé parsing and scoring
- ✅ ATS-friendly résumé export
- ✅ Skills analysis (matched/missing)
- ✅ Analytics dashboard with AI narrative
- ✅ Health check endpoint (AI + SMTP + MongoDB)
- ✅ Environment validation script (`npm run test:env`)
- ✅ AI-powered seed script
- ✅ Comprehensive README with required setup
- ✅ Clean, accessible UI
- ✅ Error handling and loading states

## 🙏 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the console logs (browser & backend)
3. Ensure all dependencies are installed
4. Verify MongoDB is running

## 📄 License

This project is for demonstration purposes.

---

**Built with ❤️ using React, Node.js, MongoDB, Three.js, and AI**
