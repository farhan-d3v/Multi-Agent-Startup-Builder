const sqlite3 = require("sqlite3").verbose();

// creates file automatically
const db = new sqlite3.Database("startup.db");

// create table
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS startups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      idea TEXT,
      idea_analysis TEXT,
      research TEXT,
      product_plan TEXT,
      review TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;