const express = require('express');
const bcrypt = require('bcryptjs');
const { db } = require('../db');
const { authLimiter } = require('../middleware/security');
const {
  SESSION_COOKIE_NAME,
  SESSION_TTL_DAYS,
  getCookieOptions,
  createSession,
  requireAuth,
  verifyCsrf
} = require('../middleware/auth');

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_RE = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,128}$/;

function formatSafeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    classLevel: row.class_level,
    role: row.role,
    createdAt: row.created_at
  };
}

router.get('/me', (req, res) => {
  if (!req.user || !req.session) {
    return res.json({ user: null, csrfToken: null });
  }
  res.json({
    user: req.user,
    csrfToken: req.session.csrfToken
  });
});

router.post('/register', authLimiter, (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const classLevel = Number.parseInt(req.body.classLevel, 10) || 12;

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ error: 'Please enter your full name (2 to 80 characters).' });
  }
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    return res.status(400).json({ error: 'Please enter a valid phone number or leave it blank.' });
  }
  if (classLevel < 7 || classLevel > 12) {
    return res.status(400).json({ error: 'Class must be between 7 and 12.' });
  }
  if (!PASSWORD_RE.test(password)) {
    return res.status(400).json({
      error: 'Password must be at least 8 characters and include uppercase, lowercase, and a number.'
    });
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const result = db.prepare(
    `INSERT INTO users (name, email, phone, class_level, role, password_hash, last_login_at)
     VALUES (?, ?, ?, ?, 'student', ?, datetime('now'))`
  ).run(name, email, phone, classLevel, passwordHash);

  const userId = Number(result.lastInsertRowid);
  const userRow = db.prepare(
    'SELECT id, name, email, phone, class_level, role, created_at FROM users WHERE id = ?'
  ).get(userId);

  const { sessionId, csrfToken } = createSession(userId);
  res.cookie(SESSION_COOKIE_NAME, sessionId, getCookieOptions(SESSION_TTL_DAYS * 24 * 60 * 60 * 1000));

  res.status(201).json({
    user: formatSafeUser(userRow),
    csrfToken
  });
});

router.post('/login', authLimiter, (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!EMAIL_RE.test(email) || !password) {
    return res.status(400).json({ error: 'Please enter your email and password.' });
  }

  const userRow = db.prepare(
    'SELECT id, name, email, phone, class_level, role, password_hash, created_at FROM users WHERE email = ?'
  ).get(email);

  if (!userRow || !bcrypt.compareSync(password, userRow.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  db.prepare(`UPDATE users SET last_login_at = datetime('now') WHERE id = ?`).run(userRow.id);
  const { sessionId, csrfToken } = createSession(userRow.id);
  res.cookie(SESSION_COOKIE_NAME, sessionId, getCookieOptions(SESSION_TTL_DAYS * 24 * 60 * 60 * 1000));

  res.json({
    user: formatSafeUser(userRow),
    csrfToken
  });
});

router.post('/demo', authLimiter, (_req, res) => {
  const demoRow = db.prepare(
    `SELECT id, name, email, phone, class_level, role, created_at
     FROM users
     WHERE email = 'demo.student@edu4all.local' AND role = 'student'`
  ).get();

  if (!demoRow) {
    return res.status(404).json({ error: 'Demo student account is unavailable.' });
  }

  db.prepare(`UPDATE users SET last_login_at = datetime('now') WHERE id = ?`).run(demoRow.id);
  const { sessionId, csrfToken } = createSession(demoRow.id);
  res.cookie(SESSION_COOKIE_NAME, sessionId, getCookieOptions(SESSION_TTL_DAYS * 24 * 60 * 60 * 1000));

  res.json({
    user: formatSafeUser(demoRow),
    csrfToken
  });
});

router.post('/logout', verifyCsrf, (req, res) => {
  if (req.session) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(req.session.id);
  }
  res.clearCookie(SESSION_COOKIE_NAME, getCookieOptions(0));
  res.setHeader('Clear-Site-Data', '"cookies", "storage"');
  res.json({ ok: true });
});

router.patch('/profile', requireAuth, verifyCsrf, (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const classLevel = Number.parseInt(req.body.classLevel, 10);

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ error: 'Name must be between 2 and 80 characters.' });
  }
  if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    return res.status(400).json({ error: 'Please enter a valid phone number.' });
  }
  if (!Number.isInteger(classLevel) || classLevel < 7 || classLevel > 12) {
    return res.status(400).json({ error: 'Class must be between 7 and 12.' });
  }

  db.prepare('UPDATE users SET name = ?, phone = ?, class_level = ? WHERE id = ?').run(
    name,
    phone,
    classLevel,
    req.user.id
  );

  const updated = db.prepare(
    'SELECT id, name, email, phone, class_level, role, created_at FROM users WHERE id = ?'
  ).get(req.user.id);

  res.json({ user: formatSafeUser(updated) });
});

module.exports = router;
