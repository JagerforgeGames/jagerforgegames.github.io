(() => {
  'use strict';
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  const close = () => {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded','false');
  };
  button.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(opened));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      close();
      button.focus();
    }
  });
  const desktop = window.matchMedia('(min-width:721px)');
  desktop.addEventListener('change', e => { if(e.matches) close(); });
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
