// test-mongo-connection.js - MongoDB Connection Test Script
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from current directory
dotenv.config({ path: join(__dirname, '.env') });

const testConnection = async () => {
  try {
    console.log('🔍 Checking environment...\n');
    
    // Check if MONGO_URI exists
    if (!process.env.MONGO_URI) {
      console.error('❌ MONGO_URI not found in .env file');
      console.error('📝 Make sure backend/.env exists and contains:');
      console.error('   MONGO_URI=mongodb://username:password@127.0.0.1:27017/database?authSource=database\n');
      process.exit(1);
    }
    
    // Mask password for display
    const maskedUri = process.env.MONGO_URI.replace(/:([^:@]+)@/, ':****@');
    console.log('📍 Connection URI:', maskedUri);
    console.log('');
    
    console.log('🔄 Connecting to MongoDB...');
    
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log('✅ MongoDB connected successfully!\n');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🖥️  Host:', mongoose.connection.host);
    console.log('🔌 Port:', mongoose.connection.port);
    
    try {
      const admin = mongoose.connection.db.admin();
      const serverInfo = await admin.serverInfo();
      console.log('📦 MongoDB Version:', serverInfo.version);
    } catch (e) {
      // Skip version if we can't get it
    }
    
    console.log('');
    
    // Test insert
    console.log('🧪 Testing WRITE operation...');
    const TestSchema = new mongoose.Schema({ 
      test: String, 
      timestamp: Date,
      random: Number 
    });
    const TestModel = mongoose.model('ConnectionTest', TestSchema);
    
    const doc = await TestModel.create({ 
      test: 'Connection test from test-mongo-connection.js', 
      timestamp: new Date(),
      random: Math.floor(Math.random() * 1000)
    });
    console.log('✅ INSERT successful');
    console.log('   Document ID:', doc._id);
    console.log('');
    
    // Test read
    console.log('🧪 Testing READ operation...');
    const found = await TestModel.findById(doc._id);
    console.log('✅ QUERY successful');
    console.log('   Retrieved:', found.test);
    console.log('');
    
    // Test update
    console.log('🧪 Testing UPDATE operation...');
    await TestModel.updateOne({ _id: doc._id }, { test: 'Updated test' });
    const updated = await TestModel.findById(doc._id);
    console.log('✅ UPDATE successful');
    console.log('   New value:', updated.test);
    console.log('');
    
    // Clean up
    console.log('🧪 Testing DELETE operation...');
    await TestModel.deleteOne({ _id: doc._id });
    const deleted = await TestModel.findById(doc._id);
    console.log('✅ DELETE successful');
    console.log('   Document removed:', deleted === null);
    console.log('');
    
    // List all collections
    console.log('📋 Collections in database:');
    const collections = await mongoose.connection.db.listCollections().toArray();
    if (collections.length === 0) {
      console.log('   (empty - no collections yet)');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    console.log('');
    
    await mongoose.connection.close();
    console.log('✅ Connection closed gracefully');
    console.log('');
    console.log('🎉 All tests passed! MongoDB is working correctly.\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ MongoDB connection error:', error.message);
    console.error('');
    
    // Provide helpful error messages
    if (error.message.includes('Authentication failed')) {
      console.error('🔐 Authentication Issue:');
      console.error('   - Check username and password in MONGO_URI');
      console.error('   - Verify user exists: mongosh and run db.getUsers()');
      console.error('   - Ensure authSource parameter is correct');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.error('🔌 Connection Refused:');
      console.error('   - MongoDB is not running');
      console.error('   - Start it: brew services start mongodb-community@7.0');
      console.error('   - Check status: brew services list | grep mongo');
    } else if (error.message.includes('Could not connect')) {
      console.error('🌐 Network Issue:');
      console.error('   - Check if MongoDB is listening on 127.0.0.1:27017');
      console.error('   - Run: lsof -nP -iTCP:27017 -sTCP:LISTEN');
    }
    
    console.error('');
    console.error('💡 Troubleshooting:');
    console.error('   1. Check .env file exists in backend/');
    console.error('   2. Run: npm run test:env');
    console.error('   3. Verify MongoDB is running');
    console.error('   4. See MONGODB_SETUP.md for full guide');
    console.error('');
    
    process.exit(1);
  }
};

console.log('');
console.log('═══════════════════════════════════════════════');
console.log('   MongoDB Connection Test');
console.log('═══════════════════════════════════════════════');
console.log('');

testConnection();
