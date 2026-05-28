const loginForm = document.getElementById('loginForm');
const forgotPasswordLink = document.getElementById('forgot-password-link');
const deleteAccountLink = document.getElementById('delete-account-link');

if (loginForm) {
  loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    const username = (usernameInput?.value || '').trim();
    const password = passwordInput?.value || '';

    if (!username || !password) {
      alert('Please enter both username and password.');
      return;
    }

    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('currentUser', username);
    alert('Login successful. Redirecting to home page.');
    window.location.href = 'index.html';
  });
}

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener('click', function(event) {
    event.preventDefault();
    alert('Password reset is currently unavailable in static deploy mode.');
  });
}

if (deleteAccountLink) {
  deleteAccountLink.addEventListener('click', function(event) {
    event.preventDefault();
    alert('Account deletion is currently unavailable in static deploy mode.');
  });
}
