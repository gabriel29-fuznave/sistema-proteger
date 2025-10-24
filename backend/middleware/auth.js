const jwt = require('jsonwebtoken');
const logger = require('../logger');
module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token não fornecido' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'SECRET_KEY');
    req.user = payload; next();
  } catch (err) {
    logger.error('Auth error: ' + err.message);
    return res.status(401).json({ message: 'Token inválido' });
  }
};
