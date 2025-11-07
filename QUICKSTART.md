# ⚡ Quick Start Guide

Get the Mastersolis Infotech platform running in **under 10 minutes**.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** v18+ installed ([Download](https://nodejs.org/))
- [ ] **MongoDB** installed and running ([Download](https://www.mongodb.com/try/download/community))
- [ ] **Terminal** access
- [ ] **Text editor** for editing `.env` files

---

## 🚀 Step-by-Step Setup

### Step 1: Get Required API Credentials

You need two sets of credentials. Get them now:

#### 1a. OpenAI API Key (Required)

1. Visit: **https://platform.openai.com/api-keys**
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-...`)
5. **Save it somewhere** - you'll need it in Step 4

💡 **Tip:** OpenAI gives free credits for new accounts. You need ~$0.10 for seeding.

#### 1b. SMTP Credentials - FREE (Required)

1. Visit: **https://ethereal.email/create**
2. Click **"Create Ethereal Account"**
3. Note down these 4 values:
   - `Host` (smtp.ethereal.email)
   - `Port` (587)
   - `Username` (your.email@ethereal.email)
   - `Password` (generated password)
4. **Keep this tab open** - you'll need these in Step 4

💡 **Tip:** Ethereal is a fake SMTP service for testing. Emails are captured but not sent to real inboxes.

---

### Step 2: Clone and Install Dependencies

```bash
# Navigate to project directory
cd /Users/harshavardhan.d.v/atria_hack

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to project root
cd ..
```

⏱️ **Time:** ~2 minutes

---

### Step 3: Start MongoDB

Open a **new terminal window** and run:

```bash
mongod
```

Keep this terminal running. You should see:
```
[initandlisten] waiting for connections on port 27017
```

💡 **Alternative:** If using MongoDB Atlas (cloud), skip this and update `MONGO_URI` in Step 4.

⏱️ **Time:** 30 seconds

---

### Step 4: Configure Environment Variables

#### Backend Configuration

```bash
cd backend

# Copy example file
cp .env.example .env

# Open .env in your text editor
nano .env   # or: code .env, vim .env, etc.
```

**Edit these lines** with your actual credentials from Step 1:

```env
MONGO_URI=mongodb://localhost:27017/mastersolis
JWT_SECRET=change-this-to-a-random-secret-string
PORT=5000

# Paste your Ethereal credentials from Step 1b
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your.actual@ethereal.email
SMTP_PASS=your-actual-ethereal-password

# Paste your OpenAI key from Step 1a
AI_API_KEY=sk-your-actual-openai-api-key-here
```

**Save and close** the file.

#### Frontend Configuration

```bash
cd ../frontend

# Copy example file
cp .env.example .env

# Open .env
nano .env
```

**Verify this line** (usually already correct):

```env
VITE_API_BASE=http://localhost:5000/api
```

**Save and close** the file.

⏱️ **Time:** 2 minutes

---

### Step 5: Validate Configuration

```bash
cd ../backend

# Run the environment checker
npm run test:env
```

**Expected output:**
```
🔍 Checking environment variables...

✅ MONGO_URI
✅ JWT_SECRET
✅ AI_API_KEY
✅ SMTP_HOST
✅ SMTP_PORT
✅ SMTP_USER
✅ SMTP_PASS

✅ All required environment variables are set!
```

❌ **If you see errors:**
- Double-check you pasted the correct values
- Ensure no extra spaces before/after values
- Verify AI_API_KEY starts with `sk-`

⏱️ **Time:** 10 seconds

---

### Step 6: Seed the Database

This creates sample data including admin account.

```bash
# Still in backend directory
npm run seed
```

**Expected output:**
```
🌱 Seeding database with AI-generated content...
⚠️  This requires a valid AI_API_KEY and may take 1-2 minutes.

✅ Admin user created
   Email: admin@mastersolis.com
   Password: admin123

Generating service descriptions via AI...
✅ Services created with AI descriptions
✅ Projects created
Generating blog post summaries and SEO via AI...
✅ Blog posts created with AI summaries and SEO
Generating testimonials via AI...
✅ Testimonials created with AI rephrasing
✅ Jobs created
✅ Pages created
Generating case study summaries via AI...
✅ Case studies created with AI summaries

✨ Seeding completed successfully!
```

💡 **Note:** This makes real AI API calls and may take 1-2 minutes.

⏱️ **Time:** 1-2 minutes

---

### Step 7: Start the Application

Open **two terminal windows**:

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

**Wait for:**
```
✅ All required environment variables present
MongoDB connected successfully
Server running on port 5000
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

**Wait for:**
```
VITE v5.x.x ready in XXX ms

➜  Local:   http://localhost:3000/
```

⏱️ **Time:** 30 seconds

---

### Step 8: Verify Everything Works

#### 8a. Check Health Endpoint

Open browser and visit:
```
http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "status": "ok",
  "timestamp": "2024-11-07T11:01:00.000Z",
  "services": {
    "mongo": "ok",
    "ai": "ok",
    "smtp": "ok"
  }
}
```

✅ All services should show `"ok"`

#### 8b. Visit Public Site

```
http://localhost:3000
```

You should see:
- ✅ Animated 3D hero section
- ✅ Navigation menu
- ✅ Services, About, Projects, Blog, Careers, Contact links

#### 8c. Test Admin Login

```
http://localhost:3000/admin/login
```

**Login credentials:**
- Email: `admin@mastersolis.com`
- Password: `admin123`

You should see the admin dashboard with analytics.

⏱️ **Time:** 1 minute

---

## 🎉 Success! You're All Set

### What to Do Next

**Test AI Features:**
1. Go to Admin → Services
2. Click "Add New"
3. Enter a service name
4. Click **✨ AI Generate** - real AI generates description
5. Save

**Test Email Features:**
1. Go to public Contact page: http://localhost:3000/contact
2. Fill and submit the form
3. Check backend terminal for:
   ```
   📧 Email sent successfully
   Preview URL: https://ethereal.email/message/xxxxx
   ```
4. Click the preview URL to see the email

**Explore Admin Features:**
- Dashboard - Analytics overview
- Services - CRUD with AI descriptions
- Projects - Portfolio management
- Blog Posts - AI summaries & SEO
- Testimonials - AI rephrasing
- Jobs - Applicant tracking
- Applications - Resume scoring & parsing
- Contacts - Form submissions
- Case Studies - AI summaries
- Pages - Dynamic content blocks

---

## 🐛 Troubleshooting

### "Missing required environment variables"
→ Run `npm run test:env` to see which ones  
→ Double-check values in `backend/.env`

### "MongoDB connection error"
→ Ensure `mongod` is running in a terminal  
→ Check if port 27017 is free

### "AI API error (401)"
→ Verify OpenAI API key is valid  
→ Check account has available credits  
→ Test at: https://platform.openai.com/playground

### "Email delivery failed"
→ Check Ethereal credentials are correct  
→ Create new account at: https://ethereal.email/

### "Port 3000 already in use"
→ Kill existing process: `lsof -ti:3000 | xargs kill`  
→ Or change port in `frontend/vite.config.js`

### "Port 5000 already in use"
→ Kill existing process: `lsof -ti:5000 | xargs kill`  
→ Or change PORT in `backend/.env`

---

## 📚 Next Steps

- **Full Documentation:** See [README.md](./README.md)
- **API Documentation:** See [backend/README.md](./backend/README.md)
- **Change Log:** See [CHANGES.md](./CHANGES.md)

---

## ⏱️ Total Time Estimate

| Step | Time |
|------|------|
| Get API credentials | 3 min |
| Install dependencies | 2 min |
| Start MongoDB | 30 sec |
| Configure .env files | 2 min |
| Validate config | 10 sec |
| Seed database | 1-2 min |
| Start app | 30 sec |
| Verify | 1 min |
| **TOTAL** | **~10 min** |

---

## 🔑 Important Credentials

**Admin Login:**
- Email: `admin@mastersolis.com`
- Password: `admin123`

**Public URLs:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health Check: http://localhost:5000/api/health

**Required API Keys:**
- OpenAI: https://platform.openai.com/api-keys
- Ethereal SMTP: https://ethereal.email/create

---

## 💡 Pro Tips

1. **Keep 3 terminals open:**
   - Terminal 1: MongoDB (`mongod`)
   - Terminal 2: Backend (`npm run dev`)
   - Terminal 3: Frontend (`npm run dev`)

2. **Check backend logs** for Ethereal email preview URLs

3. **Use `npm run test:env`** before starting if you change .env

4. **Ethereal accounts expire** after 10 days of inactivity - just create a new one

5. **OpenAI free credits expire** - add payment method if needed

---

**Need help?** Check the troubleshooting section above or review the full README.md for detailed documentation.
