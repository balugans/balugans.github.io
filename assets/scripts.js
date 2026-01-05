// Minimal JS: nav toggle, smooth scroll, footer year
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });

  // Smooth scroll for local anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // close mobile nav
      if (nav.classList.contains('show')) nav.classList.remove('show');
    });
  });

  // year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});