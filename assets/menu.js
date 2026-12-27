// Closes the phone menu after a link, a tap elsewhere or Escape, since the bar stays on screen.
(() => {
  const menu = document.querySelector('.mobile-menu');
  if (!menu) return;
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('.mobile-menu-panel a')) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
