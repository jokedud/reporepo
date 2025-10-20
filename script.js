'use strict';

(function () {
  // Counter widget
  const countEl = document.getElementById('count');
  const incBtn = document.getElementById('inc');
  const decBtn = document.getElementById('dec');
  let count = 0;

  const render = () => {
    countEl.textContent = String(count);
  };

  incBtn.addEventListener('click', () => { count++; render(); });
  decBtn.addEventListener('click', () => { count--; render(); });

  render();

  // Text transformer
  const textarea = document.getElementById('text-input');
  const actions = document.querySelectorAll('.transform-actions [data-action]');

  const toTitleCase = (str) => str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

  actions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const value = textarea.value || '';
      switch (action) {
        case 'upper':
          textarea.value = value.toUpperCase();
          break;
        case 'lower':
          textarea.value = value.toLowerCase();
          break;
        case 'title':
          textarea.value = toTitleCase(value);
          break;
        case 'clear':
          textarea.value = '';
          break;
      }
      textarea.focus();
    });
  });

  // PWA: Service worker registration
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    });
  }
})();
