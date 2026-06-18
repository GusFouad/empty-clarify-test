/* ============================================================
   ForgeApp – Login Page Script
   ============================================================ */

(function () {
  'use strict';

  // ── DOM refs ──────────────────────────────────────────────
  const form         = document.getElementById('loginForm');
  const emailInput   = document.getElementById('email');
  const passwordInput= document.getElementById('password');
  const emailError   = document.getElementById('emailError');
  const passwordError= document.getElementById('passwordError');
  const submitBtn    = document.getElementById('submitBtn');
  const toggleBtn    = document.getElementById('togglePassword');
  const eyeIcon      = document.getElementById('eyeIcon');

  // ── Toast ─────────────────────────────────────────────────
  const toast = createToast();

  function createToast() {
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
    return el;
  }

  function showToast(message, type = 'success', duration = 3000) {
    toast.textContent = message;
    toast.className = `toast toast--${type} toast--show`;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('toast--show');
    }, duration);
  }

  // ── Validation helpers ────────────────────────────────────
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function setError(input, errorEl, message) {
    input.classList.add('is-error');
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input, errorEl) {
    input.classList.remove('is-error');
    errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) {
      setError(emailInput, emailError, 'Email address is required.');
      return false;
    }
    if (!isValidEmail(val)) {
      setError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) {
      setError(passwordInput, passwordError, 'Password is required.');
      return false;
    }
    if (val.length < 6) {
      setError(passwordInput, passwordError, 'Password must be at least 6 characters.');
      return false;
    }
    clearError(passwordInput, passwordError);
    return true;
  }

  // ── Inline validation on blur ─────────────────────────────
  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);

  // Clear error as user types
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('is-error')) validateEmail();
  });
  passwordInput.addEventListener('input', () => {
    if (passwordInput.classList.contains('is-error')) validatePassword();
  });

  // ── Password toggle ───────────────────────────────────────
  const eyeOpen = `
    <path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" stroke-width="1.5"/>`;

  const eyeClosed = `
    <path d="M3 3l14 14M10.5 6.1A7.7 7.7 0 0110 6c-5 0-8 4-8 4s1.1 1.8 3 3.2M7 14.3C7.9 14.8 8.9 15 10 15c5 0 8-4 8-4s-.8-1.3-2.2-2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>`;

  toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    eyeIcon.innerHTML = isPassword ? eyeClosed : eyeOpen;
    toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });

  // ── Form submit ───────────────────────────────────────────
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailOk    = validateEmail();
    const passwordOk = validatePassword();

    if (!emailOk || !passwordOk) {
      // Focus first invalid field
      if (!emailOk) emailInput.focus();
      else passwordInput.focus();
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('btn--loading');

    try {
      // Simulate an async sign-in request (replace with real fetch)
      await fakeSignIn(emailInput.value.trim(), passwordInput.value);
      showToast('✓ Signed in successfully! Redirecting…', 'success');
      // In a real app: window.location.href = '/dashboard';
    } catch (err) {
      showToast(err.message || 'Sign-in failed. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn--loading');
    }
  });

  // ── Fake sign-in (demo) ───────────────────────────────────
  function fakeSignIn(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo: accept any well-formed credentials
        if (password === 'wrong') {
          reject(new Error('Incorrect email or password.'));
        } else {
          resolve({ email });
        }
      }, 1400);
    });
  }

  // ── Social buttons (demo) ─────────────────────────────────
  document.querySelectorAll('.btn--social').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.textContent.trim();
      showToast(`Redirecting to ${provider}…`, 'success', 2000);
    });
  });

})();

