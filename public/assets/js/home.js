document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('home-search-form');
  const input = document.getElementById('home-search');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    if (!input.value.trim()) {
      e.preventDefault();
      input.focus();
    }
  });
});
