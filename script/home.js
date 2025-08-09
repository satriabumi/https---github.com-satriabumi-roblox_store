// Home page: demo add-to-cart toast on CTA
(function () {
  const buyBtn = document.querySelector('a.btn-primary');
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      // no real cart yet; just feedback
      try { showToast('Menuju Market...'); } catch (e) {}
    });
  }
})();


