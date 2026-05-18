const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('social.db');


db.run(`
    CREATE TABLE IF NOT EXISTS user(
    id INTEGER PRIMARY KEY AUTOINCREMENTAL,
    email TEXT NOT NULL,
    username TEXT NOT NULL,
    password EXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXIST post(
    id INTEGER PRIMARY KEY AUTOINCREMENTAL,
    user_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    media_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(id)
    );
    `)


// db.run(`
//   CREATE TABLE IF NOT EXISTS todos (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     title TEXT NOT NULL,
//     created_at DATETIME DEFAULT CURRENT_TIMESTAMP
//   )
// `);
module.exports = db;