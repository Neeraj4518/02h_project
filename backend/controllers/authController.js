const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'floating-ocean-secret-key';

exports.register = (req, res) => {
  const { email, password, name, role } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ message: 'All fields (email, password, name) are required.' });
  }

  const database = db.read();
  const existingUser = database.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ message: 'User with this email already exists.' });
  }

  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);

  const newUser = {
    id: `user_${Date.now()}`,
    email: email.toLowerCase(),
    password: hashedPassword,
    name,
    role: role || 'developer',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
    title: role === 'admin' ? 'System Administrator' : 'Software Engineer',
    status: 'Active'
  };

  database.users.push(newUser);
  
  // Set default details in team roster
  database.team = database.team || [];
  database.team.push({
    userId: newUser.id,
    productivity: 100,
    tasksCompleted: 0,
    department: role === 'admin' ? 'Management' : 'Engineering'
  });

  db.write(database);

  // Write notification
  const notifId = `notif_${Date.now()}`;
  database.notifications = database.notifications || [];
  database.notifications.push({
    id: notifId,
    userId: newUser.id,
    title: "Welcome aboard!",
    message: `Hi ${name}, welcome to the Floating Ocean workspace!`,
    read: false,
    createdAt: new Date().toISOString()
  });
  db.write(database);

  // Log activity
  db.logActivity(newUser.id, newUser.name, 'USER_REGISTER', `User registered with role: ${newUser.role}`);

  // Create token
  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '24h' });

  res.status(201).json({
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      avatar: newUser.avatar,
      title: newUser.title,
      status: newUser.status
    }
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const database = db.read();
  const user = database.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  // Log activity
  db.logActivity(user.id, user.name, 'USER_LOGIN', `User logged in.`);

  // Create token
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      title: user.title,
      status: user.status
    }
  });
};

exports.me = (req, res) => {
  res.json({ user: req.user });
};
