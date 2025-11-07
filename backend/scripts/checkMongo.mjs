#!/usr/bin/env node

/**
 * MongoDB Status Checker
 * Comprehensive diagnostic tool for MongoDB setup
 */

import { execSync } from 'child_process';

const run = (cmd) => {
  try {
    return execSync(cmd, { encoding: 'utf-8', stdio: 'pipe' }).trim();
  } catch (error) {
    return null;
  }
};

console.log('\n🔍 MongoDB Status Check\n');
console.log('═══════════════════════════════════════════════\n');

// 1. Check if MongoDB is installed
console.log('1️⃣  Checking MongoDB Installation...\n');

const mongoVersion = run('mongod --version 2>/dev/null | head -1');
if (mongoVersion) {
  console.log('   ✅ MongoDB installed');
  console.log(`   ${mongoVersion}\n`);
} else {
  console.log('   ❌ MongoDB not found');
  console.log('   Install: brew install mongodb-community@7.0\n');
}

// 2. Check if MongoDB service is running
console.log('2️⃣  Checking MongoDB Service...\n');

const serviceStatus = run('brew services list 2>/dev/null | grep mongodb');
if (serviceStatus) {
  if (serviceStatus.includes('started')) {
    console.log('   ✅ MongoDB service is running');
    console.log(`   ${serviceStatus}\n`);
  } else {
    console.log('   ⚠️  MongoDB service is not running');
    console.log(`   ${serviceStatus}`);
    console.log('   Start: brew services start mongodb-community@7.0\n');
  }
} else {
  console.log('   ❌ MongoDB service not found');
  console.log('   Install: brew install mongodb-community@7.0\n');
}

// 3. Check if port 27017 is listening
console.log('3️⃣  Checking Port 27017...\n');

const portCheck = run('lsof -nP -iTCP:27017 -sTCP:LISTEN 2>/dev/null');
if (portCheck) {
  console.log('   ✅ MongoDB is listening on port 27017');
  const lines = portCheck.split('\n');
  lines.forEach(line => {
    if (line.includes('27017')) {
      console.log(`   ${line.trim()}`);
    }
  });
  console.log('');
} else {
  console.log('   ❌ Port 27017 is not listening');
  console.log('   MongoDB may not be running or is using a different port\n');
}

// 4. Check MongoDB logs
console.log('4️⃣  MongoDB Log Location...\n');

const logPath = '/opt/homebrew/var/log/mongodb/mongo.log';
const logExists = run(`test -f ${logPath} && echo "exists" || echo "missing"`);

if (logExists === 'exists') {
  console.log(`   ✅ Log file found: ${logPath}`);
  console.log('   View: tail -f /opt/homebrew/var/log/mongodb/mongo.log\n');
  
  // Get last few lines
  const lastLog = run(`tail -3 ${logPath} 2>/dev/null`);
  if (lastLog) {
    console.log('   Last 3 log entries:');
    lastLog.split('\n').forEach(line => {
      console.log(`   ${line}`);
    });
    console.log('');
  }
} else {
  console.log(`   ⚠️  Log file not found at ${logPath}\n`);
}

// 5. Check MongoDB config
console.log('5️⃣  MongoDB Configuration...\n');

const configPath = '/opt/homebrew/etc/mongod.conf';
const configExists = run(`test -f ${configPath} && echo "exists" || echo "missing"`);

if (configExists === 'exists') {
  console.log(`   ✅ Config file: ${configPath}`);
  
  // Check if authorization is enabled
  const authEnabled = run(`grep -A1 "^security:" ${configPath} 2>/dev/null | grep "authorization: enabled"`);
  if (authEnabled) {
    console.log('   ✅ Authentication: ENABLED');
  } else {
    console.log('   ⚠️  Authentication: DISABLED (development mode)');
  }
  
  // Check bind IP
  const bindIp = run(`grep "bindIp:" ${configPath} 2>/dev/null`);
  if (bindIp) {
    console.log(`   ${bindIp.trim()}`);
  }
  
  console.log('');
} else {
  console.log(`   ❌ Config file not found at ${configPath}\n`);
}

// 6. Test connection with mongosh
console.log('6️⃣  Testing Connection with mongosh...\n');

const mongoshVersion = run('mongosh --version 2>/dev/null');
if (mongoshVersion) {
  console.log('   ✅ mongosh installed');
  
  // Try to connect
  var connectTest = run('mongosh --eval "db.version()" --quiet 2>/dev/null');
  if (connectTest) {
    console.log('   ✅ Can connect to MongoDB');
    console.log(`   MongoDB version: ${connectTest}\n`);
  } else {
    console.log('   ❌ Cannot connect to MongoDB');
    console.log('   Make sure MongoDB is running\n');
  }
} else {
  var connectTest = null;
  console.log('   ❌ mongosh not found');
  console.log('   mongosh is included with mongodb-community\n');
}

// 7. Summary and recommendations
console.log('═══════════════════════════════════════════════\n');
console.log('📋 Summary:\n');

const allGood = mongoVersion && serviceStatus?.includes('started') && portCheck && connectTest;

if (allGood) {
  console.log('✅ MongoDB is properly installed and running!\n');
  console.log('Next steps:');
  console.log('   1. Run: npm run test:mongo');
  console.log('   2. If connection fails, run: npm run fix:mongo');
  console.log('   3. See MONGODB_SETUP.md for authentication setup\n');
} else {
  console.log('⚠️  MongoDB setup needs attention:\n');
  
  if (!mongoVersion) {
    console.log('   • Install MongoDB: brew install mongodb-community@7.0');
  }
  if (serviceStatus && !serviceStatus.includes('started')) {
    console.log('   • Start service: brew services start mongodb-community@7.0');
  }
  if (!portCheck) {
    console.log('   • MongoDB is not listening on port 27017');
    console.log('   • Check logs: tail -f /opt/homebrew/var/log/mongodb/mongo.log');
  }
  if (!connectTest) {
    console.log('   • Cannot connect - verify MongoDB is running');
  }
  console.log('');
}

console.log('📖 Full setup guide: See MONGODB_SETUP.md\n');
