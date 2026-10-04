const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let savedTheme;
try {
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') savedTheme = stored;
} catch {
  // The toggle still works when browser storage is unavailable.
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1d5597' : '#ffffff';
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.hidden = false;
    toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
}

applyTheme(savedTheme || (systemTheme.matches ? 'dark' : 'light'));

systemTheme.addEventListener('change', (event) => {
  if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
});

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(document.documentElement.dataset.theme);
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(savedTheme);
    try {
      localStorage.setItem('theme', savedTheme);
    } catch {
      // Preserve the selected theme for this page even without storage.
    }
  });
});
