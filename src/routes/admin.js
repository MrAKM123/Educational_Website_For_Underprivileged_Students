const express = require('express');
const { db } = require('../db');
const { requireAdmin, verifyCsrf } = require('../middleware/auth');

const router = express.Router();

router.get('/overview', requireAdmin, (_req, res) => {
  const stats = {
    totalUsers: db.prepare('SELECT COUNT(*) AS count FROM users').get().count,
    totalStudents: db.prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'student'").get().count,
    totalDoubts: db.prepare('SELECT COUNT(*) AS count FROM doubts').get().count,
    openDoubts: db.prepare("SELECT COUNT(*) AS count FROM doubts WHERE status = 'open'").get().count,
    totalQuizAttempts: db.prepare('SELECT COUNT(*) AS count FROM quiz_attempts').get().count
  };

  const users = db
    .prepare(
      `SELECT id, name, email, phone, class_level, role, created_at, last_login_at
       FROM users
       ORDER BY id DESC`
    )
    .all();

  res.json({ stats, users });
});

router.patch('/users/:id/role', requireAdmin, verifyCsrf, (req, res) => {
  const targetId = Number.parseInt(req.params.id, 10);
  const role = req.body.role === 'admin' ? 'admin' : 'student';

  if (!Number.isInteger(targetId) || targetId <= 0) {
    return res.status(400).json({ error: 'Invalid user ID.' });
  }
  if (targetId === req.user.id && role !== 'admin') {
    return res.status(400).json({ error: 'You cannot remove your own admin role.' });
  }

  const user = db.prepare('SELECT id FROM users WHERE id = ?').get(targetId);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, targetId);
  res.json({ ok: true, id: targetId, role });
});

module.exports = router;
