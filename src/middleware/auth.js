const crypto = require('node:crypto');
const { db } = require('../db');

const isProd = process.env.NODE_ENV === 'production';
const SESSION_COOKIE_NAME = isProd ? '__Host-edu4all_sid' : 'edu4all_sid';
const SESSION_TTL_DAYS = 7;

function getCookieOptions(maxAgeMs) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: isProd,
    maxAge: maxAgeMs
  };
}

function createSession(userId) {
  const sessionId = crypto.randomBytes(32).toString('hex');
  const csrfToken = crypto.randomBytes(24).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000).toISOString();

  db.prepare(
    `INSERT INTO sessions (id, user_id, csrf_token, expires_at)
     VALUES (?, ?, ?, ?)`
  ).run(sessionId, userId, csrfToken, expiresAt);

  return { sessionId, csrfToken, expiresAt };
}

function attachSession(req, res, next) {
  req.user = null;
  req.session = null;

  const sessionId = req.cookies?.[SESSION_COOKIE_NAME];
  if (!sessionId || typeof sessionId !== 'string') {
    return next();
  }

  const row = db.prepare(
    `SELECT
       s.id AS session_id,
       s.csrf_token,
       s.expires_at,
       u.id AS user_id,
       u.name,
       u.email,
       u.phone,
       u.class_level,
       u.role,
       u.created_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = ? AND datetime(s.expires_at) > datetime('now')`
  ).get(sessionId);

  if (!row) {
    res.clearCookie(SESSION_COOKIE_NAME, getCookieOptions(0));
    return next();
  }

  req.session = {
    id: row.session_id,
    csrfToken: row.csrf_token,
    expiresAt: row.expires_at
  };
  req.user = {
    id: row.user_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    classLevel: row.class_level,
    role: row.role,
    createdAt: row.created_at
  };

  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Please sign in to continue.' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Administrator access required.' });
  }
  next();
}

function verifyCsrf(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }
  if (!req.session) {
    return next();
  }
  const incoming = req.get('X-CSRF-Token') || '';
  const expected = req.session.csrfToken || '';
  const a = Buffer.from(incoming, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(403).json({ error: 'Invalid security token. Please refresh the page and try again.' });
  }
  next();
}

module.exports = {
  SESSION_COOKIE_NAME,
  SESSION_TTL_DAYS,
  getCookieOptions,
  createSession,
  attachSession,
  requireAuth,
  requireAdmin,
  verifyCsrf
};
