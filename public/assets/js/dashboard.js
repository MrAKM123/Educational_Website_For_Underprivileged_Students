document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const session = await refreshSession();
  if (!session.user) {
    window.location.replace('/pages/login.html?next=/pages/dashboard.html');
    return;
  }

  const user = session.user;
  document.getElementById('dash-greeting').textContent = `Welcome back, ${user.name}`;
  document.getElementById('dash-subtitle').textContent = `Class ${user.classLevel} · ${user.email}`;

  const profName = document.getElementById('prof-name');
  const profEmail = document.getElementById('prof-email');
  const profPhone = document.getElementById('prof-phone');
  const profClass = document.getElementById('prof-class');
  const profFeedback = document.getElementById('profile-feedback');

  profName.value = user.name;
  profEmail.value = user.email;
  profPhone.value = user.phone || '';
  profClass.value = String(user.classLevel);

  const statsEl = document.getElementById('dash-stats');
  const historyBody = document.getElementById('quiz-history-body');

  async function loadDashboardData() {
    try {
      const [progressData, quizData] = await Promise.all([
        apiFetch('/api/progress'),
        apiFetch('/api/quiz/history/me')
      ]);

      const lecturesDone = progressData.items.filter((i) => i.resource_type === 'lecture').length;
      const notesDone = progressData.items.filter((i) => i.resource_type === 'note').length;
      const attempts = quizData.attempts || [];

      statsEl.replaceChildren();
      const cards = [
        { value: `Class ${user.classLevel}`, label: 'Active Class' },
        { value: String(lecturesDone), label: 'Lectures Watched' },
        { value: String(notesDone), label: 'Notes Revised' },
        { value: String(attempts.length), label: 'Quizzes Taken' }
      ];
      for (const c of cards) {
        const card = el('div', { className: 'stat-card' });
        card.append(
          el('div', { className: 'stat-value' }, c.value),
          el('div', { className: 'stat-label' }, c.label)
        );
        statsEl.append(card);
      }

      historyBody.replaceChildren();
      if (!attempts.length) {
        const row = el('tr');
        row.append(el('td', { colspan: '4' }, 'No quiz attempts yet. Take a Daily Quiz to see your progress!'));
        historyBody.append(row);
      } else {
        for (const a of attempts) {
          const row = el('tr');
          const dateStr = new Date(`${a.created_at}Z`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          });
          row.append(
            el('th', { scope: 'row' }, a.subject),
            el('td', { 'data-label': 'Class' }, `Class ${a.class_level}`),
            el('td', { 'data-label': 'Score' }, `${a.score} / ${a.total}`),
            el('td', { 'data-label': 'Date' }, dateStr)
          );
          historyBody.append(row);
        }
      }
    } catch (err) {
      statsEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    profFeedback.replaceChildren();
    try {
      const payload = {
        name: profName.value.trim(),
        phone: profPhone.value.trim(),
        classLevel: Number.parseInt(profClass.value, 10)
      };
      const res = await apiFetch('/api/auth/profile', { method: 'PATCH', body: payload });
      await refreshSession();
      document.getElementById('dash-greeting').textContent = `Welcome back, ${res.user.name}`;
      document.getElementById('dash-subtitle').textContent = `Class ${res.user.classLevel} · ${res.user.email}`;
      profFeedback.replaceChildren(el('div', { className: 'alert alert-success' }, 'Profile updated.'));
    } catch (err) {
      profFeedback.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  });

  loadDashboardData();
});
