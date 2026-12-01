document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const classSelector = document.getElementById('notes-class-selector');
  const searchInput = document.getElementById('notes-search');
  const statusEl = document.getElementById('notes-status');
  const contentEl = document.getElementById('notes-content');
  const papersEl = document.getElementById('sample-papers-section');

  const session = await refreshSession();
  const params = new URLSearchParams(window.location.search);
  let activeClass = Number.parseInt(params.get('class'), 10) || session.user?.classLevel || 12;
  if (activeClass < 7 || activeClass > 12) activeClass = 12;
  if (params.get('q')) {
    searchInput.value = params.get('q');
  }

  const revisedKeys = new Set();
  if (session.user) {
    try {
      const progress = await apiFetch('/api/progress');
      for (const item of progress.items) {
        if (item.resource_type === 'note') revisedKeys.add(item.resource_key);
      }
    } catch {
      // Ignore unauthenticated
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
        loadNotes();
      });
      classSelector.append(btn);
    }
  }

  async function toggleRevised(chapterKey, btn) {
    if (!window.Edu4all.getUser()) {
      statusEl.replaceChildren(
        el('div', { className: 'alert alert-info' }, 'Sign in to save your revised notes.')
      );
      return;
    }
    btn.disabled = true;
    try {
      const res = await apiFetch('/api/progress/toggle', {
        method: 'POST',
        body: { resourceType: 'note', resourceKey: chapterKey }
      });
      if (res.completed) {
        revisedKeys.add(chapterKey);
        btn.textContent = 'Revised';
        btn.className = 'btn btn-primary btn-sm';
      } else {
        revisedKeys.delete(chapterKey);
        btn.textContent = 'Mark Revised';
        btn.className = 'btn btn-outline btn-sm';
      }
    } catch (err) {
      statusEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    } finally {
      btn.disabled = false;
    }
  }

  async function loadNotes() {
    contentEl.replaceChildren(el('p', {}, 'Loading notes...'));
    const q = searchInput.value.trim();

    try {
      const { data } = await apiFetch(
        `/api/curriculum?class=${activeClass}&q=${encodeURIComponent(q)}`
      );
      contentEl.replaceChildren();
      papersEl.replaceChildren();

      if (!data.subjects.length) {
        contentEl.append(el('div', { className: 'card' }, 'No matching notes found for this query.'));
      } else {
        for (const subject of data.subjects) {
          const block = el('section', { className: 'subject-block' });
          const head = el('div', { className: 'subject-head' });

          const titleWrap = el('div', { className: 'subject-title' });
          titleWrap.append(
            el('img', { src: subject.icon, alt: '', width: '38', height: '38', loading: 'lazy' }),
            el('h2', {}, `${data.label} · ${subject.name} Notes`)
          );

          const pdfBtn = el(
            'a',
            {
              href: subject.pdfUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-primary btn-sm'
            },
            'Download PDF Pack'
          );

          head.append(titleWrap, pdfBtn);
          block.append(head);

          const grid = el('div', { className: 'chapter-grid' });
          for (const ch of subject.chapters) {
            const card = el('article', { className: 'chapter-card' });
            const info = el('div');
            info.append(el('h3', {}, ch.title), el('p', {}, ch.summary));

            const actions = el('div', { className: 'chapter-actions' });
            const openPdf = el(
              'a',
              {
                href: subject.pdfUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn-outline btn-sm'
              },
              'Open PDF'
            );

            const done = revisedKeys.has(ch.key);
            const markBtn = el(
              'button',
              {
                type: 'button',
                className: `btn ${done ? 'btn-primary' : 'btn-outline'} btn-sm`
              },
              done ? 'Revised' : 'Mark Revised'
            );
            markBtn.addEventListener('click', () => toggleRevised(ch.key, markBtn));

            actions.append(openPdf, markBtn);
            card.append(info, actions);
            grid.append(card);
          }

          block.append(grid);
          contentEl.append(block);
        }
      }

      if (data.samplePapers?.length) {
        const paperSec = el('section', { className: 'subject-block' });
        paperSec.append(el('h2', {}, `${data.label} Sample Question Papers`));
        const list = el('div', { className: 'class-pills' });
        for (const paper of data.samplePapers) {
          list.append(
            el(
              'a',
              {
                href: paper.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'class-pill'
              },
              paper.title
            )
          );
        }
        paperSec.append(list);
        papersEl.append(paperSec);
      }
    } catch (err) {
      contentEl.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  document.getElementById('notes-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    loadNotes();
  });
  searchInput.addEventListener('input', loadNotes);

  renderClassPills();
  loadNotes();
});
