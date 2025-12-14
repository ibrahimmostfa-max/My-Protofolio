// header scroll
let header = document.querySelector('header');
window.onscroll = function() {
  if (this.scrollY >= 50) header.classList.add('active');
  else header.classList.remove('active');
}

// mobile nav
let nav_Links = document.getElementById("nav_links");
function op_cl_Menu() { nav_Links.classList.toggle("active"); }

// THEME TOGGLE (dark / light) persisted in localStorage
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlBody = document.body;

const THEME_KEY = 'portfolio_theme'; // 'dark' or 'light'

function applyTheme(theme) {
  if (theme === 'light') {
    htmlBody.classList.add('light');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    themeToggleBtn.title = "Switch to dark";
  } else {
    htmlBody.classList.remove('light');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    themeToggleBtn.title = "Switch to light";
  }
  localStorage.setItem(THEME_KEY, theme);
}

// initialize theme from localStorage or prefers-color-scheme
(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    // detect system preference
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }
})();

themeToggleBtn.addEventListener('click', () => {
  const current = document.body.classList.contains('light') ? 'light' : 'dark';
  applyTheme(current === 'light' ? 'dark' : 'light');
});

// Small accessibility: close nav when link clicked (mobile)
document.querySelectorAll('#nav_links a').forEach(a => {
  a.addEventListener('click', () => {
    if (nav_Links.classList.contains('active')) nav_Links.classList.remove('active');
  });

});
