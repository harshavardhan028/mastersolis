#!/bin/bash

# Fix port 5000 issue by changing to 5001
echo "🔧 Fixing port configuration..."
echo ""

BACKEND_ENV="./backend/.env"
FRONTEND_ENV="./frontend/.env"

# Update backend .env
if [ -f "$BACKEND_ENV" ]; then
    echo "📝 Updating backend/.env..."
    sed -i.bak 's/^PORT=5000/PORT=5001/' "$BACKEND_ENV"
    echo "✅ Backend port changed to 5001"
else
    echo "⚠️  backend/.env not found"
fi

# Update frontend .env
if [ -f "$FRONTEND_ENV" ]; then
    echo "📝 Updating frontend/.env..."
    sed -i.bak 's/:5000\/api/:5001\/api/' "$FRONTEND_ENV"
    echo "✅ Frontend API base changed to port 5001"
else
    echo "⚠️  frontend/.env not found"
fi

echo ""
echo "✅ Port configuration updated!"
echo ""
echo "Next steps:"
echo "  1. cd backend && npm run dev"
echo "  2. cd frontend && npm run dev"
echo ""
echo "Access URLs:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5001"
echo "  Health:   http://localhost:5001/api/health"
echo ""
