// Global small interactions: responsive nav + toast helper
(function () {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  window.showToast = function (message, timeout = 1800) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.style.display = 'block';
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      el.style.display = 'none';
    }, timeout);
  };

  // Sign-in modal open/close behavior (present on most pages)
  const openBtn = document.getElementById('openSignIn');
  const modal = document.getElementById('signInModal');
  if (openBtn && modal) {
    const closeEls = modal.querySelectorAll('[data-close]');
    openBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
    closeEls.forEach((el) => el.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }));
    modal.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeEls[0]?.click(); });
  }
})();


