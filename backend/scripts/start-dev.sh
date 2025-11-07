#!/bin/bash

# Development startup script with automatic port cleanup
PORT=5000

echo "🔍 Checking if port $PORT is in use..."

# Kill any process using port 5000
if lsof -ti:$PORT > /dev/null 2>&1; then
    echo "⚠️  Port $PORT is in use. Killing process..."
    lsof -ti:$PORT | xargs kill -9 2>/dev/null || true
    sleep 1
    echo "✅ Port $PORT cleared"
else
    echo "✅ Port $PORT is free"
fi

# Kill any existing nodemon/node processes for this project
pkill -f "nodemon src/server.js" 2>/dev/null || true
pkill -f "node src/server.js" 2>/dev/null || true
sleep 1

echo "🚀 Starting development server..."
echo ""

# Start nodemon
nodemon src/server.js
