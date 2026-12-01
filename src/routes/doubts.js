const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const multer = require('multer');
const { db } = require('../db');
const { requireAuth, verifyCsrf } = require('../middleware/auth');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const ALLOWED_MIME = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp'
};

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const ext = ALLOWED_MIME[file.mimetype] || '.bin';
      cb(null, `${crypto.randomBytes(16).toString('hex')}${ext}`);
    }
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME[file.mimetype]) {
      return cb(new Error('Only PNG, JPG, and WebP screenshots (max 2 MB) are allowed.'));
    }
    cb(null, true);
  }
});

const VALID_SUBJECTS = new Set(['Physics', 'Chemistry', 'Mathematics', 'Science', 'English', 'General']);

router.get('/', (req, res) => {
  const classLevel = req.query.class ? Number.parseInt(req.query.class, 10) : null;
  const subject = typeof req.query.subject === 'string' ? req.query.subject.trim() : '';
  const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const where = [];
  const params = [];

  if (classLevel >= 7 && classLevel <= 12) {
    where.push('d.class_level = ?');
    params.push(classLevel);
  }
  if (subject && VALID_SUBJECTS.has(subject)) {
    where.push('d.subject = ?');
    params.push(subject);
  }
  if (status === 'open' || status === 'resolved') {
    where.push('d.status = ?');
    params.push(status);
  }

  const sqlWhere = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const doubts = db
    .prepare(
      `SELECT
         d.id,
         d.user_id,
         d.class_level,
         d.subject,
         d.title,
         d.body,
         d.image_path,
         d.status,
         d.created_at,
         u.name AS author_name,
         u.role AS author_role
       FROM doubts d
       JOIN users u ON u.id = d.user_id
       ${sqlWhere}
       ORDER BY d.id DESC
       LIMIT 60`
    )
    .all(...params);

  const replyStmt = db.prepare(
    `SELECT
       r.id,
       r.doubt_id,
       r.user_id,
       r.body,
       r.is_mentor,
       r.created_at,
       u.name AS author_name,
       u.role AS author_role
     FROM doubt_replies r
     JOIN users u ON u.id = r.user_id
     WHERE r.doubt_id = ?
     ORDER BY r.id ASC`
  );

  const enriched = doubts
    .map((d) => ({
      id: d.id,
      userId: d.user_id,
      classLevel: d.class_level,
      subject: d.subject,
      title: d.title,
      body: d.body,
      imageUrl: d.image_path ? `/uploads/${path.basename(d.image_path)}` : null,
      status: d.status,
      createdAt: d.created_at,
      authorName: d.author_name,
      authorRole: d.author_role,
      canManage: Boolean(req.user && (req.user.id === d.user_id || req.user.role === 'admin')),
      replies: replyStmt.all(d.id).map((r) => ({
        id: r.id,
        body: r.body,
        isMentor: Boolean(r.is_mentor),
        createdAt: r.created_at,
        authorName: r.author_name,
        authorRole: r.author_role
      }))
    }))
    .filter((item) => {
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q)
      );
    });

  res.json({ doubts: enriched });
});

router.post('/', requireAuth, verifyCsrf, (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Invalid screenshot upload.' });
    }

    const classLevel = Number.parseInt(req.body.classLevel, 10) || req.user.classLevel || 12;
    const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : '';
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const body = typeof req.body.body === 'string' ? req.body.body.trim() : '';

    if (classLevel < 7 || classLevel > 12) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Class must be between 7 and 12.' });
    }
    if (!VALID_SUBJECTS.has(subject)) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Please pick a valid subject.' });
    }
    if (title.length < 5 || title.length > 140) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Doubt title must be 5 to 140 characters.' });
    }
    if (body.length < 10 || body.length > 2000) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Please explain your doubt in 10 to 2000 characters.' });
    }

    const imageName = req.file ? req.file.filename : null;
    const result = db
      .prepare(
        `INSERT INTO doubts (user_id, class_level, subject, title, body, image_path)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(req.user.id, classLevel, subject, title, body, imageName);

    res.status(201).json({ id: Number(result.lastInsertRowid) });
  });
});

router.post('/:id/replies', requireAuth, verifyCsrf, (req, res) => {
  const doubtId = Number.parseInt(req.params.id, 10);
  const body = typeof req.body.body === 'string' ? req.body.body.trim() : '';

  if (!Number.isInteger(doubtId) || doubtId <= 0) {
    return res.status(400).json({ error: 'Invalid doubt ID.' });
  }
  if (body.length < 2 || body.length > 2000) {
    return res.status(400).json({ error: 'Reply must be between 2 and 2000 characters.' });
  }

  const doubt = db.prepare('SELECT id FROM doubts WHERE id = ?').get(doubtId);
  if (!doubt) {
    return res.status(404).json({ error: 'Doubt not found.' });
  }

  const isMentor = req.user.role === 'admin' ? 1 : 0;
  const result = db
    .prepare(
      `INSERT INTO doubt_replies (doubt_id, user_id, body, is_mentor)
       VALUES (?, ?, ?, ?)`
    )
    .run(doubtId, req.user.id, body, isMentor);

  res.status(201).json({ id: Number(result.lastInsertRowid) });
});

router.patch('/:id/status', requireAuth, verifyCsrf, (req, res) => {
  const doubtId = Number.parseInt(req.params.id, 10);
  const status = req.body.status === 'resolved' ? 'resolved' : 'open';

  const doubt = db.prepare('SELECT id, user_id FROM doubts WHERE id = ?').get(doubtId);
  if (!doubt) {
    return res.status(404).json({ error: 'Doubt not found.' });
  }
  if (doubt.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only the author or an admin can update this doubt.' });
  }

  db.prepare('UPDATE doubts SET status = ? WHERE id = ?').run(status, doubtId);
  res.json({ ok: true, status });
});

router.delete('/:id', requireAuth, verifyCsrf, (req, res) => {
  const doubtId = Number.parseInt(req.params.id, 10);
  const doubt = db.prepare('SELECT id, user_id, image_path FROM doubts WHERE id = ?').get(doubtId);
  if (!doubt) {
    return res.status(404).json({ error: 'Doubt not found.' });
  }
  if (doubt.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Not allowed to delete this doubt.' });
  }

  db.prepare('DELETE FROM doubts WHERE id = ?').run(doubtId);
  if (doubt.image_path) {
    fs.unlink(path.join(uploadDir, path.basename(doubt.image_path)), () => {});
  }
  res.json({ ok: true });
});

module.exports = router;
