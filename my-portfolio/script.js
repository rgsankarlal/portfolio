const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

toggle.addEventListener('click', () => {
  root.classList.toggle('light');
  toggle.textContent = root.classList.contains('light') ? '☀' : '☾';
});
