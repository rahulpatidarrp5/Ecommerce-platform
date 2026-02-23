const crypto = require('crypto');

// Generate secure random strings for JWT secrets
function generateSecureSecret(length = 64) {
  return crypto.randomBytes(length).toString('hex');
}

console.log('🔐 Generated JWT Secrets:');
console.log('=====================================');
console.log(`JWT_SECRET=${generateSecureSecret()}`);
console.log(`JWT_REFRESH_SECRET=${generateSecureSecret()}`);
console.log('=====================================');
console.log('✅ Copy these to your server/.env file');
console.log('⚠️  Keep these secrets secure and never commit to git!');
