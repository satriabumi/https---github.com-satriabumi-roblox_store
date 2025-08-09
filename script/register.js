// Register page: simple client-side validation
(function () {
  const form = document.getElementById('registerForm');
  if (!form) return;

  function showError(msg) {
    try { showToast(msg); } catch (e) { alert(msg); }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirm = document.getElementById('confirm');
    const terms = document.getElementById('terms');

    if (!name.value.trim() || !username.value.trim()) {
      showError('Nama dan Username wajib diisi');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError('Email tidak valid');
      return;
    }
    if (password.value.length < 8) {
      showError('Password minimal 8 karakter');
      return;
    }
    if (password.value !== confirm.value) {
      showError('Konfirmasi password tidak cocok');
      return;
    }
    if (!terms.checked) {
      showError('Harap setujui syarat & ketentuan');
      return;
    }
    showToast('Akun berhasil dibuat (dummy)');
    form.reset();
  });
})();


