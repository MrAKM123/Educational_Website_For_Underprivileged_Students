document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const statusEl = document.getElementById('admin-status');
  const statsEl = document.getElementById('admin-stats');
  const bodyEl = document.getElementById('admin-users-body');

  const session = await refreshSession();
  if (!session.user) {
    window.location.replace('/pages/login.html?next=/pages/admin.html');
    return;
  }
  if (session.user.role !== 'admin') {
    window.location.replace('/pages/dashboard.html');
    return;
  }

  async function loadOverview() {
    try {
      const { stats, users } = await apiFetch('/api/admin/overview');
      statsEl.replaceChildren();

      const cards = [
        { value: String(stats.totalStudents), label: 'Students' },
        { value: String(stats.totalUsers), label: 'Total Accounts' },
        { value: String(stats.openDoubts), label: 'Open Doubts' },
        { value: String(stats.totalQuizAttempts), label: 'Quiz Attempts' }
      ];
      for (const c of cards) {
        const card = el('div', { className: 'stat-card' });
        card.append(
          el('div', { className: 'stat-value' }, c.value),
          el('div', { className: 'stat-label' }, c.label)
        );
        statsEl.append(card);
      }

      bodyEl.replaceChildren();
      for (const u of users) {
        const row = el('tr');
        const joined = new Date(`${u.created_at}Z`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });
        const actionCell = el('td', { 'data-label': 'Action' });
        if (u.id === session.user.id) {
          actionCell.textContent = 'You';
        } else {
          const nextRole = u.role === 'admin' ? 'student' : 'admin';
          const btn = el(
            'button',
            { type: 'button', className: 'btn btn-outline btn-sm' },
            u.role === 'admin' ? 'Set Student' : 'Make Admin'
          );
          btn.addEventListener('click', async () => {
            btn.disabled = true;
            try {
              await apiFetch(`/api/admin/users/${u.id}/role`, {
                method: 'PATCH',
                body: { role: nextRole }
              });
              loadOverview();
            } catch (err) {
              statusEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
              btn.disabled = false;
            }
          });
          actionCell.append(btn);
        }

        row.append(
          el('td', { 'data-label': 'ID' }, String(u.id)),
          el('th', { scope: 'row' }, u.name),
          el('td', { 'data-label': 'Email' }, u.email),
          el('td', { 'data-label': 'Phone' }, u.phone || '—'),
          el('td', { 'data-label': 'Class' }, `Class ${u.class_level}`),
          el('td', { 'data-label': 'Role' }, u.role),
          el('td', { 'data-label': 'Joined' }, joined),
          actionCell
        );
        bodyEl.append(row);
      }
    } catch (err) {
      statusEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  loadOverview();
});
