const express = require('express');
const { db } = require('../db');
const { curriculum } = require('../data/curriculum');
const { requireAuth, verifyCsrf } = require('../middleware/auth');

const router = express.Router();

router.get('/curriculum', (req, res) => {
  const classParam = req.query.class ? Number.parseInt(req.query.class, 10) : null;
  const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  if (classParam && curriculum[classParam]) {
    const classData = curriculum[classParam];
    if (!query) {
      return res.json({ classLevel: classParam, data: classData });
    }
    const filteredSubjects = classData.subjects
      .map((subject) => {
        const subjectMatches = subject.name.toLowerCase().includes(query);
        const matchingChapters = subject.chapters.filter(
          (ch) =>
            subjectMatches ||
            ch.title.toLowerCase().includes(query) ||
            ch.summary.toLowerCase().includes(query)
        );
        return matchingChapters.length ? { ...subject, chapters: matchingChapters } : null;
      })
      .filter(Boolean);

    return res.json({
      classLevel: classParam,
      data: { ...classData, subjects: filteredSubjects }
    });
  }

  res.json({ classes: curriculum });
});

router.get('/progress', requireAuth, (req, res) => {
  const rows = db
    .prepare(
      `SELECT resource_type, resource_key, completed_at
       FROM study_progress
       WHERE user_id = ?
       ORDER BY completed_at DESC`
    )
    .all(req.user.id);

  res.json({ items: rows });
});

router.post('/progress/toggle', requireAuth, verifyCsrf, (req, res) => {
  const resourceType = req.body.resourceType;
  const resourceKey = typeof req.body.resourceKey === 'string' ? req.body.resourceKey.trim() : '';

  if (!['lecture', 'note'].includes(resourceType) || !resourceKey || resourceKey.length > 80) {
    return res.status(400).json({ error: 'Invalid progress item.' });
  }

  const existing = db
    .prepare(
      'SELECT id FROM study_progress WHERE user_id = ? AND resource_type = ? AND resource_key = ?'
    )
    .get(req.user.id, resourceType, resourceKey);

  if (existing) {
    db.prepare('DELETE FROM study_progress WHERE id = ?').run(existing.id);
    return res.json({ completed: false, resourceType, resourceKey });
  }

  db.prepare(
    'INSERT INTO study_progress (user_id, resource_type, resource_key) VALUES (?, ?, ?)'
  ).run(req.user.id, resourceType, resourceKey);

  res.json({ completed: true, resourceType, resourceKey });
});

module.exports = router;
