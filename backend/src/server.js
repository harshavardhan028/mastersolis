import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import { config } from './config/env.js';
import { validateGeminiAPI } from './utils/aiText.js';

/**
 * Validate all required environment variables before startup
 * @throws {Error} If any required environment variable is missing
 */
const validateEnvironment = () => {
  const required = {
    'MONGO_URI': process.env.MONGO_URI,
    'JWT_SECRET': process.env.JWT_SECRET,
    'GOOGLE_API_KEY': process.env.GOOGLE_API_KEY,
    'GOOGLE_MODEL': process.env.GOOGLE_MODEL,
    'SMTP_HOST': process.env.SMTP_HOST,
    'SMTP_PORT': process.env.SMTP_PORT,
    'SMTP_USER': process.env.SMTP_USER,
    'SMTP_PASS': process.env.SMTP_PASS,
  };

  const missing = Object.entries(required)
    .filter(([key, value]) => !value || value.trim() === '')
    .map(([key]) => key);

  if (missing.length > 0) {
    console.error('\n❌ FATAL: Missing required environment variables:\n');
    missing.forEach(key => console.error(`   - ${key}`));
    console.error('\n📝 Required configuration:');
    console.error('   - MONGO_URI: MongoDB connection string');
    console.error('   - JWT_SECRET: Secret key for JWT tokens');
    console.error('   - GOOGLE_API_KEY: Google API key for Gemini AI features');
    console.error('   - GOOGLE_MODEL: Google Gemini model (e.g., gemini-1.5-flash)');
    console.error('   - SMTP_HOST: SMTP server hostname (e.g., smtp.ethereal.email)');
    console.error('   - SMTP_PORT: SMTP server port (e.g., 587)');
    console.error('   - SMTP_USER: SMTP username');
    console.error('   - SMTP_PASS: SMTP password');
    console.error('\n💡 Get free SMTP credentials at: https://ethereal.email/');
    console.error('💡 Get Google API key at: https://makersuite.google.com/app/apikey\n');
    process.exit(1);
  }

  console.log('✅ Environment validation passed');
};

const startServer = async () => {
  try {
    // Validate environment first (fail-fast)
    validateEnvironment();

    // Connect to MongoDB
    await connectDB();

    // Create HTTP server and attach Socket.IO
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

    // Socket.IO connection handler
    io.on('connection', (socket) => {
      console.log('🔌 Client connected:', socket.id);
      
      socket.on('disconnect', () => {
        console.log('🔌 Client disconnected:', socket.id);
      });
    });

    // Validate Google Gemini API (non-blocking - server starts regardless)
    console.log('\n🤖 Validating Google Gemini API...');
    const geminiValidation = await validateGeminiAPI();
    if (geminiValidation.ok) {
      console.log('✅ Google Gemini API validated successfully');
    } else {
      console.error('\n⚠️  WARNING: Google Gemini API validation failed');
      console.error(`Code: ${geminiValidation.code}`);
      console.error(`Message: ${geminiValidation.message}`);
      console.error(`Hint: ${geminiValidation.hint}`);
      console.error('\n👉 AI features will return errors until this is fixed.');
      console.error('👉 Check your GOOGLE_API_KEY and GOOGLE_MODEL configuration.');
      console.error('👉 Get API key at: https://makersuite.google.com/app/apikey\n');
    }

    // Start server
    httpServer.listen(config.port, () => {
      console.log(`\n🚀 Server running on http://localhost:${config.port}`);
      console.log(`📊 Health check: http://localhost:${config.port}/api/health`);
      console.log(`📋 API Base: http://localhost:${config.port}/api`);
      console.log(`🔌 Socket.IO listening for admin connections\n`);
    });
  } catch (error) {
    console.error('\n❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
