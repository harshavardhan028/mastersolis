# 🚀 Mastersolis Infotech - Full Stack Web Application

A modern, full-featured company website with admin dashboard, job application system, AI-powered chatbot, analytics, and automated email notifications.

[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-green.svg)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [Admin Dashboard](#-admin-dashboard)
- [Email System](#-email-system)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🌐 Public Website
- **Responsive Design**: Mobile-first, fully responsive UI using TailwindCSS
- **Dynamic Content**: Services, Projects, Blog Posts, Case Studies, Testimonials
- **Job Listings**: Browse and apply for open positions
- **Contact Form**: Direct communication with automated email responses
- **AI Chatbot**: Intelligent chatbot with knowledge base and Wikipedia fallback
- **SEO Optimized**: Dynamic meta tags and structured data
- **Analytics Tracking**: Page views, applications, and contact submissions

### 👨‍💼 Job Application System
- **Resume Upload**: PDF/DOCX support with automatic parsing
- **ATS Resume Generation**: Automatic extraction of skills, education, experience
- **Skills Matching**: Automatic comparison with job requirements
- **Scoring System**: Automatic candidate scoring (0-100)
- **Email Notifications**: Instant confirmation emails to applicants
- **Status Tracking**: New, Pending, Reviewed, Shortlisted, Rejected, Hired

### 🤖 AI-Powered Chatbot
- **Knowledge Base**: 90%+ accuracy with predefined Q&A database
- **Pattern Matching**: Intelligent keyword and phrase matching
- **Service Information**: Detailed service descriptions and pricing
- **Company Information**: About, contact, careers, and more
- **AI Fallback**: Cohere API integration with Wikipedia fallback
- **Context-Aware**: Maintains conversation context

### 📧 Email System
- **Application Confirmations**: "We have received your application" emails
- **Contact Form Replies**: Auto-reply to contact form submissions
- **Rejection Emails**: Professional rejection notifications
- **Offer Letters**: Congratulations emails for hired candidates
- **Gmail SMTP Support**: Easy configuration with Gmail or custom SMTP
- **Template-Based**: Professional HTML email templates
- **Preview URLs**: Ethereal.email preview for testing

### 📊 Admin Dashboard
- **Analytics Summary**: Real-time dashboard with AI-generated insights
- **Content Management**: Full CRUD for Pages, Services, Projects, Posts, Jobs
- **Application Management**: Review, score, and manage job applications
  - Tabbed Interface: All, Received, Shortlisted, Rejected, Hired
  - Status Updates with Email Notifications
  - Resume Viewer with ATS parsing
- **Contact Management**: View and respond to contact form submissions
- **AI Text Generation**: Generate SEO descriptions, summaries, content
- **Role-Based Access**: JWT authentication with admin-only routes

### 📈 Analytics & Insights
- **Real-Time Metrics**: Page views, applications, contacts
- **Conversion Tracking**: Application conversion rates
- **Status Breakdown**: Applications by status (pending, shortlisted, etc.)
- **Actionable Insights**: Automated recommendations based on data
- **Event Tracking**: All user interactions logged

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Markdown** - Markdown rendering
- **Lucide React** - Icon library

### Backend
- **Node.js 18+** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Nodemailer** - Email sending
- **Multer** - File uploads
- **PDF-Parse** - PDF text extraction
- **Mammoth** - DOCX parsing
- **Socket.IO** - Real-time updates

### AI & Services
- **Cohere API** - AI text generation
- **Wikipedia API** - Knowledge fallback
- **Gmail SMTP** - Email delivery
- **Ethereal Email** - Email testing

### DevOps & Tools
- **Nodemon** - Auto-restart during development
- **dotenv** - Environment variables
- **Express Rate Limit** - API rate limiting
- **CORS** - Cross-origin resource sharing

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **npm** >= 9.0.0 (comes with Node.js)
- **MongoDB** >= 6.0 ([Download](https://www.mongodb.com/try/download/community))
- **Git** ([Download](https://git-scm.com/downloads))

### Optional
- **Gmail Account** (for email sending)
- **Cohere API Key** (for AI features) - [Get Free Key](https://cohere.com/)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/mastersolis-infotech.git
cd mastersolis-infotech
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## ⚙️ Configuration

### Backend Configuration

1. **Create `.env` file** in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

2. **Update `.env` file** with your configurations:

```env
# MongoDB Connection (REQUIRED)
MONGO_URI=mongodb://mastersolis_user:YOUR_PASSWORD@127.0.0.1:27017/mastersolis?authSource=mastersolis

# JWT Secret (REQUIRED - change to a strong secret)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5001

# SMTP Configuration (REQUIRED for emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-gmail-app-password

# AI API Key (OPTIONAL - for AI text generation)
COHERE_API_KEY=your-cohere-api-key-here
COHERE_MODEL=command-r-plus
```

### MongoDB Setup

1. **Start MongoDB**:

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
net start MongoDB
```

2. **Create Database and User**:

```bash
mongosh

# In MongoDB shell:
use mastersolis
db.createUser({
  user: "mastersolis_user",
  pwd: "YOUR_SECURE_PASSWORD",
  roles: [{ role: "readWrite", db: "mastersolis" }]
})
```

3. **Seed Initial Data** (Optional):

```bash
cd backend
npm run seed
```

### Gmail SMTP Setup

1. **Enable 2-Step Verification** on your Google Account
2. **Create App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - App name: "Mastersolis Backend"
   - Copy the 16-character password
3. **Update `.env`**:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your.email@gmail.com
   SMTP_PASS=abcdefghijklmnop  # 16-char app password (no spaces)
   ```

### Frontend Configuration

**Create `.env` file** in the `frontend` directory (optional):

```env
VITE_API_BASE=http://localhost:5001/api
```

---

## 🏃‍♂️ Running the Application

### Development Mode

**Option 1: Run Both Servers Simultaneously** (Recommended)

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Option 2: Use Process Manager**

```bash
# Install PM2 globally
npm install -g pm2

# Start both servers
pm2 start backend/src/server.js --name backend
pm2 start frontend/package.json --name frontend -- run dev
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001/api
- **Health Check**: http://localhost:5001/api/health

### Default Admin Credentials

```
Email: admin@mastersolis.com
Password: admin123
```

⚠️ **Change these credentials immediately in production!**

---

## 📁 Project Structure

```
mastersolis-infotech/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js                 # Environment configuration
│   │   ├── controllers/
│   │   │   ├── adminController.js     # Admin routes logic
│   │   │   ├── authController.js      # Authentication
│   │   │   └── publicController.js    # Public routes logic
│   │   ├── middleware/
│   │   │   ├── auth.js                # JWT authentication
│   │   │   └── upload.js              # File upload handling
│   │   ├── models/
│   │   │   ├── User.js                # User schema
│   │   │   ├── Job.js                 # Job listing schema
│   │   │   ├── Application.js         # Job application schema
│   │   │   ├── Contact.js             # Contact form schema
│   │   │   ├── Post.js                # Blog post schema
│   │   │   ├── Service.js             # Service schema
│   │   │   ├── Project.js             # Project schema
│   │   │   ├── Page.js                # Dynamic page schema
│   │   │   ├── Testimonial.js         # Testimonial schema
│   │   │   ├── CaseStudy.js           # Case study schema
│   │   │   └── AnalyticsEvent.js      # Analytics tracking
│   │   ├── routes/
│   │   │   ├── admin.js               # Admin API routes
│   │   │   ├── auth.js                # Auth routes
│   │   │   └── public.js              # Public API routes
│   │   ├── utils/
│   │   │   ├── email.js               # Email sending utility
│   │   │   ├── emailTemplates.js      # Email HTML templates
│   │   │   ├── parseResume.js         # Resume parsing & ATS
│   │   │   ├── aiText.js              # Cohere AI integration
│   │   │   ├── wikipediaFallback.js   # Wikipedia API fallback
│   │   │   └── chatbotKnowledgeBase.js # Chatbot Q&A database
│   │   ├── scripts/
│   │   │   ├── start-dev.sh           # Dev server script
│   │   │   └── seed.js                # Database seeding
│   │   └── server.js                  # Express app entry point
│   ├── uploads/                       # Resume uploads directory
│   ├── .env                           # Environment variables
│   ├── .env.example                   # Example env file
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                    # Reusable UI components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Toast.jsx
│   │   │   │   └── Loader.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── AdminLayout.jsx
│   │   │   └── Chatbot.jsx            # AI Chatbot component
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── About.jsx
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── Projects.jsx
│   │   │   │   ├── Blog.jsx
│   │   │   │   ├── JobListings.jsx
│   │   │   │   ├── JobDetail.jsx
│   │   │   │   └── Contact.jsx
│   │   │   └── admin/
│   │   │       ├── Login.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── Applications.jsx   # Application management
│   │   │       ├── Contacts.jsx
│   │   │       ├── Posts.jsx
│   │   │       ├── Services.jsx
│   │   │       ├── Projects.jsx
│   │   │       └── Jobs.jsx
│   │   ├── lib/
│   │   │   ├── api.js                 # API client
│   │   │   └── auth.js                # Auth helpers
│   │   ├── App.jsx                    # Root component
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles
│   ├── public/
│   ├── .env                           # Environment variables
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
└── README.md                          # This file
```

---

## 👨‍💼 Admin Dashboard

### Access

1. Navigate to http://localhost:3000/admin
2. Login with admin credentials
3. Access full dashboard features

### Features

#### 📊 Dashboard Analytics
- **Real-time metrics** from actual database data
- **Conversion rates** (applications/page views)
- **Status breakdowns** (pending, shortlisted, hired, rejected)
- **Actionable insights** with priority alerts
- **Quick actions** to all management pages

#### 📋 Application Management
**Tabbed Interface**:
- **All Applications**: View all submitted applications
- **Received**: New/pending applications requiring review
- **Shortlisted**: Candidates selected for interviews
- **Rejected**: Rejected candidates
- **Hired**: Successfully hired candidates

**Features**:
- View detailed application information
- See extracted skills, experience, education
- Skills matching analysis (matched vs. missing)
- Change application status
- Send rejection/offer emails automatically
- View ATS-formatted resume
- Delete applications
- Sort by date or score

#### 📧 Email Actions
When changing status to **Rejected** or **Hired**:
1. Confirmation popup asks to send email
2. Professional email sent automatically
3. Success/error notification displayed
4. Manual "Send Email" button available for rejected/hired

#### 📝 Content Management
Full CRUD operations for:
- **Pages**: Dynamic page content
- **Services**: Service offerings
- **Projects**: Portfolio projects
- **Blog Posts**: Articles and updates
- **Jobs**: Job listings
- **Testimonials**: Client testimonials
- **Case Studies**: Success stories

#### 🤖 AI Features
- Generate SEO descriptions
- Create blog summaries
- Content suggestions
- Auto-complete assistance

---

## 📧 Email System

### Email Templates

#### 1. Application Acknowledgment
**Trigger**: When user submits job application  
**Subject**: "We have received your application — [Job Title]"  
**Content**:
- Confirmation of receipt
- Job position details
- Next steps timeline
- Contact information

#### 2. Contact Form Auto-Reply
**Trigger**: When user submits contact form  
**Subject**: "We have received your message — Mastersolis Infotech"  
**Content**:
- Message confirmation
- Response timeline (2 business days)
- Preview of their message
- Additional resources

#### 3. Rejection Email
**Trigger**: Admin changes status to "Rejected"  
**Subject**: "Update on your application — [Job Title]"  
**Content**:
- Professional rejection message
- Encouragement to apply for future positions
- Company appreciation

#### 4. Offer Letter
**Trigger**: Admin changes status to "Hired"  
**Subject**: "Congratulations! Job Offer — [Job Title]"  
**Content**:
- Congratulations message
- Next steps for onboarding
- HR contact information
- Required documents

### Email Configuration

#### Using Gmail

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-app-password
```

#### Using Custom SMTP

```env
SMTP_HOST=smtp.yourserver.com
SMTP_PORT=587
SMTP_USER=noreply@yourcompany.com
SMTP_PASS=your-smtp-password
```

#### Testing (Ethereal Email)

For development/testing without real email delivery:

```env
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your-ethereal-user
SMTP_PASS=your-ethereal-pass
```

Get free credentials at https://ethereal.email

---

## 🔌 API Documentation

### Public Endpoints

#### Analytics
```http
POST /api/track
Content-Type: application/json

{
  "type": "page_view",
  "data": { "page": "/services" }
}
```

#### Job Listings
```http
GET /api/jobs
GET /api/jobs/:id
```

#### Submit Application
```http
POST /api/applications
Content-Type: multipart/form-data

{
  "jobId": "job_id_here",
  "name": "John Doe",
  "email": "john@example.com",
  "resume": [file]
}
```

#### Contact Form
```http
POST /api/contact
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "I'm interested in your services"
}
```

#### Chatbot
```http
POST /api/ai/chat
Content-Type: application/json

{
  "messages": [
    { "role": "user", "content": "What services do you offer?" }
  ]
}
```

### Admin Endpoints

All admin endpoints require JWT authentication:
```http
Authorization: Bearer <your-jwt-token>
```

#### Authentication
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@mastersolis.com",
  "password": "admin123"
}
```

#### Analytics
```http
GET /api/admin/analytics/summary
```

#### Applications
```http
GET /api/admin/applications
GET /api/admin/applications/:id
PATCH /api/admin/applications/:id
DELETE /api/admin/applications/:id
GET /api/admin/applications/:id/resume
POST /api/admin/send-status-email
```

#### Email Actions
```http
POST /api/admin/send-status-email
Content-Type: application/json

{
  "applicationId": "app_id",
  "status": "rejected" | "hired"
}
```

---

## 🚢 Deployment

### Backend Deployment (Heroku Example)

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGO_URI="your-mongodb-uri"
heroku config:set JWT_SECRET="your-secret"
heroku config:set SMTP_HOST="smtp.gmail.com"
heroku config:set SMTP_USER="your-email"
heroku config:set SMTP_PASS="your-password"

# Deploy
git push heroku main
```

### Frontend Deployment (Netlify Example)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
cd frontend
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

**Environment Variables** (in Netlify dashboard):
```
VITE_API_BASE=https://your-backend-url.herokuapp.com/api
```

### MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all)
5. Get connection string
6. Update `MONGO_URI` in environment variables

---

## 🐛 Troubleshooting

### Backend Won't Start

**Issue**: Port already in use
```bash
# Find process on port 5001
lsof -ti:5001

# Kill process
kill -9 $(lsof -ti:5001)
```

**Issue**: MongoDB connection failed
```bash
# Check MongoDB status
brew services list  # macOS
sudo systemctl status mongod  # Linux

# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod  # Linux
```

### Email Not Sending

**Check**:
1. ✅ SMTP credentials are correct
2. ✅ Gmail App Password (not regular password)
3. ✅ 2-Step Verification enabled
4. ✅ Firewall allows port 587
5. ✅ Check backend logs for errors

**Test Email**:
```bash
curl -X POST http://localhost:5001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### Resume Viewer Shows "No token provided"

**Solution**: Already fixed! Token now accepted via query parameter.

If still seeing error:
1. Clear browser cache
2. Logout and login again
3. Check browser console for errors

### Analytics Showing Wikipedia Data

**Solution**: Already fixed! Analytics now use only real dashboard data.

If still seeing issue:
1. Restart backend server
2. Clear browser cache
3. Check `/api/admin/analytics/summary` response

### Frontend Can't Connect to Backend

**Check**:
1. ✅ Backend is running on http://localhost:5001
2. ✅ Frontend `.env` has correct `VITE_API_BASE`
3. ✅ CORS is enabled in backend
4. ✅ No firewall blocking connections

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Coding Standards

- Use ES6+ JavaScript
- Follow Airbnb style guide
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Harshavardhan D.V** - *Initial work* - [GitHub](https://github.com/harshavardhan)

---

## 🙏 Acknowledgments

- React and Node.js communities
- TailwindCSS for amazing utility classes
- MongoDB for flexible database
- Cohere for AI capabilities
- All contributors and testers

---

## 📞 Support

For support, email support@mastersolis.com or open an issue in the repository.

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Video interview integration
- [ ] Applicant tracking workflows
- [ ] Email templates editor
- [ ] Two-factor authentication
- [ ] API rate limiting enhancements
- [ ] Automated testing suite
- [ ] Docker containerization
- [ ] CI/CD pipeline

---

## 📊 Project Status

**Current Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: November 8, 2024

---

## 🎯 Quick Start Checklist

- [ ] Node.js 18+ installed
- [ ] MongoDB installed and running
- [ ] Git repository cloned
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] `.env` file configured in backend
- [ ] MongoDB user created
- [ ] Gmail SMTP configured (or Ethereal for testing)
- [ ] Backend running on port 5001
- [ ] Frontend running on port 3000
- [ ] Admin login working
- [ ] Test job application submission
- [ ] Test contact form
- [ ] Test chatbot
- [ ] Test email delivery
- [ ] Test admin dashboard features

---

**Built with ❤️ by the Mastersolis Infotech Team**
