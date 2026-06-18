/* ── script.js — Login page interactivity ─────────────────── */

(function () {
  'use strict';

  const form        = document.getElementById('loginForm');
  const emailInput  = document.getElementById('email');
  const emailError  = document.getElementById('emailError');
  const passInput   = document.getElementById('password');
  const passError   = document.getElementById('passwordError');
  const toggleBtn   = document.getElementById('togglePassword');
  const eyeIcon     = document.getElementById('eyeIcon');
  const submitBtn   = document.getElementById('submitBtn');
  const formCard    = submitBtn.closest('.form-card');

  // ── Inject success message markup ──────────────────────────
  const successMsg = document.createElement('div');
  successMsg.className = 'success-msg';
  successMsg.innerHTML = `
    <div class="success-msg__icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
           stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </div>
    <h3>You're signed in!</h3>
    <p>Redirecting you to your dashboard…</p>
  `;
  formCard.appendChild(successMsg);

  // ── Toggle password visibility ──────────────────────────────
  const eyeOpen = `
    <path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z"
          stroke="currentColor" stroke-width="1.5"/>
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" stroke-width="1.5"/>`;

  const eyeClosed = `
    <path d="M3 3l14 14M7.5 7.6A6.07 6.07 0 002 10s3 6 8 6a6.1 6.1 0 003.5-1.1"
          stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M10.7 5.1A6 6 0 0118 10s-.8 2-2.5 3.5"
          stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`;

  toggleBtn.addEventListener('click', () => {
    const isPassword = passInput.type === 'password';
    passInput.type = isPassword ? 'text' : 'password';
    eyeIcon.innerHTML = isPassword ? eyeClosed : eyeOpen;
    toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });

  // ── Inline validation helpers ───────────────────────────────
  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) {
      setError(emailInput, emailError, 'Email address is required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  function validatePassword() {
    const val = passInput.value;
    if (!val) {
      setError(passInput, passError, 'Password is required.');
      return false;
    }
    if (val.length < 6) {
      setError(passInput, passError, 'Password must be at least 6 characters.');
      return false;
    }
    clearError(passInput, passError);
    return true;
  }

  function setError(input, errorEl, msg) {
    input.classList.add('is-error');
    errorEl.textContent = msg;
  }

  function clearError(input, errorEl) {
    input.classList.remove('is-error');
    errorEl.textContent = '';
  }

  // Live validation on blur
  emailInput.addEventListener('blur', validateEmail);
  passInput.addEventListener('blur', validatePassword);

  // Clear error on input
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('is-error')) validateEmail();
  });
  passInput.addEventListener('input', () => {
    if (passInput.classList.contains('is-error')) validatePassword();
  });

  // ── Form submit ─────────────────────────────────────────────
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailOk = validateEmail();
    const passOk  = validatePassword();
    if (!emailOk || !passOk) return;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('btn--loading');

    // Simulate async sign-in (1.5 s)
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn--loading');
      formCard.classList.add('form-card--success');
    }, 1500);
  });
})();

