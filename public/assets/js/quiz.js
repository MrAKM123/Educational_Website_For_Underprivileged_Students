document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const pillsEl = document.getElementById('quiz-subject-pills');
  const statusEl = document.getElementById('quiz-status');
  const workspaceEl = document.getElementById('quiz-workspace');

  const session = await refreshSession();
  let subjects = [];
  let activeSubject = null;

  async function initSubjects() {
    try {
      const data = await apiFetch('/api/quiz');
      subjects = data.subjects || [];
      if (subjects.length) {
        activeSubject = subjects[0].subject;
        renderSubjectPills();
        loadQuiz(activeSubject);
      }
    } catch (err) {
      workspaceEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  function renderSubjectPills() {
    pillsEl.replaceChildren();
    for (const item of subjects) {
      const btn = el(
        'button',
        {
          type: 'button',
          className: `class-pill${item.subject === activeSubject ? ' is-active' : ''}`,
          'aria-pressed': String(item.subject === activeSubject)
        },
        `${item.subject} (${item.questionCount})`
      );
      btn.addEventListener('click', () => {
        activeSubject = item.subject;
        renderSubjectPills();
        loadQuiz(item.subject);
      });
      pillsEl.append(btn);
    }
  }

  async function loadQuiz(subject) {
    statusEl.replaceChildren();
    workspaceEl.replaceChildren(el('p', {}, 'Loading questions...'));
    try {
      const quiz = await apiFetch(`/api/quiz/${encodeURIComponent(subject)}`);
      renderQuizForm(quiz);
    } catch (err) {
      workspaceEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  function renderQuizForm(quiz) {
    workspaceEl.replaceChildren();
    workspaceEl.append(
      el('h2', {}, `${quiz.subject} Quiz`),
      el('p', { className: 'hint' }, quiz.description)
    );

    const form = el('form', { className: 'form-stack' });
    quiz.questions.forEach((q, idx) => {
      const fieldset = el('fieldset', { className: 'card' });
      fieldset.append(el('legend', {}, `${idx + 1}. ${q.question}`));

      const optsWrap = el('div', { className: 'quiz-options' });
      q.options.forEach((optText, optIdx) => {
        const inputId = `${q.id}-opt-${optIdx}`;
        const label = el('label', { className: 'quiz-option', for: inputId });
        const radio = el('input', {
          type: 'radio',
          id: inputId,
          name: q.id,
          value: String(optIdx),
          required: 'true'
        });
        label.append(radio, el('span', {}, optText));
        optsWrap.append(label);
      });

      fieldset.append(optsWrap);
      form.append(fieldset);
    });

    const submitBtn = el('button', { type: 'submit', className: 'btn btn-primary' }, 'Submit Quiz');
    form.append(submitBtn);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Grading...';
      const answers = {};
      for (const q of quiz.questions) {
        const checked = form.querySelector(`input[name="${q.id}"]:checked`);
        if (checked) answers[q.id] = Number.parseInt(checked.value, 10);
      }

      try {
        const result = await apiFetch('/api/quiz/submit', {
          method: 'POST',
          body: {
            subject: quiz.subject,
            classLevel: session.user?.classLevel || 12,
            answers
          }
        });
        renderResults(result, quiz.subject);
      } catch (err) {
        statusEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Quiz';
      }
    });

    workspaceEl.append(form);
  }

  function renderResults(result, subject) {
    workspaceEl.replaceChildren();
    const banner = el(
      'div',
      { className: 'alert alert-success' },
      `You scored ${result.score} out of ${result.total} in ${result.subject}! ${
        result.saved ? 'Score saved to your dashboard.' : 'Sign in to save your quiz history.'
      }`
    );
    workspaceEl.append(banner);

    result.breakdown.forEach((item, idx) => {
      const card = el('div', {
        className: `quiz-result-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}`
      });
      card.append(
        el('strong', {}, `${idx + 1}. ${item.question}`),
        el(
          'p',
          {},
          item.isCorrect
            ? `Correct: ${item.correctOption}`
            : `Incorrect — Correct Answer: ${item.correctOption}`
        ),
        el('p', { className: 'hint' }, item.explanation)
      );
      workspaceEl.append(card);
    });

    const retryBtn = el('button', { type: 'button', className: 'btn btn-primary' }, 'Try Again');
    retryBtn.addEventListener('click', () => loadQuiz(subject));
    workspaceEl.append(retryBtn);
  }

  initSubjects();
});
