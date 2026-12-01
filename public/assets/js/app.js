window.Edu4all = (() => {
  let currentUser = null;
  let csrfToken = null;

  async function refreshSession() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
      if (!res.ok) return { user: null, csrfToken: null };
      const data = await res.json();
      currentUser = data.user || null;
      csrfToken = data.csrfToken || null;
      renderNavAuth();
      return data;
    } catch {
      return { user: null, csrfToken: null };
    }
  }

  async function apiFetch(url, options = {}) {
    const opts = {
      credentials: 'same-origin',
      ...options
    };
    const headers = new Headers(options.headers || {});
    const method = (opts.method || 'GET').toUpperCase();

    if (method !== 'GET' && method !== 'HEAD' && csrfToken) {
      headers.set('X-CSRF-Token', csrfToken);
    }

    if (opts.body && !(opts.body instanceof FormData) && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
      if (typeof opts.body !== 'string') {
        opts.body = JSON.stringify(opts.body);
      }
    }

    opts.headers = headers;
    const response = await fetch(url, opts);
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      const err = new Error(payload?.error || `Request failed (${response.status})`);
      err.status = response.status;
      throw err;
    }

    return payload;
  }

  function el(tag, attrs = {}, text = '') {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === null || val === undefined) continue;
      if (key === 'className') node.className = val;
      else node.setAttribute(key, String(val));
    }
    if (text) node.textContent = text;
    return node;
  }

  function renderNavAuth() {
    const slot = document.getElementById('nav-auth-slot');
    if (!slot) return;
    slot.replaceChildren();

    if (!currentUser) {
      slot.append(
        el('a', { href: '/pages/login.html', className: 'btn btn-primary btn-sm' }, 'Sign In')
      );
      return;
    }

    const dashLink = el(
      'a',
      { href: '/pages/dashboard.html', className: 'user-pill' },
      `${currentUser.name.split(' ')[0]} · Class ${currentUser.classLevel}`
    );
    slot.append(dashLink);

    if (currentUser.role === 'admin') {
      slot.append(
        el('a', { href: '/pages/admin.html', className: 'btn btn-outline btn-sm' }, 'Admin')
      );
    }

    const logoutBtn = el('button', { type: 'button', className: 'btn btn-outline btn-sm' }, 'Logout');
    logoutBtn.addEventListener('click', async () => {
      try {
        await apiFetch('/api/auth/logout', { method: 'POST' });
      } finally {
        currentUser = null;
        csrfToken = null;
        window.location.href = '/pages/login.html';
      }
    });
    slot.append(logoutBtn);
  }

  function initNavToggle() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('primary-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('click', (event) => {
      if (!menu.classList.contains('is-open')) return;
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }
    });
  }

  function initAriaValidation(root = document) {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);

    const flagged = new WeakSet();
    const syncField = (field, announce = false) => {
      if (!field.matches?.('input, select, textarea')) return;
      const invalid = field.matches(':user-invalid') || field.classList.contains('user-invalid-fallback');
      const errorId = field.dataset.error;
      const ids = (field.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);

      if (invalid) {
        field.setAttribute('aria-invalid', 'true');
        if (errorId) ids.push(errorId);
        flagged.add(field);
        if (announce && errorId) {
          const errEl = document.getElementById(errorId);
          if (errEl) announcer.textContent = errEl.textContent.trim();
        }
      } else if (flagged.has(field) || field.getAttribute('aria-invalid') !== 'true') {
        field.setAttribute('aria-invalid', 'false');
        flagged.delete(field);
      }

      if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
      else field.removeAttribute('aria-describedby');
    };

    root.querySelectorAll('input, select, textarea').forEach((f) => f.setAttribute('aria-invalid', 'false'));
    root.addEventListener('blur', (e) => syncField(e.target, true), true);
    root.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncField(e.target, false);
    });
    root.addEventListener('invalid', (e) => syncField(e.target, false), true);
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-pressed', String(!showing));
        btn.textContent = showing ? 'Show' : 'Hide';
      });
    });
  }

  function getUser() {
    return currentUser;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();
    initPasswordToggles();
    initAriaValidation();
    refreshSession();
  });

  return {
    refreshSession,
    apiFetch,
    el,
    getUser
  };
})();
