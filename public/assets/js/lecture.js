document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const classSelector = document.getElementById('class-selector');
  const searchInput = document.getElementById('lecture-search');
  const statusEl = document.getElementById('lecture-status');
  const contentEl = document.getElementById('lecture-content');

  const session = await refreshSession();
  const params = new URLSearchParams(window.location.search);
  let activeClass = Number.parseInt(params.get('class'), 10) || session.user?.classLevel || 12;
  if (activeClass < 7 || activeClass > 12) activeClass = 12;

  const completedKeys = new Set();
  if (session.user) {
    try {
      const progress = await apiFetch('/api/progress');
      for (const item of progress.items) {
        if (item.resource_type === 'lecture') completedKeys.add(item.resource_key);
      }
    } catch {
      // Ignore if unauthenticated
    }
  }

  function renderClassPills() {
    classSelector.replaceChildren();
    for (let cls = 7; cls <= 12; cls += 1) {
      const btn = el(
        'button',
        {
          type: 'button',
          className: `class-pill${cls === activeClass ? ' is-active' : ''}`,
          'aria-pressed': String(cls === activeClass)
        },
        `Class ${cls}`
      );
      btn.addEventListener('click', () => {
        activeClass = cls;
        const url = new URL(window.location.href);
        url.searchParams.set('class', String(cls));
        window.history.replaceState({}, '', url);
        renderClassPills();
        loadLectures();
      });
      classSelector.append(btn);
    }
  }

  async function toggleComplete(chapterKey, btn) {
    if (!window.Edu4all.getUser()) {
      statusEl.replaceChildren(
        el('div', { className: 'alert alert-info' }, 'Sign in to save your completed chapters.')
      );
      return;
    }
    btn.disabled = true;
    try {
      const res = await apiFetch('/api/progress/toggle', {
        method: 'POST',
        body: { resourceType: 'lecture', resourceKey: chapterKey }
      });
      if (res.completed) {
        completedKeys.add(chapterKey);
        btn.textContent = 'Watched';
        btn.className = 'btn btn-primary btn-sm';
      } else {
        completedKeys.delete(chapterKey);
        btn.textContent = 'Mark Watched';
        btn.className = 'btn btn-outline btn-sm';
      }
    } catch (err) {
      statusEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    } finally {
      btn.disabled = false;
    }
  }

  async function loadLectures() {
    contentEl.replaceChildren(el('p', {}, 'Loading lectures...'));
    const q = searchInput.value.trim();
    try {
      const { data } = await apiFetch(
        `/api/curriculum?class=${activeClass}&q=${encodeURIComponent(q)}`
      );
      contentEl.replaceChildren();

      if (!data.subjects.length) {
        contentEl.append(el('div', { className: 'card' }, 'No matching chapters found.'));
        return;
      }

      for (const subject of data.subjects) {
        const block = el('section', { className: 'subject-block' });
        const head = el('div', { className: 'subject-head' });

        const titleWrap = el('div', { className: 'subject-title' });
        titleWrap.append(
          el('img', { src: subject.icon, alt: '', width: '38', height: '38', loading: 'lazy' }),
          el('h2', {}, `${data.label} · ${subject.name}`)
        );

        const playlistLink = el(
          'a',
          {
            href: subject.playlistUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'btn btn-primary btn-sm'
          },
          'Watch Full Playlist'
        );

        head.append(titleWrap, playlistLink);
        block.append(head);

        const grid = el('div', { className: 'chapter-grid' });
        for (const ch of subject.chapters) {
          const card = el('article', { className: 'chapter-card' });
          const info = el('div');
          info.append(el('h3', {}, ch.title), el('p', {}, ch.summary));

          const actions = el('div', { className: 'chapter-actions' });
          const watchBtn = el(
            'a',
            {
              href: subject.playlistUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-outline btn-sm'
            },
            'Watch Lecture'
          );

          const done = completedKeys.has(ch.key);
          const markBtn = el(
            'button',
            {
              type: 'button',
              className: `btn ${done ? 'btn-primary' : 'btn-outline'} btn-sm`
            },
            done ? 'Watched' : 'Mark Watched'
          );
          markBtn.addEventListener('click', () => toggleComplete(ch.key, markBtn));

          actions.append(watchBtn, markBtn);
          card.append(info, actions);
          grid.append(card);
        }

        block.append(grid);
        contentEl.append(block);
      }
    } catch (err) {
      contentEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  document.getElementById('lecture-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    loadLectures();
  });
  searchInput.addEventListener('input', loadLectures);

  renderClassPills();
  loadLectures();
});
