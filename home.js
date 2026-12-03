document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();

  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const icon = toggle.querySelector('svg');
    if (icon && window.lucide) {
      icon.outerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
      window.lucide.createIcons();
    }
  }

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
});
