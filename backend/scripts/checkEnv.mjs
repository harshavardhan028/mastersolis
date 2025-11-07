#!/usr/bin/env node

/**
 * Environment Variable Checker
 * Validates that all required environment variables are set before starting the server
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from parent directory
const envPath = join(__dirname, '..', '.env');
if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  console.error('\n❌ No .env file found!');
  console.error('   Create a .env file by copying .env.example\n');
  process.exit(1);
}

const required = [
  {
    key: 'MONGO_URI',
    description: 'MongoDB connection string',
    example: 'mongodb://localhost:27017/mastersolis',
  },
  {
    key: 'JWT_SECRET',
    description: 'Secret key for JWT tokens',
    example: 'your-super-secret-key-change-this',
  },
  {
    key: 'AI_API_KEY',
    description: 'OpenAI/Gemini API key for AI features',
    example: 'sk-...your-api-key',
    link: 'https://platform.openai.com/api-keys',
  },
  {
    key: 'SMTP_HOST',
    description: 'SMTP server hostname',
    example: 'smtp.ethereal.email',
  },
  {
    key: 'SMTP_PORT',
    description: 'SMTP server port',
    example: '587',
  },
  {
    key: 'SMTP_USER',
    description: 'SMTP username',
    example: 'your.email@ethereal.email',
    link: 'https://ethereal.email/ (Get free test credentials)',
  },
  {
    key: 'SMTP_PASS',
    description: 'SMTP password',
    example: '••••••••',
  },
];

console.log('\n🔍 Checking environment variables...\n');

const missing = [];
const warnings = [];

for (const { key, description, example, link } of required) {
  const value = process.env[key];
  
  if (!value || value.trim() === '') {
    missing.push({ key, description, example, link });
  } else if (value === example || value.includes('change-this') || value.includes('your-')) {
    warnings.push({ key, description });
  } else {
    console.log(`✅ ${key}`);
  }
}

if (warnings.length > 0) {
  console.log('\n⚠️  Warning: The following variables appear to use default/example values:\n');
  warnings.forEach(({ key, description }) => {
    console.log(`   - ${key}: ${description}`);
  });
  console.log('\n   Please update these with your actual values for security.\n');
}

if (missing.length > 0) {
  console.log('\n❌ FATAL: Missing required environment variables:\n');
  
  missing.forEach(({ key, description, example, link }) => {
    console.log(`   ${key}`);
    console.log(`   └─ ${description}`);
    console.log(`   └─ Example: ${example}`);
    if (link) {
      console.log(`   └─ Get it: ${link}`);
    }
    console.log('');
  });
  
  console.log('📝 To fix:');
  console.log('   1. Copy .env.example to .env');
  console.log('   2. Fill in all required values');
  console.log('   3. Run this check again: npm run test:env\n');
  
  process.exit(1);
}

console.log('\n✅ All required environment variables are set!');
console.log('   You can now run: npm run dev\n');

process.exit(0);
