const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data/status.db");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS status (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            completed TEXT,
            progress TEXT,
            blockers TEXT,
            nextplan TEXT,
            date TEXT
        )
    `);
});

module.exports = db;
