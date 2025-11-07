#!/usr/bin/env node

/**
 * MongoDB URI Validator and Fixer
 * Helps diagnose and fix MONGO_URI issues
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env
dotenv.config({ path: join(__dirname, '..', '.env') });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

console.log('\n🔧 MongoDB URI Configuration Helper\n');
console.log('═══════════════════════════════════════════════\n');

const currentUri = process.env.MONGO_URI;

if (currentUri) {
  console.log('📍 Current MONGO_URI:');
  console.log(`   ${currentUri.replace(/:([^:@]+)@/, ':****@')}\n`);
  
  // Try to parse it
  try {
    const url = new URL(currentUri);
    console.log('✅ URI Format: Valid\n');
    console.log('📊 Parsed Components:');
    console.log(`   Protocol: ${url.protocol}`);
    console.log(`   Username: ${url.username || '(none)'}`);
    console.log(`   Password: ${url.password ? '****' : '(none)'}`);
    console.log(`   Host: ${url.hostname}`);
    console.log(`   Port: ${url.port || '27017'}`);
    console.log(`   Database: ${url.pathname.substring(1) || '(none)'}`);
    console.log(`   Auth Source: ${url.searchParams.get('authSource') || '(none)'}\n`);
    
  } catch (error) {
    console.log('❌ URI Format: Invalid');
    console.log(`   Error: ${error.message}\n`);
    console.log('⚠️  Common issues:');
    console.log('   - Special characters in password not URL-encoded');
    console.log('   - Missing @ symbol');
    console.log('   - Incorrect protocol (should be mongodb://)');
    console.log('   - Spaces in the URI\n');
  }
} else {
  console.log('❌ MONGO_URI not found in .env file\n');
}

console.log('═══════════════════════════════════════════════\n');
console.log('Let me help you create a correct MONGO_URI:\n');

const setupChoice = await question(
  '1️⃣  Local MongoDB without authentication (development)\n' +
  '2️⃣  Local MongoDB with authentication (production)\n' +
  '3️⃣  MongoDB Atlas (cloud)\n\n' +
  'Choose option (1/2/3): '
);

let newUri = '';

if (setupChoice === '1') {
  console.log('\n📝 Setting up local MongoDB without authentication...\n');
  const dbName = await question('Database name [mastersolis]: ') || 'mastersolis';
  const host = await question('Host [127.0.0.1]: ') || '127.0.0.1';
  const port = await question('Port [27017]: ') || '27017';
  
  newUri = `mongodb://${host}:${port}/${dbName}`;
  
} else if (setupChoice === '2') {
  console.log('\n📝 Setting up local MongoDB with authentication...\n');
  console.log('ℹ️  Make sure you have created the user in MongoDB first!');
  console.log('   See MONGODB_SETUP.md for instructions.\n');
  
  const username = await question('Username: ');
  const password = await question('Password: ');
  const dbName = await question('Database name [mastersolis]: ') || 'mastersolis';
  const host = await question('Host [127.0.0.1]: ') || '127.0.0.1';
  const port = await question('Port [27017]: ') || '27017';
  const authSource = await question(`Auth Source [${dbName}]: `) || dbName;
  
  // URL encode password to handle special characters
  const encodedPassword = encodeURIComponent(password);
  
  newUri = `mongodb://${username}:${encodedPassword}@${host}:${port}/${dbName}?authSource=${authSource}`;
  
  if (encodedPassword !== password) {
    console.log('\n⚠️  Your password contains special characters.');
    console.log('   It has been URL-encoded automatically.');
  }
  
} else if (setupChoice === '3') {
  console.log('\n📝 MongoDB Atlas setup...\n');
  console.log('Get your connection string from MongoDB Atlas:');
  console.log('1. Go to atlas.mongodb.com');
  console.log('2. Click "Connect" on your cluster');
  console.log('3. Choose "Connect your application"');
  console.log('4. Copy the connection string\n');
  
  newUri = await question('Paste your Atlas connection string: ');
  
} else {
  console.log('\n❌ Invalid option selected.\n');
  rl.close();
  process.exit(1);
}

console.log('\n═══════════════════════════════════════════════\n');
console.log('✅ Generated MONGO_URI:\n');
console.log(`   ${newUri.replace(/:([^:@]+)@/, ':****@')}\n`);

// Validate the generated URI
try {
  new URL(newUri);
  console.log('✅ URI format is valid!\n');
} catch (error) {
  console.log(`❌ Generated URI is invalid: ${error.message}\n`);
  rl.close();
  process.exit(1);
}

console.log('📝 To use this URI, update your backend/.env file:\n');
console.log('MONGO_URI=' + newUri);
console.log('\n💡 You can copy the line above and paste it into backend/.env\n');

const testNow = await question('Would you like to test this connection now? (y/n): ');

if (testNow.toLowerCase() === 'y' || testNow.toLowerCase() === 'yes') {
  console.log('\n🧪 Testing connection...\n');
  
  const { default: mongoose } = await import('mongoose');
  
  try {
    await mongoose.connect(newUri);
    console.log('✅ Connection successful!\n');
    console.log(`   Database: ${mongoose.connection.name}`);
    console.log(`   Host: ${mongoose.connection.host}\n`);
    await mongoose.connection.close();
    console.log('✅ Disconnected\n');
    console.log('🎉 Your MongoDB connection is working!\n');
  } catch (error) {
    console.log(`❌ Connection failed: ${error.message}\n`);
    console.log('💡 Troubleshooting:');
    console.log('   - Make sure MongoDB is running: brew services list');
    console.log('   - Verify credentials are correct');
    console.log('   - Check the user exists in MongoDB\n');
  }
}

rl.close();
console.log('Done!\n');
