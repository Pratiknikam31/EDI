const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'ayuraksha_dev_jwt_secret', {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
