#!/bin/bash

echo "🚀 Mastersolis Infotech Setup Script"
echo "===================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi
echo "✅ npm found: $(npm --version)"

# Check MongoDB
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found in PATH. Please ensure MongoDB is installed and running."
    echo "   Download from: https://www.mongodb.com/try/download/community"
else
    echo "✅ MongoDB found"
fi

echo ""
echo "📦 Installing Dependencies..."
echo ""

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
if [ ! -f ".env" ]; then
    echo "Creating backend .env file..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your configuration"
fi
npm install
cd ..

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cp .env.example .env
fi
npm install
cd ..

echo ""
echo "✅ Dependencies Installed!"
echo ""
echo "⚠️  IMPORTANT: You must configure required API keys before starting the server."
echo ""
echo "Next steps:"
echo ""
echo "1. Get OpenAI API Key:"
echo "   → Visit: https://platform.openai.com/api-keys"
echo ""
echo "2. Get SMTP Credentials (FREE):"
echo "   → Visit: https://ethereal.email/create"
echo ""
echo "3. Edit backend/.env with your API keys:"
echo "   → AI_API_KEY=sk-your-key-here"
echo "   → SMTP_USER=your.email@ethereal.email"
echo "   → SMTP_PASS=your-password"
echo ""
echo "4. Validate configuration:"
echo "   → cd backend && npm run test:env"
echo ""
echo "5. Start MongoDB:"
echo "   → mongod"
echo ""
echo "6. Seed database (requires valid AI_API_KEY):"
echo "   → cd backend && npm run seed"
echo ""
echo "7. Start the app:"
echo "   → Backend: cd backend && npm run dev"
echo "   → Frontend: cd frontend && npm run dev"
echo ""
echo "Access: http://localhost:3000"
echo "Admin: admin@mastersolis.com / admin123"
echo ""
