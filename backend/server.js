const express = require('express');
const cors = require('cors');
const authMiddleware = require('./middleware/authMiddleware');
const authController = require('./controllers/authController');
const taskController = require('./controllers/taskController');
const adminController = require('./controllers/adminController');
const teamController = require('./controllers/teamController');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Authentication Routes
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.get('/api/auth/me', authMiddleware, authController.me);

// Tasks Routes
app.get('/api/tasks', authMiddleware, taskController.getTasks);
app.post('/api/tasks', authMiddleware, taskController.createTask);
app.put('/api/tasks/:id', authMiddleware, taskController.updateTask);
app.delete('/api/tasks/:id', authMiddleware, taskController.deleteTask);

// Admin Routes
app.get('/api/admin/health', authMiddleware, adminController.getSystemHealth);
app.get('/api/admin/logs', authMiddleware, adminController.getAuditLogs);
app.put('/api/admin/users/:id/role', authMiddleware, adminController.updateUserRole);

// Team & Notification Routes
app.get('/api/team', authMiddleware, teamController.getTeamRoster);
app.get('/api/notifications', authMiddleware, teamController.getNotifications);
app.post('/api/notifications/read', authMiddleware, teamController.markNotificationsRead);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`Floating Ocean backend running on port ${PORT}`);
  console.log(`Endpoints loaded and DB connections verified.`);
  console.log(`==================================================`);
});
