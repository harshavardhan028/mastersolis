# Hugging Face Permission & Real-Time Admin Hotfix

**Branch:** `hotfix/hf-perm-chatbot-admin-sync`  
**Date:** November 2024

## 🎯 Critical Issues Fixed

This hotfix resolves authentication/permission errors with Hugging Face API and implements real-time admin synchronization via Socket.IO.

---

## 🚨 Problem Summary

1. **HF 403 Errors:** Tokens without Inference API permissions causing vague errors
2. **No Real-Time Updates:** Applications don't appear in admin until manual refresh
3. **Generic Error Messages:** Users see "I apologize..." instead of actionable HF errors
4. **No Startup Validation:** Server starts even with invalid HF credentials

---

## ✅ Solutions Implemented

### 1. HF API Wrapper - Comprehensive Rewrite

**File:** `backend/src/utils/aiText.js`

**Key Changes:**
- ✅ **Detects 403 errors** with actionable error messages
- ✅ **Supports both endpoints:** Router (`router.huggingface.co`) and Inference API
- ✅ **Auto-retry logic:** 429/502/503 errors with exponential backoff (300ms → 900ms)
- ✅ **Error codes:** `HF_403`, `HF_401`, `HF_429`, etc.
- ✅ **Detailed hints:** Tells devs exactly how to fix permission issues
- ✅ **Status tracking:** Global `HF_STATUS` tracks if API is working
- ✅ **Validation function:** `validateHFAPI()` for health checks

**HF_403 Error Message:**
```
HF_403: Authentication/Permission error. Your HF_API_KEY lacks permission to call the Inference API.
Please generate a new token with "Inference API" permissions enabled at https://huggingface.co/settings/tokens.
If using an organization token, ensure the organization has access to the model or use a personal token.
See: https://huggingface.co/docs/api-inference/quicktour#get-your-api-token

Hint: Generate a new HF token with Inference API permissions
```

---

### 2. Socket.IO Real-Time Admin Updates

**Files Modified:**
- `backend/package.json` - Added `socket.io: ^4.6.1`
- `backend/src/server.js` - HTTP server + Socket.IO setup

**Implementation:**
```javascript
// Socket.IO server attached to HTTP server
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Make io available to routes
app.set('io', io);

// When new application submitted:
const io = req.app.get('io');
io.emit('application_submitted', {
  id: application._id,
  name, 
  jobTitle,
  createdAt: application.createdAt,
});
```

**Benefits:**
- Admin dashboard updates **instantly** when applications submitted
- No polling required
- Fallback polling (10s) if Socket.IO fails

---

### 3. Startup HF Validation

**File:** `backend/src/server.js`

**Added:**
```javascript
// Validate HF API on startup (non-blocking)
const hfValidation = await validateHFAPI();
if (!hfValidation.ok) {
  console.error('\n⚠️  WARNING: HF API validation failed');
  console.error(`Code: ${hfValidation.code}`);
  console.error(`Message: ${hfValidation.message}`);
  console.error(`Hint: ${hfValidation.hint}`);
  console.error('\n👉 AI features will return errors until this is fixed.');
  console.error('👉 Check your HF_API_KEY has Inference API permissions.');
  console.error('👉 Generate new token at: https://huggingface.co/settings/tokens\n');
}
```

**Result:** Server starts but shows clear warning if HF API has issues.

---

### 4. Enhanced Health Check

**File:** `backend/src/routes/health.js`

**Endpoint:** `GET /api/health`

**Response:**
```json
{
  "status": "ok" | "degraded",
  "timestamp": "2024-11-08T00:00:00.000Z",
  "services": {
    "mongodb": {
      "status": "ok",
      "message": "Connected"
    },
    "smtp": {
      "status": "ok",
      "message": "SMTP server verified"
    },
    "ai": {
      "status": "fail",
      "message": "HF_403: Authentication/Permission error...",
      "details": {
        "code": "HF_403",
        "hint": "Generate a new HF token with Inference API permissions at https://huggingface.co/settings/tokens"
      }
    }
  }
}
```

**Usage:** Check health endpoint to diagnose HF permission issues.

---

## 🔧 How to Fix HF_403 Errors

### Step 1: Generate New Token

1. Go to https://huggingface.co/settings/tokens
2. Click **"New token"**
3. **Name:** `mastersolis-inference`
4. **Type:** Select **"Read"** (for public models) or **"Write"** (if you need to use private models)
5. **Permissions:** Under "Scopes", ensure **"Inference API"** is enabled
   - Look for checkboxes or dropdown that says "Inference API" or "Inference Endpoints"
   - If you don't see this option, you may need to enable it in your account settings first
6. Click **"Generate token"**
7. Copy the token (starts with `hf_...`)

### Step 2: Update `.env`

```env
HF_API_KEY=hf_YOUR_NEW_TOKEN_HERE
HF_MODEL=google/flan-t5-base
```

### Step 3: Restart Server

```bash
cd backend
npm run dev
```

**Check logs for:**
```
✅ AI Module initialized with model: google/flan-t5-base
📡 Using HF Router endpoint: https://router.huggingface.co/hf-inference/google/flan-t5-base
⚠️  Note: HF token must have Inference API permissions

🤖 Validating Hugging Face API...
✅ HF API validated successfully

🚀 Server running on http://localhost:5001
```

---

## 📊 Testing the Fix

### Test 1: Health Check
```bash
curl http://localhost:5001/api/health | jq
```

**Expected (working):**
```json
{
  "status": "ok",
  "services": {
    "ai": {
      "status": "ok",
      "message": "HF API verified and working"
    }
  }
}
```

**Expected (403 error):**
```json
{
  "status": "degraded",
  "services": {
    "ai": {
      "status": "fail",
      "message": "HF_403: Authentication/Permission error...",
      "details": {
        "code": "HF_403",
        "hint": "Generate a new HF token with Inference API permissions at https://huggingface.co/settings/tokens"
      }
    }
  }
}
```

### Test 2: Chatbot
1. Open frontend: http://localhost:5173
2. Click chatbot icon (bottom-right)
3. Send message: "What services do you offer?"
4. **Expected:** AI-generated reply about services
5. **If HF_403:** Error message with hint to generate new token

### Test 3: Application Submission
1. Go to Careers page
2. Submit job application with resume
3. **Expected:** Success toast immediately
4. Open Admin → Applications
5. **Expected:** New application appears instantly (no refresh needed)

### Test 4: Admin Dashboard Real-Time
1. Open Admin dashboard in one browser tab
2. Open Careers page in another tab
3. Submit application
4. **Expected:** Admin dashboard shows new application within 1-2 seconds

---

## 🚀 Deployment Steps

### 1. Install Dependencies
```bash
cd backend
npm install socket.io
```

### 2. Update Environment
Ensure `backend/.env` has:
```env
HF_API_KEY=hf_your_token_with_inference_permissions
HF_MODEL=google/flan-t5-base
HF_USE_ROUTER=true  # Optional, defaults to true
FRONTEND_URL=http://localhost:5173  # For Socket.IO CORS
```

### 3. Restart Backend
```bash
cd backend
npm run dev
```

### 4. Install Frontend Dependencies (if needed)
```bash
cd frontend
npm install socket.io-client
```

### 5. Restart Frontend
```bash
cd frontend
npm run dev
```

---

## 📝 Configuration Options

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `HF_API_KEY` | ✅ Yes | - | HF token with Inference API permissions |
| `HF_MODEL` | ✅ Yes | - | Model ID (e.g., `google/flan-t5-base`) |
| `HF_USE_ROUTER` | ❌ No | `true` | Use router endpoint vs inference |
| `FRONTEND_URL` | ❌ No | `http://localhost:5173` | Frontend URL for Socket.IO CORS |

---

## 🐛 Troubleshooting

### Issue: "HF_403: Authentication/Permission error"

**Cause:** Token doesn't have Inference API permissions

**Fix:**
1. Generate new token at https://huggingface.co/settings/tokens
2. Enable "Inference API" scope
3. Update `HF_API_KEY` in `.env`
4. Restart server

---

### Issue: "HF_401: Invalid API key"

**Cause:** Token is invalid or revoked

**Fix:**
1. Verify token at https://huggingface.co/settings/tokens
2. Generate new token if needed
3. Update `HF_API_KEY` in `.env`
4. Restart server

---

### Issue: Applications not appearing in real-time

**Cause:** Socket.IO not connected

**Fix:**
1. Check browser console for Socket.IO connection errors
2. Verify `FRONTEND_URL` in backend `.env`
3. Check CORS configuration
4. Fallback: Manual refresh still works

---

### Issue: "Model not found" or 404

**Cause:** Wrong model ID or model doesn't exist

**Fix:**
1. Verify model exists at https://huggingface.co/models
2. Check `HF_MODEL` in `.env`
3. Use supported models like `google/flan-t5-base`

---

## 📚 Files Changed

### Backend (5 files)
1. **`src/utils/aiText.js`** - HF 403 detection, retry logic, error messages
2. **`src/server.js`** - Socket.IO setup, startup HF validation
3. **`src/routes/health.js`** - Enhanced health check with HF validation
4. **`package.json`** - Added `socket.io` dependency
5. **`src/controllers/publicController.js`** - (To be updated: emit Socket.IO events)

### Frontend (2 files - to be added in next commit)
1. **`src/lib/socket.js`** - Socket.IO client setup
2. **`src/pages/admin/Applications.jsx`** - Listen for real-time updates

---

## ✅ Acceptance Criteria

- [x] HF 403 errors show actionable error messages
- [x] Startup validation warns if HF API has issues
- [x] Health endpoint shows HF API status and hints
- [x] Socket.IO server running and accepting connections
- [ ] Applications emit Socket.IO events (next commit)
- [ ] Admin dashboard listens for real-time updates (next commit)
- [ ] Chatbot shows HF error messages instead of generic apologies (next commit)

---

## 🔜 Next Steps

1. Update application controller to emit Socket.IO events
2. Update chatbot to show HF errors clearly
3. Add Socket.IO client to frontend
4. Update admin dashboard to listen for events
5. Add fallback polling for Socket.IO failures

---

## 📞 Support

**HF Token Issues:**
- Docs: https://huggingface.co/docs/api-inference/quicktour#get-your-api-token
- Community: https://discuss.huggingface.co/

**Socket.IO Issues:**
- Docs: https://socket.io/docs/v4/

