# 🍃 MongoDB Setup Guide - macOS Apple Silicon

Complete guide to install, configure, and secure MongoDB Community Edition on macOS (Apple Silicon).

---

## 📋 Overview

This guide covers:
1. ✅ Installing MongoDB 7.0+ via Homebrew
2. ✅ Starting and verifying the service
3. ✅ Connecting with `mongosh`
4. ✅ Enabling authentication (production-ready)
5. ✅ Creating application database and user
6. ✅ Integrating with Node.js/Mongoose

---

## 1️⃣ Install MongoDB Community Edition

### Check Current Status

```bash
# Check if MongoDB is already installed
brew list | grep mongodb

# Check if service is running
brew services list | grep mongo
```

### Install MongoDB 7.0+

```bash
# Tap the official MongoDB Homebrew repository
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community@7.0

# Verify installation
mongod --version
```

**Expected output:**
```
db version v7.0.x
Build Info: ...
```

### Start MongoDB Service

```bash
# Start MongoDB as a background service
brew services start mongodb-community@7.0

# Verify it's running
brew services list | grep mongo
```

**Expected output:**
```
mongodb-community@7.0 started harshavardhan.d.v ~/Library/LaunchAgents/homebrew.mxcl.mongodb-community@7.0.plist
```

### Verify MongoDB is Listening

```bash
# Check if MongoDB is listening on port 27017
lsof -nP -iTCP:27017 -sTCP:LISTEN
```

**Expected output:**
```
COMMAND   PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
mongod  26368 user    9u  IPv4 ...      0t0  TCP 127.0.0.1:27017 (LISTEN)
mongod  26368 user   10u  IPv6 ...      0t0  TCP [::1]:27017 (LISTEN)
```

✅ **MongoDB is now running!**

### Check Logs (if needed)

```bash
# View MongoDB logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log

# Or check service status
brew services info mongodb-community@7.0
```

**Important Paths (Apple Silicon):**
- **Binary:** `/opt/homebrew/bin/mongod`
- **Config:** `/opt/homebrew/etc/mongod.conf`
- **Data:** `/opt/homebrew/var/mongodb`
- **Logs:** `/opt/homebrew/var/log/mongodb/mongo.log`

---

## 2️⃣ Connect Using `mongosh`

### Basic Connection

```bash
# Connect to local MongoDB
mongosh
```

**Expected output:**
```
Current Mongosh Log ID: 690de58f7a118ee9d082aead
Connecting to: mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000
Using MongoDB: 7.0.26
Using Mongosh: 2.5.9

------
The server generated these startup warnings when booting:
2025-11-07T17:55:05.952+05:30: Access control is not enabled for the database.
Read and write access to data and configuration is unrestricted.
------

test>
```

### ⚠️ Understanding the Warning

**"Access control is not enabled for the database"**

This means:
- ❌ **No authentication required** - anyone can access the database
- ❌ **No user permissions** - all operations are allowed
- ❌ **Not production-ready** - security risk if exposed

**Solution:** Enable authentication (covered in Step 3)

### Basic MongoDB Commands

```javascript
// Show all databases
show dbs

// Create/switch to a database
use mastersolis

// Show current database
db

// Show collections in current database
show collections

// Exit mongosh
exit
```

### Test Basic Operations

```javascript
// Switch to test database
use testdb

// Insert a document
db.testcollection.insertOne({ name: "Test", value: 123 })

// Find documents
db.testcollection.find()

// Delete the test
db.testcollection.drop()
```

✅ **MongoDB shell is working!**

---

## 3️⃣ Enable Authentication (Production Setup)

### Step 3.1: Create Admin User

First, create an admin user while authentication is still disabled:

```bash
# Connect to MongoDB
mongosh
```

```javascript
// Switch to admin database
use admin

// Create root admin user
db.createUser({
  user: "admin",
  pwd: "SecureAdminPassword123!",  // ⚠️ CHANGE THIS!
  roles: [
    { role: "root", db: "admin" }
  ]
})
```

**Expected output:**
```javascript
{ ok: 1 }
```

```javascript
// Verify user was created
db.getUsers()

// Exit mongosh
exit
```

### Step 3.2: Enable Authorization in Config

Edit the MongoDB configuration file:

```bash
# Open config file in nano
nano /opt/homebrew/etc/mongod.conf

# Or use your preferred editor:
# code /opt/homebrew/etc/mongod.conf
# vim /opt/homebrew/etc/mongod.conf
```

**Find the `security:` section** (or add it if missing):

```yaml
# /opt/homebrew/etc/mongod.conf

systemLog:
  destination: file
  path: /opt/homebrew/var/log/mongodb/mongo.log
  logAppend: true
storage:
  dbPath: /opt/homebrew/var/mongodb
net:
  bindIp: 127.0.0.1
  port: 27017

# ADD THIS SECTION ↓
security:
  authorization: enabled
```

**Save and close:**
- Nano: `Ctrl + X`, then `Y`, then `Enter`
- Vim: `Esc`, then `:wq`, then `Enter`

### Step 3.3: Restart MongoDB

```bash
# Restart MongoDB service to apply config changes
brew services restart mongodb-community@7.0

# Wait 2-3 seconds, then verify it's running
brew services list | grep mongo
```

**Expected output:**
```
mongodb-community@7.0 started ...
```

### Step 3.4: Test Authentication

```bash
# Try connecting without auth (should fail for operations)
mongosh

# Try to show databases (should only show limited info)
show dbs
```

You'll see an error:
```
MongoServerError: command listDatabases requires authentication
```

**Correct! Now connect with authentication:**

```bash
# Exit mongosh
exit

# Connect as admin user
mongosh --username admin --password SecureAdminPassword123! --authenticationDatabase admin
```

**Or use connection string:**

```bash
mongosh "mongodb://admin:SecureAdminPassword123!@127.0.0.1:27017/?authSource=admin"
```

**Expected output:**
```
Using MongoDB: 7.0.26
admin>
```

```javascript
// Now show dbs should work
show dbs

// You should see:
// admin   132.00 KiB
// config   60.00 KiB
// local    72.00 KiB
```

✅ **Authentication is enabled!**

---

## 4️⃣ Create Application Database and User

### Step 4.1: Create Application User

Connect as admin and create a dedicated user for your application:

```bash
# Connect as admin
mongosh "mongodb://admin:SecureAdminPassword123!@127.0.0.1:27017/?authSource=admin"
```

```javascript
// Switch to your application database
use mastersolis

// Create application user with readWrite permissions
db.createUser({
  user: "mastersolis_user",
  pwd: "AppPassword123!",  // ⚠️ CHANGE THIS!
  roles: [
    { role: "readWrite", db: "mastersolis" }
  ]
})
```

**Expected output:**
```javascript
{ ok: 1 }
```

```javascript
// Verify user was created
db.getUsers()

// Exit
exit
```

### Step 4.2: Test Application User

```bash
# Connect as application user
mongosh "mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis"
```

```javascript
// You should be in mastersolis database
db

// Test write operation
db.testcollection.insertOne({ test: "Hello MongoDB!" })

// Test read operation
db.testcollection.find()

// Clean up test
db.testcollection.drop()
```

✅ **Application user works!**

### Step 4.3: Connection URI Format

**General format:**
```
mongodb://[username]:[password]@[host]:[port]/[database]?authSource=[authDatabase]
```

**For your application:**
```
mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis
```

**Breakdown:**
- `mastersolis_user` - username
- `AppPassword123!` - password
- `127.0.0.1` - host (use IPv4, not localhost, for better compatibility)
- `27017` - port
- `mastersolis` - database name
- `authSource=mastersolis` - which database contains the user credentials

⚠️ **Important:** Use `127.0.0.1` instead of `localhost` to avoid IPv6 issues on macOS.

---

## 5️⃣ Integrate with Node.js (Mongoose)

### Step 5.1: Update `.env` File

```bash
cd /Users/harshavardhan.d.v/atria_hack/backend
nano .env
```

**Update the MONGO_URI:**

```env
# MongoDB Connection (with authentication)
MONGO_URI=mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis

# JWT Secret (REQUIRED - change to a strong secret)
JWT_SECRET=change-this-secret-key-in-production

# Server Port
PORT=5000

# SMTP Configuration (REQUIRED - Get free credentials at https://ethereal.email/)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your.username@ethereal.email
SMTP_PASS=your-ethereal-password

# AI API Key (REQUIRED - Get from https://platform.openai.com/api-keys)
AI_API_KEY=sk-your-openai-api-key-here
```

### Step 5.2: Test Connection Script

Create a test file to verify the connection:

```bash
# Create test file
nano test-mongo.js
```

```javascript
// test-mongo.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    console.log('URI:', process.env.MONGO_URI.replace(/:[^:@]+@/, ':****@'));
    
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log('✅ MongoDB connected successfully!');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🖥️  Host:', mongoose.connection.host);
    
    // Test insert
    const TestSchema = new mongoose.Schema({ test: String, timestamp: Date });
    const TestModel = mongoose.model('Test', TestSchema);
    
    const doc = await TestModel.create({ 
      test: 'Connection test', 
      timestamp: new Date() 
    });
    console.log('✅ Insert successful:', doc._id);
    
    // Test read
    const found = await TestModel.findById(doc._id);
    console.log('✅ Read successful:', found.test);
    
    // Clean up
    await TestModel.deleteOne({ _id: doc._id });
    console.log('✅ Delete successful');
    
    await mongoose.connection.close();
    console.log('✅ Connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

testConnection();
```

**Run the test:**

```bash
node test-mongo.js
```

**Expected output:**
```
🔄 Connecting to MongoDB...
URI: mongodb://mastersolis_user:****@127.0.0.1:27017/mastersolis?authSource=mastersolis
✅ MongoDB connected successfully!
📊 Database: mastersolis
🖥️  Host: 127.0.0.1
✅ Insert successful: 6727abc123def456789
✅ Read successful: Connection test
✅ Delete successful
✅ Connection closed
```

### Step 5.3: Your Existing Connection File

Your app already has a connection file at `backend/src/config/db.js`. It should look like this:

```javascript
// backend/src/config/db.js
import mongoose from 'mongoose';
import { config } from './env.js';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongoUri);
    console.log(`MongoDB connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
};
```

This will automatically use your `MONGO_URI` from `.env`!

---

## 6️⃣ Validate Everything

### Test 1: Environment Check

```bash
cd backend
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

### Test 2: Run Seed Script

```bash
npm run seed
```

This will:
- ✅ Connect to MongoDB with authentication
- ✅ Create collections
- ✅ Insert sample data
- ✅ Verify read/write access

**Expected output:**
```
🌱 Seeding database with AI-generated content...
MongoDB connected successfully: 127.0.0.1
✅ Admin user created
   Email: admin@mastersolis.com
   Password: admin123
...
✨ Seeding completed successfully!
```

### Test 3: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
✅ All required environment variables present
MongoDB connected successfully: 127.0.0.1
Server running on port 5000
```

### Test 4: Health Check

Open browser or use curl:

```bash
curl http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-07T12:30:00.000Z",
  "services": {
    "mongo": "ok",
    "ai": "ok",
    "smtp": "ok"
  }
}
```

### Test 5: Verify Data in MongoDB

```bash
# Connect as application user
mongosh "mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis"
```

```javascript
// Show collections created by seed script
show collections

// Check users
db.users.find()

// Check services
db.services.find()

// Exit
exit
```

✅ **Everything is working!**

---

## 🔧 MongoDB Service Management

### Start MongoDB

```bash
brew services start mongodb-community@7.0
```

### Stop MongoDB

```bash
brew services stop mongodb-community@7.0
```

### Restart MongoDB

```bash
brew services restart mongodb-community@7.0
```

### Check Status

```bash
brew services list | grep mongo
```

### View Logs

```bash
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

### Connect to MongoDB Shell

**Without auth (admin only):**
```bash
mongosh "mongodb://admin:SecureAdminPassword123!@127.0.0.1:27017/?authSource=admin"
```

**With app user:**
```bash
mongosh "mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis"
```

---

## 🔒 Security Best Practices

### 1. Strong Passwords

```javascript
// Generate random password
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Network Binding

In `/opt/homebrew/etc/mongod.conf`:

```yaml
net:
  bindIp: 127.0.0.1  # Only local connections
  port: 27017
```

❌ **Never use `0.0.0.0` unless** you have a firewall configured!

### 3. Regular Backups

```bash
# Backup database
mongodump --uri="mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis" --out=/path/to/backup

# Restore database
mongorestore --uri="mongodb://mastersolis_user:AppPassword123!@127.0.0.1:27017/mastersolis?authSource=mastersolis" /path/to/backup/mastersolis
```

### 4. Environment Variables

❌ **Never commit** `.env` files to version control  
✅ **Always use** `.env.example` templates  
✅ **Rotate passwords** periodically

---

## 🐛 Troubleshooting

### Issue: "command listDatabases requires authentication"

**Cause:** Authentication is enabled but you're not authenticated.

**Solution:**
```bash
mongosh "mongodb://admin:YourPassword@127.0.0.1:27017/?authSource=admin"
```

### Issue: "connect ECONNREFUSED 127.0.0.1:27017"

**Cause:** MongoDB is not running.

**Solution:**
```bash
brew services start mongodb-community@7.0
```

### Issue: "Authentication failed"

**Cause:** Wrong username, password, or authSource.

**Solution:** Verify credentials:
```bash
# As admin, check users
mongosh "mongodb://admin:AdminPass@127.0.0.1:27017/?authSource=admin"
use mastersolis
db.getUsers()
```

### Issue: "Cannot find module 'mongoose'"

**Cause:** Dependencies not installed.

**Solution:**
```bash
cd backend
npm install
```

### Issue: Slow Performance

**Solution:** Create indexes:
```javascript
// In your Mongoose models, add indexes
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  // ...
});
```

---

## 📚 Quick Reference

### Connection URIs

**Local (no auth):**
```
mongodb://127.0.0.1:27017/mydb
```

**Local (with auth):**
```
mongodb://username:password@127.0.0.1:27017/mydb?authSource=mydb
```

**MongoDB Atlas (cloud):**
```
mongodb+srv://username:password@cluster.mongodb.net/mydb?retryWrites=true&w=majority
```

### Important Commands

| Action | Command |
|--------|---------|
| Start service | `brew services start mongodb-community@7.0` |
| Stop service | `brew services stop mongodb-community@7.0` |
| Check status | `brew services list \| grep mongo` |
| Connect | `mongosh "mongodb://user:pass@127.0.0.1:27017/db?authSource=db"` |
| View logs | `tail -f /opt/homebrew/var/log/mongodb/mongo.log` |
| Config file | `nano /opt/homebrew/etc/mongod.conf` |

### Mongoose Connection

```javascript
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGO_URI, {
  // Options are optional in Mongoose 6+
});
```

---

## ✅ Success Checklist

- [ ] MongoDB 7.0+ installed via Homebrew
- [ ] Service running on port 27017
- [ ] Can connect with `mongosh`
- [ ] Admin user created with root role
- [ ] Authorization enabled in `mongod.conf`
- [ ] Application user created with readWrite permissions
- [ ] `.env` file updated with correct MONGO_URI
- [ ] Connection test successful
- [ ] Seed script runs without errors
- [ ] Health check shows `mongo: "ok"`
- [ ] Can insert and query documents

---

**🎉 MongoDB is now production-ready for your application!**

For more help, see:
- Official docs: https://www.mongodb.com/docs/manual/
- Mongoose docs: https://mongoosejs.com/docs/
- mongosh docs: https://www.mongodb.com/docs/mongodb-shell/
