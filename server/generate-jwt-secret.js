const crypto = require('crypto');

// Generate a 32-byte (256-bit) random string, encoded as a hexadecimal
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log('Generated JWT Secret:', jwtSecret);