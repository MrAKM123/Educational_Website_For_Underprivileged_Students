document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const authPrompt = document.getElementById('doubt-auth-prompt');
  const doubtForm = document.getElementById('doubt-form');
  const submitBtn = document.getElementById('doubt-submit-btn');
  const formFeedback = document.getElementById('doubt-form-feedback');
  const doubtList = document.getElementById('doubt-list');
  const filterSubject = document.getElementById('filter-subject');
  const filterQuery = document.getElementById('filter-query');

  const session = await refreshSession();
  const isLoggedIn = Boolean(session.user);

  if (!isLoggedIn) {
    authPrompt.hidden = false;
    submitBtn.disabled = true;
  } else {
    const classSelect = document.getElementById('doubt-class');
    if (classSelect && session.user.classLevel) {
      classSelect.value = String(session.user.classLevel);
    }
  }

  function showFormFeedback(msg, type) {
    formFeedback.replaceChildren(el('div', { className: `alert alert-${type}` }, msg));
  }

  function formatDate(iso) {
    const date = new Date(iso.includes('T') ? iso : `${iso}Z`);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  async function loadDoubts() {
    doubtList.replaceChildren(el('p', {}, 'Loading doubts...'));
    const params = new URLSearchParams();
    if (filterSubject.value) params.set('subject', filterSubject.value);
    if (filterQuery.value.trim()) params.set('q', filterQuery.value.trim());

    try {
      const { doubts } = await apiFetch(`/api/doubts?${params.toString()}`);
      doubtList.replaceChildren();

      if (!doubts.length) {
        doubtList.append(el('div', { className: 'card' }, 'No doubts match your filter yet.'));
        return;
      }

      for (const doubt of doubts) {
        const card = el('article', { className: 'card doubt-card' });

        const meta = el('div', { className: 'doubt-meta' });
        meta.append(
          el('span', { className: 'badge' }, `Class ${doubt.classLevel}`),
          el('span', { className: 'badge' }, doubt.subject),
          el(
            'span',
            { className: `badge ${doubt.status === 'resolved' ? 'badge-resolved' : 'badge-open'}` },
            doubt.status === 'resolved' ? 'Resolved' : 'Open'
          ),
          el('span', {}, `Asked by ${doubt.authorName} · ${formatDate(doubt.createdAt)}`)
        );

        const title = el('h3', {}, doubt.title);
        const body = el('p', {}, doubt.body);
        card.append(meta, title, body);

        if (doubt.imageUrl) {
          card.append(
            el('img', {
              src: doubt.imageUrl,
              alt: `Attachment for ${doubt.title}`,
              className: 'doubt-image',
              loading: 'lazy'
            })
          );
        }

        if (doubt.canManage) {
          const manageRow = el('div', { className: 'chapter-actions' });
          const nextStatus = doubt.status === 'resolved' ? 'open' : 'resolved';
          const statusBtn = el(
            'button',
            { type: 'button', className: 'btn btn-outline btn-sm' },
            doubt.status === 'resolved' ? 'Reopen Doubt' : 'Mark Resolved'
          );
          statusBtn.addEventListener('click', async () => {
            statusBtn.disabled = true;
            await apiFetch(`/api/doubts/${doubt.id}/status`, {
              method: 'PATCH',
              body: { status: nextStatus }
            });
            loadDoubts();
          });

          const delBtn = el('button', { type: 'button', className: 'btn btn-outline btn-sm' }, 'Delete');
          delBtn.addEventListener('click', async () => {
            delBtn.disabled = true;
            await apiFetch(`/api/doubts/${doubt.id}`, { method: 'DELETE' });
            loadDoubts();
          });

          manageRow.append(statusBtn, delBtn);
          card.append(manageRow);
        }

        const repliesWrap = el('div', { className: 'reply-list' });
        for (const reply of doubt.replies) {
          const item = el('div', { className: 'reply-item' });
          const rHead = el('div', { className: 'doubt-meta' });
          rHead.append(el('strong', {}, reply.authorName));
          if (reply.isMentor) {
            rHead.append(el('span', { className: 'badge badge-mentor' }, 'Mentor'));
          }
          rHead.append(el('span', {}, formatDate(reply.createdAt)));
          item.append(rHead, el('p', {}, reply.body));
          repliesWrap.append(item);
        }
        card.append(repliesWrap);

        if (window.Edu4all.getUser()) {
          const replyForm = el('form', { className: 'toolbar' });
          const replyInput = el('input', {
            type: 'text',
            name: 'body',
            placeholder: 'Write a helpful answer...',
            minlength: '2',
            maxlength: '2000',
            required: 'true'
          });
          const replyBtn = el('button', { type: 'submit', className: 'btn btn-primary btn-sm' }, 'Reply');
          replyForm.append(replyInput, replyBtn);

          replyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!replyInput.value.trim()) return;
            replyBtn.disabled = true;
            try {
              await apiFetch(`/api/doubts/${doubt.id}/replies`, {
                method: 'POST',
                body: { body: replyInput.value.trim() }
              });
              loadDoubts();
            } catch (err) {
              showFormFeedback(err.message, 'error');
              replyBtn.disabled = false;
            }
          });
          card.append(replyForm);
        }

        doubtList.append(card);
      }
    } catch (err) {
      doubtList.replaceChildren(el('div', { className: 'alert alert-error' }, err.message));
    }
  }

  doubtForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!window.Edu4all.getUser()) {
      showFormFeedback('Please sign in first to post a doubt.', 'error');
      return;
    }
    if (!doubtForm.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Posting...';
    formFeedback.replaceChildren();

    try {
      const formData = new FormData(doubtForm);
      await apiFetch('/api/doubts', { method: 'POST', body: formData });
      doubtForm.reset();
      showFormFeedback('Your doubt has been posted!', 'success');
      loadDoubts();
    } catch (err) {
      showFormFeedback(err.message, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Post Doubt';
    }
  });

  document.getElementById('doubt-filter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    loadDoubts();
  });
  filterSubject.addEventListener('change', loadDoubts);
  filterQuery.addEventListener('input', loadDoubts);

  loadDoubts();
});
