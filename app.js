"use strict";

document.documentElement.classList.add('js');

const menuBtn = document.getElementById('menuBtn');
const navlinks = document.getElementById('navlinks');
const setMenuOpen = (open) => {
  navlinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
menuBtn.addEventListener('click', () => setMenuOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
navlinks.addEventListener('click', (event) => { if (event.target.closest('a')) setMenuOpen(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenuOpen(false); });

document.getElementById('year').textContent = String(new Date().getFullYear());
const copyEmail = document.getElementById('copyEmail');
copyEmail.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('info.shaleenglobal@gmail.com');
    copyEmail.textContent = 'Copied!';
    copyEmail.setAttribute('aria-label', 'Email address copied');
  } catch {
    copyEmail.textContent = 'Copy unavailable';
    copyEmail.setAttribute('aria-label', 'Copy unavailable');
  }
  window.setTimeout(() => { copyEmail.textContent = 'Copy'; copyEmail.setAttribute('aria-label', 'Copy email address'); }, 2000);
});
