const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = (document.getElementById('signupname')?.value || '').trim();
    const email = (document.getElementById('signupemail')?.value || '').trim();
    const username = (document.getElementById('signupUsername')?.value || '').trim();
    const password = document.getElementById('signupPassword')?.value || '';

    if (!name || !email || !username || !password) {
      alert('Please fill all signup fields.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      alert('Please enter a valid email address.');
      return;
    }

    sessionStorage.setItem('registeredUser', JSON.stringify({ name, email, username }));
    alert('Signup successful. Please login to continue.');
    window.location.href = 'login.html';
  });
}
