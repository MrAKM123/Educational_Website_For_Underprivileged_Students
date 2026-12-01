const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const bcrypt = require('bcryptjs');

const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'edu4all.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT DEFAULT '',
    class_level INTEGER NOT NULL DEFAULT 12 CHECK (class_level BETWEEN 7 AND 12),
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    last_login_at TEXT
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    csrf_token TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS doubts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    class_level INTEGER NOT NULL CHECK (class_level BETWEEN 7 AND 12),
    subject TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    image_path TEXT,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS doubt_replies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    doubt_id INTEGER NOT NULL REFERENCES doubts(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    is_mentor INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    class_level INTEGER NOT NULL CHECK (class_level BETWEEN 7 AND 12),
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS study_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    resource_type TEXT NOT NULL CHECK (resource_type IN ('lecture', 'note')),
    resource_key TEXT NOT NULL,
    completed_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, resource_type, resource_key)
  );
`);

function seedInitialData() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'akashmaurya2905@gmail.com').trim().toLowerCase();
  const adminName = (process.env.ADMIN_NAME || 'Akash Kumar Maurya').trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Edu4all@2026';

  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  let adminId;

  if (!existingAdmin) {
    const hash = bcrypt.hashSync(adminPassword, 10);
    const result = db.prepare(
      `INSERT INTO users (name, email, phone, class_level, role, password_hash)
       VALUES (?, ?, ?, ?, 'admin', ?)`
    ).run(adminName, adminEmail, '7860401200', 12, hash);
    adminId = Number(result.lastInsertRowid);
  } else {
    adminId = existingAdmin.id;
  }

  const demoEmail = 'demo.student@edu4all.local';
  const existingDemo = db.prepare('SELECT id FROM users WHERE email = ?').get(demoEmail);
  if (!existingDemo) {
    const demoHash = bcrypt.hashSync('DemoStudent@2026', 10);
    db.prepare(
      `INSERT INTO users (name, email, phone, class_level, role, password_hash)
       VALUES ('Demo Student', ?, '', 12, 'student', ?)`
    ).run(demoEmail, demoHash);
  }

  const doubtCount = db.prepare('SELECT COUNT(*) AS count FROM doubts').get().count;
  if (doubtCount === 0) {
    const sampleDoubts = [
      {
        class_level: 12,
        subject: 'Physics',
        title: 'Why is drift velocity of electrons very small even when current flows instantly?',
        body: 'In Class 12 Current Electricity, drift velocity is only around 10^-4 m/s, yet a bulb glows the moment we switch it on. How does that happen?',
        status: 'resolved',
        reply: 'Great question! When you close the switch, the electric field propagates along the wire at nearly the speed of light, setting all free electrons in the circuit into motion almost simultaneously — even though each individual electron drifts slowly.'
      },
      {
        class_level: 10,
        subject: 'Mathematics',
        title: 'How to remember which trigonometric ratios are positive in each quadrant?',
        body: 'I always mix up sin, cos, and tan signs in Quadrant II and III during board practice questions.',
        status: 'resolved',
        reply: 'Use "Add Sugar To Coffee" (ASTC) going anti-clockwise from Quadrant I: I = All positive, II = Sin/Cosec positive, III = Tan/Cot positive, IV = Cos/Sec positive.'
      },
      {
        class_level: 12,
        subject: 'Chemistry',
        title: 'Difference between order of reaction and molecularity?',
        body: 'Can order of reaction be zero or fractional? What about molecularity in Chemical Kinetics?',
        status: 'open',
        reply: null
      }
    ];

    const insertDoubt = db.prepare(
      `INSERT INTO doubts (user_id, class_level, subject, title, body, status)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    const insertReply = db.prepare(
      `INSERT INTO doubt_replies (doubt_id, user_id, body, is_mentor)
       VALUES (?, ?, ?, 1)`
    );

    for (const item of sampleDoubts) {
      const res = insertDoubt.run(adminId, item.class_level, item.subject, item.title, item.body, item.status);
      if (item.reply) {
        insertReply.run(Number(res.lastInsertRowid), adminId, item.reply);
      }
    }
  }
}

seedInitialData();

function pruneExpiredSessions() {
  db.prepare(`DELETE FROM sessions WHERE datetime(expires_at) <= datetime('now')`).run();
}

module.exports = { db, pruneExpiredSessions };
