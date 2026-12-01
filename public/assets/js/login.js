document.addEventListener('DOMContentLoaded', async () => {
  const { el, apiFetch, refreshSession } = window.Edu4all;

  const session = await refreshSession();
  const params = new URLSearchParams(window.location.search);
  const rawNext = params.get('next') || '/index.html';
  const nextUrl = rawNext.startsWith('/pages/') || rawNext === '/index.html' ? rawNext : '/index.html';

  if (session.user) {
    window.location.replace(nextUrl);
    return;
  }

  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const panelLogin = document.getElementById('panel-login');
  const panelRegister = document.getElementById('panel-register');
  const feedback = document.getElementById('auth-feedback');

  function showFeedback(message, type) {
    feedback.replaceChildren(el('div', { className: `alert alert-${type}` }, message));
  }

  function switchTab(mode) {
    const isLogin = mode === 'login';
    tabLogin.setAttribute('aria-selected', String(isLogin));
    tabRegister.setAttribute('aria-selected', String(!isLogin));
    panelLogin.hidden = !isLogin;
    panelRegister.hidden = isLogin;
    feedback.replaceChildren();
  }

  tabLogin.addEventListener('click', () => switchTab('login'));
  tabRegister.addEventListener('click', () => switchTab('register'));

  const demoBtn = document.getElementById('demo-login-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', async () => {
      demoBtn.disabled = true;
      demoBtn.textContent = 'Signing in as Demo Student...';
      feedback.replaceChildren();
      try {
        await apiFetch('/api/auth/demo', { method: 'POST' });
        window.location.assign(nextUrl);
      } catch (err) {
        showFeedback(err.message, 'error');
        demoBtn.disabled = false;
        demoBtn.textContent = 'Quick Demo Login (1-Click Student Access)';
      }
    });
  }

  const loginForm = document.getElementById('login-form');
  const loginBtn = document.getElementById('login-submit');

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!loginForm.reportValidity()) return;

    loginBtn.disabled = true;
    loginBtn.textContent = 'Signing in...';
    feedback.replaceChildren();

    try {
      const data = Object.fromEntries(new FormData(loginForm).entries());
      await apiFetch('/api/auth/login', { method: 'POST', body: data });
      window.location.assign(nextUrl);
    } catch (err) {
      showFeedback(err.message, 'error');
      loginBtn.disabled = false;
      loginBtn.textContent = 'Sign In';
    }
  });

  const regForm = document.getElementById('register-form');
  const regBtn = document.getElementById('register-submit');

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!regForm.reportValidity()) return;

    regBtn.disabled = true;
    regBtn.textContent = 'Creating account...';
    feedback.replaceChildren();

    try {
      const data = Object.fromEntries(new FormData(regForm).entries());
      await apiFetch('/api/auth/register', { method: 'POST', body: data });
      window.location.assign(nextUrl);
    } catch (err) {
      showFeedback(err.message, 'error');
      regBtn.disabled = false;
      regBtn.textContent = 'Create Free Account';
    }
  });
});
