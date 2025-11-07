# 🔧 Troubleshooting Guide

Quick fixes for common MongoDB and application issues.

---

## 🚀 Quick Diagnostic Commands

Run these in order when you encounter issues:

```bash
cd backend

# 1. Check all environment variables
npm run test:env

# 2. Check MongoDB status
npm run check:mongo

# 3. Test MongoDB connection
npm run test:mongo

# 4. If connection fails, auto-fix MONGO_URI
npm run quickfix:mongo

# 5. Check API health (server must be running)
curl http://localhost:5000/api/health
```

---

## 📊 Available Diagnostic Scripts

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `npm run test:env` | Validates all environment variables | Before starting server |
| `npm run check:mongo` | Checks MongoDB installation & status | MongoDB connection issues |
| `npm run test:mongo` | Full CRUD test on MongoDB | Verify database access |
| `npm run quickfix:mongo` | Auto-fixes common MONGO_URI issues | Connection string errors |
| `npm run fix:mongo` | Interactive MONGO_URI setup | First-time setup |
| `npm run seed` | Populates database with sample data | After fixing MongoDB |
| `npm run dev` | Starts development server | Normal operation |

---

## ❌ Common Errors & Solutions

### 1. "Missing required environment variables"

**Error:**
```
❌ FATAL: Missing required environment variables:
   AI_API_KEY
```

**Solution:**
```bash
# Check which variables are missing
npm run test:env

# Edit .env file
nano backend/.env

# Add missing variables:
AI_API_KEY=sk-your-key-here
SMTP_USER=your.email@ethereal.email
SMTP_PASS=your-password

# Verify fix
npm run test:env
```

---

### 2. "Cannot read properties of undefined (reading 'replace')"

**Cause:** MONGO_URI is not defined in .env

**Solution:**
```bash
# Create .env from example
cd backend
cp .env.example .env

# Edit and add MONGO_URI
nano .env

# For local MongoDB without auth:
MONGO_URI=mongodb://127.0.0.1:27017/mastersolis

# For local MongoDB with auth:
MONGO_URI=mongodb://username:password@127.0.0.1:27017/mastersolis?authSource=mastersolis
```

---

### 3. "getaddrinfo ENOTFOUND 123rss" or similar hostname errors

**Cause:** Password in MONGO_URI contains special characters (like `@`) that weren't URL-encoded

**Solution:**
```bash
# Auto-fix automatically
npm run quickfix:mongo

# This will:
# - Detect the issue
# - URL-encode the password
# - Update .env
# - Test the connection
# - Create a backup (.env.backup)
```

**Manual Fix:**
```javascript
// If password is: Pass@123
// URL-encode it to: Pass%40123

// Before:
MONGO_URI=mongodb://user:Pass@123@127.0.0.1:27017/db?authSource=db

// After:
MONGO_URI=mongodb://user:Pass%40123@127.0.0.1:27017/db?authSource=db
```

---

### 4. "Authentication failed"

**Error:**
```
MongoServerError: Authentication failed
```

**Solutions:**

**A. Check if user exists:**
```bash
# Connect as admin
mongosh "mongodb://admin:AdminPass@127.0.0.1:27017/?authSource=admin"

# Switch to your database
use mastersolis

# List users
db.getUsers()

# If user doesn't exist, create it
db.createUser({
  user: "mastersolis_user",
  pwd: "YourPassword123!",
  roles: [{ role: "readWrite", db: "mastersolis" }]
})
```

**B. Verify credentials:**
```bash
# Make sure .env has correct username/password
cat backend/.env | grep MONGO_URI

# Test manually
mongosh "mongodb://mastersolis_user:YourPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis"
```

**C. Check authSource:**
```bash
# authSource should match the database where the user was created
# Usually same as database name

MONGO_URI=mongodb://user:pass@127.0.0.1:27017/mastersolis?authSource=mastersolis
                                                          ↑ database    ↑ where user exists
```

---

### 5. "connect ECONNREFUSED 127.0.0.1:27017"

**Cause:** MongoDB is not running

**Solution:**
```bash
# Check if MongoDB is running
brew services list | grep mongo

# If stopped, start it
brew services start mongodb-community@7.0

# Verify it's listening
lsof -nP -iTCP:27017 -sTCP:LISTEN

# Check logs for errors
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

---

### 6. "AI generation failed: AI API error (401)"

**Cause:** Invalid or expired AI_API_KEY

**Solution:**
```bash
# 1. Get a new API key
# Visit: https://platform.openai.com/api-keys

# 2. Update .env
nano backend/.env

# 3. Paste new key
AI_API_KEY=sk-your-new-key-here

# 4. Test
npm run test:env

# 5. Restart server
npm run dev
```

---

### 7. "Email delivery failed: Invalid login"

**Cause:** SMTP credentials are incorrect or expired

**Solution:**
```bash
# 1. Create new Ethereal account
# Visit: https://ethereal.email/create

# 2. Update .env with NEW credentials
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=new.account@ethereal.email
SMTP_PASS=new-password-here

# 3. Restart server
npm run dev
```

---

### 8. "MongoDB connected successfully" but seed fails

**Cause:** User doesn't have write permissions

**Solution:**
```bash
# Connect as admin
mongosh "mongodb://admin:AdminPass@127.0.0.1:27017/?authSource=admin"

# Switch to your database
use mastersolis

# Drop existing user
db.dropUser("mastersolis_user")

# Recreate with correct permissions
db.createUser({
  user: "mastersolis_user",
  pwd: "YourPassword123!",
  roles: [
    { role: "readWrite", db: "mastersolis" },
    { role: "dbAdmin", db: "mastersolis" }  // For creating indexes
  ]
})

# Update .env if password changed
# Then retry seed
npm run seed
```

---

### 9. "Port 5000 already in use"

**Solution:**
```bash
# Find process using port 5000
lsof -ti:5000

# Kill it
lsof -ti:5000 | xargs kill

# Or change port in .env
PORT=5001

# Restart
npm run dev
```

---

### 10. "MODULE_NOT_FOUND" errors

**Cause:** Dependencies not installed

**Solution:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd ../frontend
rm -rf node_modules package-lock.json
npm install

# Restart
cd ../backend
npm run dev
```

---

## 🔍 Advanced Debugging

### View MongoDB Logs in Real-Time

```bash
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

### Check MongoDB Configuration

```bash
cat /opt/homebrew/etc/mongod.conf
```

### List All Databases

```bash
mongosh --eval "show dbs"
```

### Check Collection Counts

```bash
mongosh mastersolis --eval "
  db.getCollectionNames().forEach(col => {
    print(col + ': ' + db[col].countDocuments())
  })
"
```

### Test AI API Directly

```bash
# Test OpenAI API
curl https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AI_API_KEY" \
  -d '{
    "model": "gpt-3.5-turbo",
    "messages": [{"role": "user", "content": "Hello"}],
    "max_tokens": 10
  }'
```

### Test SMTP Directly

```bash
# Install swaks if needed: brew install swaks

swaks --to test@example.com \
  --from your@ethereal.email \
  --server smtp.ethereal.email:587 \
  --auth \
  --auth-user your.user@ethereal.email \
  --auth-password your-password
```

---

## 🆘 Still Having Issues?

### 1. Run Full Diagnostic

```bash
cd backend
echo "=== Environment Check ==="
npm run test:env
echo ""
echo "=== MongoDB Check ==="
npm run check:mongo
echo ""
echo "=== Connection Test ==="
npm run test:mongo
```

### 2. Check Logs

```bash
# MongoDB logs
tail -100 /opt/homebrew/var/log/mongodb/mongo.log

# Application logs (when running)
cd backend
npm run dev 2>&1 | tee app.log
```

### 3. Reset Everything

```bash
# Stop services
brew services stop mongodb-community@7.0

# Backup database
mongodump --out=~/mongodb-backup

# Restart MongoDB
brew services restart mongodb-community@7.0

# Clear application data
cd backend
rm -rf uploads/*

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Re-seed
npm run seed
```

---

## 📚 Reference Documentation

- **MongoDB Setup:** See [MONGODB_SETUP.md](./MONGODB_SETUP.md)
- **Quick Start:** See [QUICKSTART.md](./QUICKSTART.md)
- **Full README:** See [README.md](./README.md)
- **Changes Log:** See [CHANGES.md](./CHANGES.md)

---

## 💡 Pro Tips

1. **Always run `npm run test:env` first** - Catches 80% of issues
2. **Use `npm run check:mongo`** - Diagnoses MongoDB problems
3. **Check console output** - Backend logs show Ethereal preview URLs
4. **Keep .env.backup** - Created automatically by quickfix scripts
5. **Use 127.0.0.1 not localhost** - Better compatibility on macOS

---

## 🎯 Quick Fixes Checklist

When something breaks, try these in order:

- [ ] `npm run test:env` - Check environment
- [ ] `npm run check:mongo` - Check MongoDB
- [ ] `npm run quickfix:mongo` - Auto-fix connection
- [ ] `npm run test:mongo` - Verify database
- [ ] `npm run seed` - Populate data
- [ ] `npm run dev` - Start server
- [ ] Visit `http://localhost:5000/api/health` - Check health

If all green ✅ but still having issues, check the specific error message above!
