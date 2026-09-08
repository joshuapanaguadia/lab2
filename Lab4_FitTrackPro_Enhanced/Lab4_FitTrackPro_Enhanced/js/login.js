document.addEventListener('DOMContentLoaded', function () {
  // If already logged in, go straight to dashboard
  if (localStorage.getItem('isLoggedIn') === 'true') {
    window.location.href = 'dashboard.html';
  }

  const loginBtn = document.getElementById('loginBtn');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const feedbackDiv = document.getElementById('loginFeedback');

  // Login button click
  loginBtn.addEventListener('click', function () {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    feedbackDiv.innerHTML = '';

    // Empty fields check
    if (username === '' || password === '') {
      showFeedback('Please enter both username and password.', 'danger');
      return;
    }

    // Demo credentials
    const validUsername = 'admin';
    const validPassword = 'password123';

    if (username === validUsername && password === validPassword) {
      // Save login state
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', username);

      showFeedback('Login successful! Redirecting...', 'success');

      // Redirect after short delay
      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 1000);
    } else {
      showFeedback('Invalid username or password. Please try again.', 'danger');
    }
  });

  // Press Enter to login
  usernameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') loginBtn.click();
  });
  passwordInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') loginBtn.click();
  });

  // Show Bootstrap alert
  function showFeedback(message, type) {
    const alertClass = type === 'danger' ? 'alert-danger' : 'alert-success';
    feedbackDiv.innerHTML = `
      <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
  }
});
