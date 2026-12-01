const express = require('express');
const { db } = require('../db');
const { quizzes, getPublicQuizList, getQuizQuestionsForClient } = require('../data/quizzes');
const { requireAuth, verifyCsrf } = require('../middleware/auth');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ subjects: getPublicQuizList() });
});

router.get('/history/me', requireAuth, (req, res) => {
  const attempts = db
    .prepare(
      `SELECT id, subject, class_level, score, total, created_at
       FROM quiz_attempts
       WHERE user_id = ?
       ORDER BY id DESC
       LIMIT 25`
    )
    .all(req.user.id);

  res.json({ attempts });
});

router.get('/:subject', (req, res) => {
  const subject = req.params.subject;
  const quiz = getQuizQuestionsForClient(subject);
  if (!quiz) {
    return res.status(404).json({ error: 'Quiz subject not found.' });
  }
  res.json(quiz);
});

router.post('/submit', verifyCsrf, (req, res) => {
  const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : '';
  const answers = req.body.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
  const classLevel = Number.parseInt(req.body.classLevel, 10) || req.user?.classLevel || 12;

  const quiz = quizzes[subject];
  if (!quiz) {
    return res.status(404).json({ error: 'Quiz subject not found.' });
  }

  let score = 0;
  const breakdown = quiz.questions.map((q) => {
    const selected = Number.isInteger(answers[q.id]) ? answers[q.id] : Number.parseInt(answers[q.id], 10);
    const isCorrect = selected === q.answerIndex;
    if (isCorrect) score += 1;
    return {
      id: q.id,
      question: q.question,
      selectedIndex: Number.isInteger(selected) ? selected : null,
      correctIndex: q.answerIndex,
      correctOption: q.options[q.answerIndex],
      isCorrect,
      explanation: q.explanation
    };
  });

  const total = quiz.questions.length;
  let saved = false;

  if (req.user) {
    const safeClass = classLevel >= 7 && classLevel <= 12 ? classLevel : 12;
    db.prepare(
      `INSERT INTO quiz_attempts (user_id, subject, class_level, score, total)
       VALUES (?, ?, ?, ?, ?)`
    ).run(req.user.id, subject, safeClass, score, total);
    saved = true;
  }

  res.json({
    subject,
    score,
    total,
    saved,
    breakdown
  });
});

module.exports = router;
