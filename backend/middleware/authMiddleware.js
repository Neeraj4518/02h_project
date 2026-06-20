const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = 'floating-ocean-secret-key';

module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'No authorization header provided.' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Token missing.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const database = db.read();
    const user = database.users.find(u => u.id === decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists.' });
    }
    
    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      title: user.title,
      status: user.status
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};
