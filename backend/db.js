const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'data', 'db.json');

// Ensure db directory exists
const dir = path.dirname(dbPath);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading db.json, returning empty structure:", err);
    return { users: [], tasks: [], team: [], notifications: [], logs: [] };
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing db.json:", err);
  }
}

// Automatically hash plaintext passwords on boot
function initializeDB() {
  const db = readDB();
  let modified = false;
  
  if (db.users && Array.isArray(db.users)) {
    db.users = db.users.map(user => {
      // If password is not hashed (bcrypt hashes start with $2a$ or $2b$)
      if (user.password && !user.password.startsWith('$2a$') && !user.password.startsWith('$2b$')) {
        const salt = bcrypt.genSaltSync(10);
        user.password = bcrypt.hashSync(user.password, salt);
        modified = true;
      }
      return user;
    });
  }
  
  if (modified) {
    writeDB(db);
    console.log("Database initialized: plain passwords secured.");
  } else {
    console.log("Database initialized: all passwords already secure.");
  }
}

initializeDB();

module.exports = {
  read: readDB,
  write: writeDB,
  
  // Custom helper to write a log
  logActivity: (userId, userName, action, details) => {
    const db = readDB();
    const newLog = {
      id: `log_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      userId,
      userName,
      action,
      details
    };
    db.logs = db.logs || [];
    db.logs.push(newLog);
    writeDB(db);
    return newLog;
  }
};
