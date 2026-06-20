const db = require('../db');

exports.getTeamRoster = (req, res) => {
  const database = db.read();
  
  const teamRoster = database.users.map(user => {
    const metrics = (database.team || []).find(t => t.userId === user.id) || {
      productivity: 100,
      tasksCompleted: 0,
      department: 'Engineering'
    };
    
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      title: user.title,
      status: user.status,
      productivity: metrics.productivity,
      tasksCompleted: metrics.tasksCompleted,
      department: metrics.department
    };
  });

  res.json(teamRoster);
};

exports.getNotifications = (req, res) => {
  const database = db.read();
  const userNotifs = (database.notifications || [])
    .filter(n => n.userId === req.user.id)
    .reverse();
  res.json(userNotifs);
};

exports.markNotificationsRead = (req, res) => {
  const database = db.read();
  if (database.notifications && Array.isArray(database.notifications)) {
    database.notifications = database.notifications.map(n => {
      if (n.userId === req.user.id) {
        n.read = true;
      }
      return n;
    });
    db.write(database);
  }
  res.json({ message: 'All notifications marked as read.' });
};
