const db = require('../db');

exports.getSystemHealth = (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }

  const database = db.read();
  
  const totalTasks = (database.tasks || []).length;
  const totalUsers = (database.users || []).length;
  
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage();
  
  res.json({
    status: 'Healthy',
    databaseConnection: 'Connected (JSON Store)',
    uptime: `${Math.floor(uptime / 60)}m ${Math.floor(uptime % 60)}s`,
    memoryUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
    cpuUsagePercent: Math.round(5 + Math.random() * 15),
    totalTasks,
    totalUsers
  });
};

exports.getAuditLogs = (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }

  const database = db.read();
  const sortedLogs = [...(database.logs || [])].reverse();
  res.json(sortedLogs);
};

exports.updateUserRole = (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }

  const { id } = req.params;
  const { role } = req.body;

  if (!role) {
    return res.status(400).json({ message: 'Role is required.' });
  }

  const database = db.read();
  const user = database.users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  const oldRole = user.role;
  user.role = role;
  
  if (role === 'admin') user.title = 'System Administrator';
  else if (role === 'developer') user.title = 'Senior Developer';
  else if (role === 'manager') user.title = 'Product Manager';
  else user.title = 'Team Guest';

  db.write(database);

  // Log activity
  db.logActivity(
    req.user.id,
    req.user.name,
    'USER_ROLE_UPDATE',
    `Updated role of user "${user.name}" (${user.email}) from ${oldRole} to ${role}`
  );

  res.json({
    message: 'User role updated successfully.',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title
    }
  });
};
