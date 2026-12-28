const crypto = require('crypto');

const generatePassword = () => {
  return crypto.randomBytes(6).toString('base64url');
};

module.exports = {
  generatePassword
};
