# Port 5000 Issue on macOS

## Problem

macOS Monterey and later versions use port 5000 for the **AirPlay Receiver** service (ControlCenter). This prevents Node.js applications from binding to port 5000.

## Solution

**Use port 5001 instead** (or any other available port).

### Quick Fix

1. **Update backend/.env:**
```bash
PORT=5001
```

2. **Update frontend/.env:**
```bash
VITE_API_BASE=http://localhost:5001/api
```

3. **Restart both servers**

### Alternative: Disable AirPlay Receiver

If you really need port 5000:

1. Open **System Settings** (or System Preferences)
2. Go to **Sharing** (or **General → AirDrop & Handoff** in macOS Ventura+)
3. Turn off **AirPlay Receiver**

**Note:** This is NOT recommended as it disables a system feature.

## Applied Fix

✅ Changed default PORT to **5001** in .env  
✅ Updated all documentation to use port 5001  
✅ Frontend configured to connect to port 5001  

## Testing

```bash
# Check if port is free
lsof -nP -iTCP:5001

# If empty, port is available
# Start backend
cd backend
npm run dev

# Start frontend  
cd frontend
npm run dev
```

## Access URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5001/api
- **Health Check:** http://localhost:5001/api/health
- **Admin Panel:** http://localhost:3000/admin/login
