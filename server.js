const path = require('node:path');
const express = require('express');
const cookieParser = require('cookie-parser');
const { pruneExpiredSessions } = require('./src/db');
const {
  securityHeaders,
  permissionsAndHeaders,
  fetchMetadataGuard,
  apiLimiter
} = require('./src/middleware/security');
const { attachSession } = require('./src/middleware/auth');

const authRoutes = require('./src/routes/auth');
const curriculumRoutes = require('./src/routes/curriculum');
const doubtRoutes = require('./src/routes/doubts');
const quizRoutes = require('./src/routes/quiz');
const adminRoutes = require('./src/routes/admin');

const app = express();
const PORT = Number.parseInt(process.env.PORT, 10) || 3000;

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.disable('x-powered-by');
app.use(securityHeaders);
app.use(permissionsAndHeaders);
app.use(cookieParser());
app.use(express.json({ limit: '256kb' }));
app.use(express.urlencoded({ extended: false, limit: '256kb' }));
app.use(attachSession);

// Require sign-in before accessing the landing page or any study pages
function requirePageAuth(req, res, next) {
  if (!req.user) {
    const target = req.originalUrl || '/index.html';
    if (target === '/' || target === '/index.html') {
      return res.redirect('/pages/login.html');
    }
    return res.redirect(`/pages/login.html?next=${encodeURIComponent(target)}`);
  }
  next();
}

app.get(['/', '/index.html'], requirePageAuth);
app.get('/pages/lecture.html', requirePageAuth);
app.get('/pages/notes.html', requirePageAuth);
app.get('/pages/doubt.html', requirePageAuth);
app.get('/pages/quiz.html', requirePageAuth);
app.get('/pages/dashboard.html', requirePageAuth);

app.get('/pages/admin.html', (req, res, next) => {
  if (!req.user) {
    return res.redirect('/pages/login.html?next=/pages/admin.html');
  }
  if (req.user.role !== 'admin') {
    return res.redirect('/pages/dashboard.html');
  }
  next();
});

// Clean redirects for legacy page paths
app.get('/pages/class12.html', (_req, res) => res.redirect('/pages/lecture.html?class=12'));
app.get('/pages/note12.html', (_req, res) => res.redirect('/pages/notes.html?class=12'));
app.get('/pages/students.html', (_req, res) => res.redirect('/pages/admin.html'));

// API middleware & routes
app.use('/api', apiLimiter, fetchMetadataGuard);
app.use('/api/auth', authRoutes);
app.use('/api', curriculumRoutes);
app.use('/api/doubts', doubtRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'edu4all' });
});

// Serve uploaded doubt screenshots safely
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'), {
    fallthrough: false,
    setHeaders: (res) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }
  })
);

// Serve static frontend files strictly from public/
app.use(express.static(path.join(__dirname, 'public')));

app.use((err, _req, res, _next) => {
  if (err && err.status === 404) {
    return res.status(404).send('Not found');
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

pruneExpiredSessions();
setInterval(pruneExpiredSessions, 60 * 60 * 1000).unref();

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Edu4all running at http://localhost:${PORT}`);
  });
}

module.exports = app;
