#!/usr/bin/env node

/**
 * Quick MongoDB URI Fixer
 * Automatically fixes common MONGO_URI issues
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, writeFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const envPath = join(__dirname, '..', '.env');

console.log('\n🔧 Quick MongoDB URI Fixer\n');

// Load .env
dotenv.config({ path: envPath });

const currentUri = process.env.MONGO_URI;

if (!currentUri) {
  console.log('❌ No MONGO_URI found in .env file\n');
  process.exit(1);
}

console.log('📍 Current MONGO_URI (masked):');
console.log(`   ${currentUri.replace(/:([^:@]+)@/, ':****@')}\n`);

// Check if URI has issues
const hasDoubleAt = (currentUri.match(/@/g) || []).length > 1;

if (hasDoubleAt) {
  console.log('🔍 Detected: Password contains unencoded @ symbol\n');
  console.log('Fixing...\n');
  
  // Extract parts
  const match = currentUri.match(/^mongodb:\/\/([^:]+):(.+)@([^@]+)$/);
  
  if (match) {
    const [, username, passwordAndRest, hostPart] = match;
    
    // The password is everything before the last @
    const lastAtIndex = currentUri.lastIndexOf('@');
    const beforeLastAt = currentUri.substring(0, lastAtIndex);
    const afterProtocol = beforeLastAt.substring('mongodb://'.length);
    const colonIndex = afterProtocol.indexOf(':');
    
    const user = afterProtocol.substring(0, colonIndex);
    const pass = afterProtocol.substring(colonIndex + 1);
    
    console.log(`   Username: ${user}`);
    console.log(`   Password: ${'*'.repeat(pass.length)} (contains @ symbol)`);
    console.log(`   Encoding password...`);
    
    // URL encode the password
    const encodedPassword = encodeURIComponent(pass);
    
    // Reconstruct URI
    const newUri = currentUri.substring(0, 'mongodb://'.length) + 
                   user + ':' + encodedPassword + '@' + 
                   currentUri.substring(lastAtIndex + 1);
    
    console.log(`\n✅ Fixed MONGO_URI (masked):`);
    console.log(`   ${newUri.replace(/:([^:@]+)@/, ':****@')}\n`);
    
    // Read .env file
    const envContent = readFileSync(envPath, 'utf-8');
    
    // Replace MONGO_URI
    const newEnvContent = envContent.replace(
      /^MONGO_URI=.+$/m,
      `MONGO_URI=${newUri}`
    );
    
    // Backup old .env
    writeFileSync(envPath + '.backup', envContent);
    console.log('📦 Backup created: backend/.env.backup\n');
    
    // Write new .env
    writeFileSync(envPath, newEnvContent);
    console.log('✅ Updated backend/.env\n');
    
    console.log('🧪 Testing connection...\n');
    
    // Test the connection
    const { default: mongoose } = await import('mongoose');
    
    try {
      await mongoose.connect(newUri);
      console.log('✅ Connection successful!\n');
      console.log(`   Database: ${mongoose.connection.name}`);
      console.log(`   Host: ${mongoose.connection.host}\n`);
      await mongoose.connection.close();
      console.log('🎉 MongoDB URI has been fixed and tested!\n');
      console.log('Next steps:');
      console.log('   1. Run: npm run test:mongo');
      console.log('   2. Run: npm run seed');
      console.log('   3. Run: npm run dev\n');
      process.exit(0);
    } catch (error) {
      console.log(`❌ Connection still failed: ${error.message}\n`);
      console.log('The password might be incorrect or the user might not exist.\n');
      console.log('To reset:');
      console.log('   1. Connect to MongoDB: mongosh');
      console.log('   2. Switch to database: use mastersolis');
      console.log('   3. Create user: db.createUser({');
      console.log('        user: "mastersolis_user",');
      console.log('        pwd: "YourNewPassword",');
      console.log('        roles: [{ role: "readWrite", db: "mastersolis" }]');
      console.log('      })');
      console.log('   4. Update .env with new password\n');
      console.log('Or run: npm run fix:mongo (for interactive setup)\n');
      process.exit(1);
    }
  } else {
    console.log('❌ Could not parse MONGO_URI format\n');
    console.log('Run: npm run fix:mongo (for interactive setup)\n');
    process.exit(1);
  }
  
} else {
  console.log('✅ MONGO_URI format looks okay\n');
  console.log('Testing connection...\n');
  
  const { default: mongoose } = await import('mongoose');
  
  try {
    await mongoose.connect(currentUri);
    console.log('✅ Connection successful!\n');
    await mongoose.connection.close();
    console.log('🎉 MongoDB is working fine!\n');
    process.exit(0);
  } catch (error) {
    console.log(`❌ Connection failed: ${error.message}\n`);
    console.log('Run: npm run fix:mongo (for interactive setup)\n');
    process.exit(1);
  }
}
