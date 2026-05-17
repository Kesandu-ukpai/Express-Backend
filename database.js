const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('todo.db');

db.run(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
module.exports = db;