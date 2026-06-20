const db = require('../db');

exports.getTasks = (req, res) => {
  const database = db.read();
  res.json(database.tasks || []);
};

exports.createTask = (req, res) => {
  const { title, description, status, priority, category, dueDate, assigneeId } = req.body;
  if (!title) {
    return res.status(400).json({ message: 'Task title is required.' });
  }

  const database = db.read();
  const newTask = {
    id: `task_${Date.now()}`,
    title,
    description: description || '',
    status: status || 'pending',
    priority: priority || 'Medium',
    category: category || 'General',
    dueDate: dueDate || new Date().toISOString().split('T')[0],
    assigneeId: assigneeId || req.user.id,
    createdAt: new Date().toISOString()
  };

  database.tasks = database.tasks || [];
  database.tasks.push(newTask);
  db.write(database);

  // Audit Log
  db.logActivity(req.user.id, req.user.name, 'TASK_CREATE', `Created task: "${title}" assigned to assignee ID: ${newTask.assigneeId}`);

  // Notification for assignee if not creator
  if (newTask.assigneeId && newTask.assigneeId !== req.user.id) {
    database.notifications = database.notifications || [];
    database.notifications.push({
      id: `notif_${Date.now()}`,
      userId: newTask.assigneeId,
      title: "New Task Assigned",
      message: `"${title}" has been assigned to you by ${req.user.name}.`,
      read: false,
      createdAt: new Date().toISOString()
    });
    db.write(database);
  }

  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, category, dueDate, assigneeId } = req.body;

  const database = db.read();
  const taskIndex = database.tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const oldTask = database.tasks[taskIndex];
  const updatedTask = {
    ...oldTask,
    title: title !== undefined ? title : oldTask.title,
    description: description !== undefined ? description : oldTask.description,
    status: status !== undefined ? status : oldTask.status,
    priority: priority !== undefined ? priority : oldTask.priority,
    category: category !== undefined ? category : oldTask.category,
    dueDate: dueDate !== undefined ? dueDate : oldTask.dueDate,
    assigneeId: assigneeId !== undefined ? assigneeId : oldTask.assigneeId
  };

  database.tasks[taskIndex] = updatedTask;

  // If status changed to completed, adjust productivity metrics
  if (oldTask.status !== 'completed' && updatedTask.status === 'completed') {
    const assignee = updatedTask.assigneeId;
    if (database.team && Array.isArray(database.team)) {
      const member = database.team.find(m => m.userId === assignee);
      if (member) {
        member.tasksCompleted = (member.tasksCompleted || 0) + 1;
        member.productivity = Math.min(100, (member.productivity || 80) + 2);
      }
    }
  }

  db.write(database);

  // Audit Log
  db.logActivity(
    req.user.id,
    req.user.name,
    'TASK_UPDATE',
    `Updated task: "${updatedTask.title}" (Status: ${oldTask.status} -> ${updatedTask.status})`
  );

  // Notify assignee if assignee changed or if status was updated
  if (updatedTask.assigneeId && updatedTask.assigneeId !== req.user.id) {
    database.notifications = database.notifications || [];
    let message = `Task "${updatedTask.title}" has been updated.`;
    if (oldTask.status !== updatedTask.status) {
      message = `Task "${updatedTask.title}" status changed to ${updatedTask.status}.`;
    }
    database.notifications.push({
      id: `notif_${Date.now()}`,
      userId: updatedTask.assigneeId,
      title: "Task Updated",
      message: message,
      read: false,
      createdAt: new Date().toISOString()
    });
    db.write(database);
  }

  res.json(updatedTask);
};

exports.deleteTask = (req, res) => {
  const { id } = req.params;

  const database = db.read();
  const taskIndex = database.tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const task = database.tasks[taskIndex];
  database.tasks.splice(taskIndex, 1);
  db.write(database);

  // Audit Log
  db.logActivity(req.user.id, req.user.name, 'TASK_DELETE', `Deleted task: "${task.title}"`);

  res.json({ message: 'Task deleted successfully.', taskId: id });
};
